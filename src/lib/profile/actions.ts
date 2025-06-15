'use server'

import { revalidatePath } from "next/cache"
import { uploadProfileImage, updateProfileData, deleteProfileImage } from "@/utils/profile/update"

export async function updateProfile(formData: FormData) {
  try {
    // Extract form data
    const name = formData.get('name') as string | null
    const type = formData.get('type') as string | null
    const urls = formData.getAll('urls') as string[]
    const image = formData.get('image') as File | null
    const currentImageUrl = formData.get('currentImageUrl') as string | null

    let imageUrl: string | undefined

    // Handle image upload if provided
    if (image && image.size > 0) {
      const uploadResult = await uploadProfileImage(image, currentImageUrl || undefined)
      
      if (!uploadResult.success) {
        return { success: false, error: uploadResult.error }
      }
      
      imageUrl = uploadResult.imageUrl
    }

    // Prepare update payload
    const updates: Record<string, any> = {}
    if (name?.trim()) updates.name = name.trim()
    if (type !== undefined && type !== null) {
      updates.type = type === 'null' ? null : type // Convert 'null' string to actual null
    }
    if (urls.length > 0) {
      if (urls[0] === 'CLEAR_URLS') {
        updates.urls = null // Clear URLs by setting to null
      } else {
        updates.urls = urls // Set the exact URLs (handles additions, removals, modifications)
      }
    }
    if (imageUrl) updates.profile_img = imageUrl

    // Update profile data
    const updateResult = await updateProfileData(updates)
    
    if (!updateResult.success) {
      return { success: false, error: updateResult.error }
    }

    // Revalidate and return success
    revalidatePath('/settings/profile')
    return { success: true, message: 'Profile updated successfully!' }

  } catch (error) {
    console.error('Profile update error:', error)
    return { success: false, error: 'An unexpected error occurred' }
  }
}

export async function removeProfileImage(imageUrl: string) {
  try {
    const result = await deleteProfileImage(imageUrl)
    
    if (!result.success) {
      return { success: false, error: result.error }
    }

    // Revalidate and return success
    revalidatePath('/settings/profile')
    return { success: true, message: 'Profile image removed successfully!' }

  } catch (error) {
    console.error('Profile image removal error:', error)
    return { success: false, error: 'An unexpected error occurred' }
  }
}



