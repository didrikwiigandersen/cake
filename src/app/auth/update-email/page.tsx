export default async function UpdateEmailPage() {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-semibold mb-4">Check your inbox</h1>
          <p className="text-muted-foreground">
            We've sent you a verification link to your new email address. Please check your inbox and click the link to update your email address.
          </p>
        </div>
      </div>
    );
  }