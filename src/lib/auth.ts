import { createClient } from '@/utils/supabase/server'

/**
 * We need to call auth table to get the user id
 * This requires one call to auth table and then to the user table. We need to
 * do it this way, because we cannot alter the auth table, hence to get profile picture info, we need to call the user table.
 */
export async function getUserId(): Promise<string> {
  const supabase = await createClient()
  const { data: { user }, error } = await supabase.auth.getUser()
  if (error || !user) {
    throw new Error('User not authenticated: user id not found.')
  }
  return user.id
}