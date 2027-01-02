import { Plus } from "lucide-react";
import { FAQS } from "@/data/data";
import { whatsappLink } from "@/lib/site";

export default function FAQ() {
  return (
    <section id="questions" className="shell section-pad grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
      <div>
        <p className="eyebrow">A few helpful answers</p>
        <h2 className="title mt-4">A little question?<br />We&apos;re right here.</h2>
        <p className="mt-5 max-w-sm text-base leading-relaxed text-ink-soft">There&apos;s a real home kitchen behind every order. If you need a hand, just say hello.</p>
        <a href={whatsappLink("Hi Sweetilo! I have a question about your homemade menu.")} target="_blank" rel="noopener noreferrer" className="text-link mt-5">Chat with our kitchen</a>
      </div>
      <div>
        {FAQS.map(({ question, answer }) => <details key={question} className="group border-b border-plum/15 first:border-t"><summary className="flex min-h-[80px] items-center justify-between gap-6 py-5 text-base font-medium">{question}<Plus size={19} strokeWidth={1.5} className="faq-chevron shrink-0 text-plum" aria-hidden="true" /></summary><p className="max-w-xl pb-6 pr-8 text-base leading-relaxed text-ink-soft">{answer}</p></details>)}
      </div>
    </section>
  );
}
