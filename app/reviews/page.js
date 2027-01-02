import Link from "next/link";
import { Heart, MessageCircle, PenLine } from "lucide-react";
import { whatsappLink } from "@/lib/site";

export const metadata = {
  title: "Share Your Feedback",
  description:
    "Tell Sweetilo about your homemade bakery order. Share your feedback directly with us on WhatsApp.",
};

const FEEDBACK_PROMPTS = [
  {
    title: "What did you try?",
    description: "Tell us which Sweetilo favourites were part of your order.",
  },
  {
    title: "What made you smile?",
    description: "The taste, the little details, or a moment you shared. We would love to hear it.",
  },
  {
    title: "What could be better?",
    description: "Honest thoughts help us understand what matters to you.",
  },
];

export default function ReviewsPage() {
  const feedbackLink = whatsappLink(
    "Hi Sweetilo! I'd like to share feedback about my order.\n\nWhat I ordered:\nMy feedback:"
  );

  return (
    <>
      <section className="shell pb-16 pt-12 sm:pb-24 sm:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <p className="eyebrow mb-6 text-plum">A note for our kitchen</p>
            <h1 className="display max-w-2xl text-ink">
              A little note<br />
              <span className="text-plum">goes a long way.</span>
            </h1>
            <p className="mt-7 max-w-lg text-base leading-relaxed text-ink-soft sm:text-lg">
              Tried something from Sweetilo? Whether it made your day or could
              have been better, we would love to hear about your experience.
            </p>
            <a
              href={feedbackLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-8"
            >
              <MessageCircle aria-hidden="true" className="h-4 w-4" />
              Share feedback on WhatsApp
            </a>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-ink-soft">
              Your message opens in WhatsApp for you to review and send.
            </p>
          </div>

          <div className="relative rounded-[2rem] bg-lilac-pale p-7 sm:p-12">
            <div className="rounded-2xl border border-plum/10 bg-cream p-8 shadow-[0_18px_45px_rgba(80,8,112,0.06)] sm:p-10">
              <Heart aria-hidden="true" className="mb-9 h-9 w-9 text-plum" strokeWidth={1.2} />
              <p className="font-serif text-[2rem] leading-tight text-ink sm:text-[2.5rem]">
                The best part of<br />
                homemade is<br />
                <span className="text-plum">sharing it.</span>
              </p>
              <div className="mb-5 mt-9 h-px w-full bg-plum/15" />
              <p className="text-xs uppercase tracking-[0.16em] text-ink-soft">With love, Sweetilo</p>
            </div>
            <span className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-plum text-cream sm:right-7 sm:top-7">
              <PenLine aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />
            </span>
          </div>
        </div>
      </section>

      <section className="border-y border-plum/10 bg-white/50">
        <div className="shell py-14 sm:py-20">
          <div className="mb-10 max-w-xl">
            <p className="eyebrow mb-4 text-plum">Not sure where to start?</p>
            <h2 className="title text-ink">It is all in <span className="text-plum">the little details.</span></h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3 md:gap-12">
            {FEEDBACK_PROMPTS.map(({ title, description }) => (
              <article key={title} className="border-t border-plum/20 pt-6">
                <h3 className="mt-5 font-serif text-2xl text-ink">{title}</h3>
                <p className="mt-3 max-w-xs text-sm leading-7 text-ink-soft">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-14 sm:py-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-plum/15 px-7 py-8 sm:px-10 md:flex-row md:items-center">
          <div>
            <h2 className="font-serif text-2xl text-ink">Still deciding what to try?</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Cakes, chicken bread, nuggets, fries, and brownies. Find your favourite.
            </p>
          </div>
          <Link href="/menu" className="btn btn-outline shrink-0">
            Explore the menu
          </Link>
        </div>
        <p className="mt-8 text-center text-sm leading-relaxed text-ink-soft">
          Need help with an existing order?{" "}
          <a
            href={whatsappLink("Hi Sweetilo! I need help with an existing order.")}
            target="_blank"
            rel="noopener noreferrer"
            className="text-plum underline underline-offset-4"
          >
            Message us directly.
          </a>
        </p>
      </section>
    </>
  );
}
