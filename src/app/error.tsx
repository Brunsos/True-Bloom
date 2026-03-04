"use client";

import { Button } from "@/components/ui/Button";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center px-4">
        <h1 className="text-4xl font-bold text-foreground mb-4">
          Something went wrong
        </h1>
        <p className="text-text-secondary mb-8 max-w-md mx-auto">
          We apologize for the inconvenience. Please try again.
        </p>
        <Button onClick={() => reset()} size="lg">
          Try Again
        </Button>
      </div>
    </div>
  );
}
