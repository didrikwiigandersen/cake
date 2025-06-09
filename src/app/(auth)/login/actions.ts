'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

import { createClient } from '@/utils/supabase/server'

export async function login(formData: FormData) {
  const supabase = await createClient()

  // type-casting here for convenience
  // in practice, you should validate your inputs
  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  }

  const { error } = await supabase.auth.signInWithPassword(data)

  if (error) {
    redirect('/error')
  }

  revalidatePath('/', 'layout')
  redirect('/')
}

export async function signup(formData: FormData) {
  const supabase = await createClient()

  // type-casting here for convenience
  // in practice, you should validate your inputs
  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
    options: {
      emailRedirectTo: 'http://localhost:3000/settings/account',
    },
  }

  const { error } = await supabase.auth.signUp(data)

  if (error) {
    redirect('/error')
  }

  revalidatePath('/', 'layout')
  redirect('/auth/inbox') // redirectes to "check email" page
}

export async function resetPassword(formData: FormData) {
  console.log("Reset password button clicked");
  const supabase = await createClient()

  const email = formData.get('email') as string
  console.log(email);

  const { data, error } = await supabase.auth.resetPasswordForEmail(email);
  console.log(data);

  if (error) {
    console.log(error)
    redirect('/error')
  }

  revalidatePath('/', 'layout')
  redirect('/auth/inbox-reset-password')
}

/* Update password: called from reset-password page when logged out */
export async function updatePassword(formData: FormData) {
  const supabase = await createClient()

  const password = formData.get('password') as string

  const { data, error } = await supabase.auth.updateUser({
    password: password
  })

  if (error) {
    console.log(error)
    redirect('/error')
  }

  revalidatePath('/', 'layout')
  redirect('/login')
}

/* Change password: called from settings/account page when logged in */
export async function changePassword(formData: FormData) {
  const supabase = await createClient()

  const password = formData.get('password') as string

  const { data, error } = await supabase.auth.updateUser({
    password: password
  })

  console.log(data)
  console.log("Password updated successfully!")
}

