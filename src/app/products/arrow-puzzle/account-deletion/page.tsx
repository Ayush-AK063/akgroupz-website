import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container, Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Delete your Arrow Puzzle account",
  description: "How to permanently delete your Arrow Puzzle account and everything kept with it.",
};

const STEPS = ["Open Arrow Puzzle and tap your picture to see your profile.", "Go to Settings, then Delete your account.", "Confirm it. Your account is gone at once."];

export default function AccountDeletionPage() {
  return (
    <div className="relative min-h-svh overflow-hidden bg-[#040a20] pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[1000px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(12_125_255/0.18),transparent)]" />
      <Container className="relative">
        <div className="mx-auto max-w-xl">
          <Link href="/products/arrow-puzzle" className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white">
            <ArrowLeft className="size-4" /> Back to Arrow Puzzle
          </Link>
          <div className="mt-8">
            <Eyebrow>Arrow Puzzle account</Eyebrow>
          </div>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">Delete your account</h1>
          <p className="mt-6 leading-relaxed text-white/70">You can do it yourself in the app:</p>
          <ol className="mt-5 space-y-4">
            {STEPS.map((s, i) => (
              <li key={s} className="flex gap-4 leading-relaxed text-white/80">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#0c7dff]/25 text-sm font-semibold text-[#9fd6ff]">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
          <p className="mt-8 leading-relaxed text-white/70">
            No longer have the app? Write to{" "}
            <a href="mailto:clinko.support@gmail.com?subject=Delete%20my%20Arrow%20Puzzle%20account" className="text-white underline underline-offset-4">clinko.support@gmail.com</a>{" "}
            from the email address of the Google account you play with, and we delete it for you.
          </p>
          <div className="mt-8 space-y-3 border-t border-white/10 pt-8 text-sm leading-relaxed text-white/60">
            <p>
              <strong className="font-medium text-white/85">What is deleted:</strong> your sign-in, name and picture, levels, stars, XP, golden arrows, everything you bought in the shop and the time you played. It cannot be brought back.
            </p>
            <p>
              <strong className="font-medium text-white/85">What is kept:</strong> nothing of your game. If you started an Arrow Puzzle task in Clinko, we keep the ID of your Google account for up to 7 days, only to tell Clinko that the account is gone.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
