import { SignedIn, SignedOut, SignInButton, SignUpButton } from "@clerk/nextjs";

import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden text-zinc-50 px-6">
      <div className="pointer-events-none absolute inset-0 z-0">
        {/* Soft colorful glow background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_#4f46e5_0,_transparent_55%),radial-gradient(circle_at_bottom,_#0ea5e9_0,_transparent_55%)] opacity-70" />
        {/* Learning themed image with light blur on the right side */}
        <div
          className="absolute right-[-10%] top-1/2 h-[140%] w-[60%] -translate-y-1/2 rounded-[3rem] bg-cover bg-center blur-sm opacity-80"
          style={{
            backgroundImage:
              "url('https://images.pexels.com/photos/4144294/pexels-photo-4144294.jpeg?auto=compress&cs=tinysrgb&w=1600')",
          }}
        />
        {/* Dark gradient overlay for readability, kept subtle so image stays visible */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/30 via-zinc-950/55 to-zinc-950/80" />
      </div>

      <div className="relative z-10 max-w-3xl w-full flex flex-col items-center gap-8 text-center sm:items-start sm:text-left">
        <span className="inline-flex items-center rounded-full border border-zinc-800 bg-zinc-900/70 px-3 py-1 text-xs font-medium text-zinc-300">
          Flashcard-first learning for serious learners
        </span>
        <h1 className="text-4xl sm:text-5xl font-semibold leading-tight tracking-tight">
          Flashy Cardy, manage your knowledge with a flashcard learning system.
        </h1>
        <p className="max-w-xl text-base sm:text-lg leading-relaxed text-zinc-400">
          Create, study, and track your progress all in one place. Build
          decks that stick, schedule smart reviews, and stay on top of
          everything you&apos;re learning.
        </p>

        <SignedOut>
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <SignUpButton mode="modal">
              <Button
                size="lg"
                className="rounded-full px-6 text-sm sm:text-base shadow-md shadow-primary/40"
              >
                Get started for free
              </Button>
            </SignUpButton>
            <SignInButton mode="modal">
              <Button
                variant="outline"
                size="lg"
                className="rounded-full px-6 text-sm sm:text-base"
              >
                I already have an account
              </Button>
            </SignInButton>
          </div>
        </SignedOut>

        <SignedIn>
          <p className="mt-4 text-sm text-zinc-400">
            You&apos;re signed in. Head to your decks to keep learning.
          </p>
        </SignedIn>
      </div>
    </main>
  );
}
