/* Login page */
//import LoginForm from "@/components/ui/authentication/login-form"

// export default function Page() {
//   return <LoginForm />;
// };

import { login, signup } from "@/app/(auth)/login/actions"
import { EmailLoginForm } from "@/components/ui/authentication/email-login-form"

export default function LoginPage() {
  return (
      <>
        <EmailLoginForm />
      </>
    // <form className="bg-red-500">
    //   <label htmlFor="email">Email:</label>
    //   <input id="email" name="email" type="email" required />
    //   <label htmlFor="password">Password:</label>
    //   <input id="password" name="password" type="password" required />
    //   <button formAction={login}>Log in</button>
    //   <button formAction={signup}>Sign up</button>
    // </form>
  )
}