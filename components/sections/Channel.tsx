import { SOCIAL } from "@/content/site";
import { Button, Arrow } from "@/components/ui/Button";

export function Channel() {
  return (
    <section id="itul" className="relative bg-cream py-24 md:py-32">
      <div className="shell grid grid-cols-12 gap-x-6 gap-y-16">
        {/* iTul: deliberately compact, per the brief. */}
        <div data-reveal className="col-span-12 md:col-span-5">
          <p className="group font-display text-6xl leading-none text-pine" aria-label="iTul">
            <span aria-hidden className="inline-block transition-transform duration-500 group-hover:-translate-x-1">i</span>
            <span aria-hidden className="inline-block transition-transform duration-500 group-hover:translate-x-1">Tul</span>
          </p>
          <p className="eyebrow mt-5 text-stone">Pronounced &ldquo;I Tool.&rdquo;</p>
          <p className="mt-4 max-w-[28ch] font-display text-2xl leading-snug text-pine">The tool to know and heal thyself!</p>
          <a href={SOCIAL.youtube} target="_blank" rel="noopener noreferrer" className="group mt-6 inline-flex items-center gap-2 font-medium text-pine underline-offset-4 hover:underline">
            See how iTul works on YouTube <Arrow />
          </a>
        </div>

        <div data-reveal className="col-span-12 border-t border-pine/15 pt-16 md:col-span-6 md:col-start-7 md:border-l md:border-t-0 md:pl-12 md:pt-0">
          <p className="eyebrow text-ochre">{SOCIAL.youtubeHandle}</p>
          <h2 className="mt-4 font-display text-[clamp(2.2rem,3.6vw,3.4rem)] leading-[1.02] tracking-[-0.02em] text-pine">Watch us on YouTube</h2>
          <p className="mt-5 max-w-[40ch] text-lg leading-relaxed text-ink/70">Tips, how-tos, and stories from James Sherman and Vermont&rsquo;s Best.</p>
          <Button href={SOCIAL.youtube} target="_blank" rel="noopener noreferrer" variant="pine" className="mt-8">
            <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden>
              <path d="M6 4.5v11l9-5.5Z" fill="currentColor" />
            </svg>
            Visit our YouTube channel
          </Button>
        </div>
      </div>
    </section>
  );
}
