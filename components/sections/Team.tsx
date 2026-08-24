import Image from "next/image";

import { siteConfig } from "@/lib/config/site";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { InstagramIcon } from "@/components/shared/BrandIcons";

export function Team() {
  const { team } = siteConfig;
  if (!team.enabled) return null;

  return (
    <section
      id={team.id}
      aria-labelledby={`${team.id}-heading`}
      className="scroll-mt-20 py-16 md:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="MEET OUR BARBERS"
          title={team.title}
          description={team.description}
          align="center"
          divider
        />

        <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {team.members.map((member, index) => (
            <Reveal key={member.name} delay={index * 130}>
              <article className="group">
                <div className="relative aspect-[3/4] overflow-hidden border border-line" style={{ position: "relative" }}>
                  <Image
                    src={member.image.src}
                    alt={member.image.alt}
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                    className="object-cover grayscale transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:grayscale-0"
                  />
                  <span
                    aria-hidden
                    className="absolute bottom-3 left-3 h-9 w-9 border-b border-l border-accent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <span
                    aria-hidden
                    className="absolute right-3 top-3 h-9 w-9 border-r border-t border-accent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                </div>

                <h3 className="mt-6 font-display text-2xl font-medium uppercase tracking-wide text-foreground">
                  {member.name}
                </h3>
                <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.26em] text-accent">
                  {member.role}
                </p>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
                  {member.bio}
                </p>
                {member.instagram ? (
                  <a
                    href={member.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent-strong"
                  >
                    <InstagramIcon aria-hidden className="size-4" />
                    Follow
                  </a>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
