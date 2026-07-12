import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "About | ScreenDiff Compare",
  description:
    "Why we built ScreenDiff Compare, a free tool to visually compare the real-world size of screens before you buy.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0c0c0e] text-zinc-100 font-sans flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 w-full max-w-3xl mx-auto px-6 py-12 flex flex-col gap-8 text-sm leading-relaxed text-neutral-300">
        <div className="border-b border-neutral-900 pb-4">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-100">
            About ScreenDiff Compare
          </h1>
        </div>

        <section className="flex flex-col gap-2">
          <h2 className="text-sm font-bold font-mono uppercase tracking-wider text-zinc-200">
            The problem
          </h2>
          <p className="text-neutral-400">
            Screen size is one of the hardest things to judge from a spec sheet.
            A 24" monitor and a 27" monitor sound close, but a diagonal is just
            a straight line — it doesn't tell you how much wider or taller a
            screen actually is, or how that difference will feel on your desk.
            Aspect ratio changes the math too: a 21:9 ultrawide and a 16:9
            monitor with the same diagonal can have very different real
            dimensions.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-sm font-bold font-mono uppercase tracking-wider text-zinc-200">
            What this tool does
          </h2>
          <p className="text-neutral-400">
            ScreenDiff Compare converts diagonal size and aspect ratio into real
            width and height, then draws the screens to scale, side by side or
            overlapped, so you can see the actual difference before you buy. It
            works for monitors, laptops, phones, and tablets — anything with a
            diagonal spec and an aspect ratio.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-sm font-bold font-mono uppercase tracking-wider text-zinc-200">
            How the math works
          </h2>
          <p className="text-neutral-400">
            Given a diagonal <em>d</em> and an aspect ratio <em>w:h</em>, we
            treat the screen as a right triangle where the diagonal is the
            hypotenuse. Solving for the scale factor{" "}
            <code className="text-purple-400">k = d / √(w² + h²)</code> gives
            the real width (<code className="text-purple-400">w × k</code>) and
            height (<code className="text-purple-400">h × k</code>) in the same
            unit as the diagonal.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-sm font-bold font-mono uppercase tracking-wider text-zinc-200">
            Why it's free
          </h2>
          <p className="text-neutral-400">
            ScreenDiff Compare is a personal project, built and maintained by
            Althalost Tools. There's no account, no paywall, and no data
            collection beyond basic, anonymized usage analytics. The site may
            show ads to help cover hosting costs — see our{" "}
            <a
              href="/privacy-policy"
              className="text-purple-400 hover:text-purple-300 underline underline-offset-2"
            >
              Privacy Policy
            </a>{" "}
            for details.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-sm font-bold font-mono uppercase tracking-wider text-zinc-200">
            Feedback
          </h2>
          <p className="text-neutral-400">
            Found a bug, or a device preset you'd like added? Reach out at{" "}
            <a
              href="mailto:contact@althalosttools.example"
              className="text-purple-400 hover:text-purple-300 underline underline-offset-2"
            >
              contact@althalosttools.example
            </a>
            .
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
