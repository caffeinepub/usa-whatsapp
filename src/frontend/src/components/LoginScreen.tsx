import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Button } from '@/components/ui/button';
import { LogIn } from 'lucide-react';

export function LoginScreen() {
  const { login, isLoggingIn } = useInternetIdentity();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-terracotta/10 via-background to-sage/10 px-4">
      <div className="w-full max-w-md space-y-8 text-center">
        <div className="space-y-4">
          <img
            src="/assets/generated/app-icon.dim_512x512.png"
            alt="USA WhatsApp"
            className="mx-auto h-24 w-24 rounded-3xl shadow-lg"
          />
          <h1 className="text-4xl font-bold tracking-tight text-foreground">
            USA WhatsApp
          </h1>
          <p className="text-lg text-muted-foreground">
            Connect with friends and family securely
          </p>
        </div>

        <div className="rounded-2xl bg-card p-8 shadow-xl">
          <img
            src="/assets/generated/welcome-banner.dim_1200x400.png"
            alt="Welcome"
            className="mb-6 w-full rounded-xl"
          />
          <p className="mb-6 text-muted-foreground">
            Sign in with your Internet Identity to start messaging
          </p>
          <Button
            onClick={login}
            disabled={isLoggingIn}
            size="lg"
            className="w-full"
          >
            {isLoggingIn ? (
              <>
                <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent"></div>
                Connecting...
              </>
            ) : (
              <>
                <LogIn className="mr-2 h-5 w-5" />
                Sign In
              </>
            )}
          </Button>
        </div>

        <p className="text-sm text-muted-foreground">
          Secure, private messaging on the Internet Computer
        </p>
      </div>
    </div>
  );
}
