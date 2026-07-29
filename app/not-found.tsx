import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <div className="absolute inset-0 grid-bg" />
      <div className="relative z-10">
        <p className="font-display text-8xl font-semibold text-gradient-animated">
          404
        </p>
        <h1 className="mt-4 font-display text-2xl font-medium text-white">
          This page drifted off-screen.
        </h1>
        <p className="mt-2 text-muted">
          The page you&apos;re looking for doesn&apos;t exist or was moved.
        </p>
        <Button asChild size="lg" variant="gradient" className="mt-8">
          <Link href="/">Back to home</Link>
        </Button>
      </div>
    </div>
  );
}
