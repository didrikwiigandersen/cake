/* Event-related utility functions */

import { createClient } from "@/utils/supabase/server"

// File validation constants
const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB
const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/avif']

interface UploadEventImageResult {
  success: boolean
  imageUrl?: string
  error?: string
}

/**
 * Uploads an event image for the authenticated user
 * @param image - The image file to upload
 * @param eventId - The event ID to organize the image under
 * @param oldImageUrl - Optional URL of existing image to delete
 * @returns Promise with success status, image URL, or error message
 */
export async function uploadEventImage(
  image: File,
  eventId: string,
  oldImageUrl?: string,
): Promise<UploadEventImageResult> {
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
    const filePath = `${eventId}/${timestamp}/event-image.webp`

    // Upload file to Supabase Storage
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('events')
      .upload(filePath, image, {
        cacheControl: '3600',
        contentType: image.type // Set the content type of the file
      })

    if (uploadError) {
      console.error('Upload error:', uploadError)
      return { success: false, error: 'Failed to upload image' }
    }

    // Upload successful

    // Delete old image if it exists
    if (oldImageUrl) {
      try {
        // Extract the file path from the public URL
        // URL format: https://...supabase.co/storage/v1/object/public/events/eventId/timestamp/event-image.webp
        // We need: eventId/timestamp/event-image.webp
        const urlParts = oldImageUrl.split('/events/')
        if (urlParts.length > 1) {
          const oldFilePath = urlParts[1] // This gets everything after '/events/'
          
          const { data: deleteData, error: deleteError } = await supabase
            .storage
            .from('events')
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
      .from('events')
      .getPublicUrl(filePath)

    return { success: true, imageUrl: publicUrl }

  } catch (error) {
    console.error('Event image upload error:', error)
    return { success: false, error: 'An unexpected error occurred' }
  }
}

/**
 * Deletes an event image from storage
 * @param imageUrl - The event image URL to delete
 * @returns Promise with success status or error message
 */
interface DeleteEventImageResult {
  success: boolean
  error?: string
}

export async function deleteEventImage(imageUrl: string): Promise<DeleteEventImageResult> {
  try {
    // Create client and get authenticated user
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    const userId = user!.id

    if (!imageUrl) {
      return { success: false, error: 'No event image to delete' }
    }

    // Extract file path from URL and delete from storage
    const urlParts = imageUrl.split('/events/')
    if (urlParts.length > 1) {
      const filePath = urlParts[1]
      
      const { error: deleteError } = await supabase.storage
        .from('events')
        .remove([filePath])

      if (deleteError) {
        console.error('Storage deletion error:', deleteError)
        return { success: false, error: 'Failed to delete image from storage' }
      }
    }

    return { success: true }

  } catch (error) {
    console.error('Event image deletion error:', error)
    return { success: false, error: 'An unexpected error occurred' }
  }
} 