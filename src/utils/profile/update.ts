/* Profile-related utility functions */

import { createClient } from "@/utils/supabase/server"

// File validation constants
const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB
const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/avif']

interface UploadProfileImageResult {
  success: boolean
  imageUrl?: string
  error?: string
}

/**
 * Uploads a profile image for the authenticated user
 * @param image - The image file to upload
 * @returns Promise with success status, image URL, or error message
 */
export async function uploadProfileImage(
  image: File,
  oldImageUrl?: string,
): Promise<UploadProfileImageResult> {
  try {
    // Create client and get authenticated user
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    const userId = user!.id

    // Validate file
    if (!image || image.size === 0) {
      return { success: false, error: 'No file provided' }
    }

    if (image.size > MAX_FILE_SIZE) {
      return { success: false, error: 'File size must be less than 5MB' }
    }

    if (!ALLOWED_TYPES.includes(image.type)) {
      return { success: false, error: 'Only JPEG, PNG, WebP, and AVIF files are allowed' }
    }

    // Generate unique filename with timestamp: if not, the image will not be overwritten
    const timestamp = Date.now()
    const filePath = `${userId}/${timestamp}/avatar.webp`

    // Upload file to Supabase Storage
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('avatars')
      .upload(filePath, image, {
        cacheControl: '3600', //
        contentType: image.type // Set the content type of the file
      })

    if (uploadError) {
      console.error('Upload error:', uploadError)
      return { success: false, error: 'Failed to upload image' }
    }

    console.log(uploadData);
    console.log(oldImageUrl);

    // Delete old image if it exists
    if (oldImageUrl) {
      try {
        // Extract the file path from the public URL
        // URL format: https://...supabase.co/storage/v1/object/public/avatars/userId/timestamp/avatar.webp
        // We need: userId/timestamp/avatar.webp
        const urlParts = oldImageUrl.split('/avatars/')
        if (urlParts.length > 1) {
          const oldFilePath = urlParts[1] // This gets everything after '/avatars/'
          
          const { data: deleteData, error: deleteError } = await supabase
            .storage
            .from('avatars')
            .remove([oldFilePath])

          if (deleteError) {
            console.error('Delete error:', deleteError)
            // Don't fail the whole operation if deletion fails
            console.warn('Failed to delete old image, but continuing with upload')
          } else {
            console.log('Successfully deleted old image:', oldFilePath)
          }
        } else {
          console.warn('Could not extract file path from URL:', oldImageUrl)
        }
      } catch (error) {
        console.error('Error during old image deletion:', error)
        // Don't fail the whole operation if deletion fails
      }
    }

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from('avatars')
      .getPublicUrl(filePath)

    return { success: true, imageUrl: publicUrl }

  } catch (error) {
    console.error('Profile image upload error:', error)
    return { success: false, error: 'An unexpected error occurred' }
  }
}

/**
 * Updates user profile data in the database
 * @param updates - Object containing profile fields to update
 * @returns Promise with success status or error message
 */
interface ProfileUpdateData {
  name?: string
  type?: string
  urls?: string[]
  profile_img?: string
  location?: object | null
}

interface UpdateProfileResult {
  success: boolean
  error?: string
}

/**
 * Updates the user profile data in the database
 * @param updates - Object containing profile fields to update
 * @returns Promise with success status or error message
 */
export async function updateProfileData(updates: ProfileUpdateData): Promise<UpdateProfileResult> {
  try {
    // Create client and get authenticated user
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    const userId = user!.id

    // Filter out undefined values
    const updatePayload = Object.fromEntries(
      Object.entries(updates).filter(([_, value]) => value !== undefined)
    )

    if (Object.keys(updatePayload).length === 0) {
      return { success: false, error: 'No data to update' }
    }

    // Update user profile
    const { error: updateError } = await supabase
      .from('profiles')
      .update(updatePayload)
      .eq('id', userId)

    if (updateError) {
      console.error('Database update error:', updateError)
      return { success: false, error: 'Failed to update profile' }
    }

    return { success: true }

  } catch (error) {
    console.error('Profile update error:', error)
    return { success: false, error: 'An unexpected error occurred' }
  }
}

/**
 * Deletes the user's profile image from storage and database
 * @param imageUrl - The profile image URL to delete
 * @returns Promise with success status or error message
 */
export async function deleteProfileImage(imageUrl: string): Promise<UpdateProfileResult> {
  try {
    // Create client and get authenticated user
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    const userId = user!.id

    if (!imageUrl) {
      return { success: false, error: 'No profile image to delete' }
    }

    // Extract file path from URL and delete from storage
    const urlParts = imageUrl.split('/avatars/')
    if (urlParts.length > 1) {
      const filePath = urlParts[1]
      
      const { error: deleteError } = await supabase.storage
        .from('avatars')
        .remove([filePath])

      if (deleteError) {
        console.error('Storage deletion error:', deleteError)
        return { success: false, error: 'Failed to delete image from storage' }
      }
    }

    // Remove URL from database
    const { error: updateError } = await supabase
      .from('profiles')
      .update({ profile_img: null })
      .eq('id', userId)

    if (updateError) {
      console.error('Database update error:', updateError)
      return { success: false, error: 'Failed to update profile' }
    }

    return { success: true }

  } catch (error) {
    console.error('Profile image deletion error:', error)
    return { success: false, error: 'An unexpected error occurred' }
  }
}
