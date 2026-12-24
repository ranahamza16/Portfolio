"use client";

import { Eyebrow } from "@/components/ui/eyebrow";
import Image from "next/image";
import { useState, type ReactNode } from "react";
import { Disclosure } from "@/components/ui/disclosure";
import { portfolio, profile, shell } from "@/data/portfolio";

const linkStyle = "inline-flex min-h-11 items-center border-b border-hairline-strong font-mono text-label-md hover:underline active:opacity-80";

function Portrait() {
  const [failed, setFailed] = useState(false);
  const study = portfolio.education[0];
  return (
    <div className="aspect-4/5 overflow-hidden rounded-sm bg-surface md:col-span-4">
      {failed ? (
        <div className="flex h-full flex-col justify-end gap-2 border border-hairline p-6">
          <p className="font-display text-headline-md">{portfolio.identity.name}</p>
          <p className="text-body-md text-muted-strong">{study.qualification} · {study.school}</p>
        </div>
      ) : (
        <Image src={portfolio.identity.portrait} alt={profile.portrait} width={900} height={1125}
          unoptimized onError={() => setFailed(true)} className="size-full object-cover contrast-105 grayscale" />
      )}
    </div>
  );
}

export function ProfileFaqSection({ children }: { children: ReactNode }) {
  return (
    <section id="profile" tabIndex={-1} aria-labelledby="profile-title"
      className="scroll-mt-16 border-t border-hairline px-4 py-16 md:px-6 md:py-24 lg:scroll-mt-[72px] lg:py-28">
      <div className="mx-auto max-w-[1200px]">
        <p className="font-mono text-label-md text-muted-strong"><Eyebrow>{profile.eyebrow}</Eyebrow></p>
        <h2 id="profile-title" className="mt-2 font-display text-headline-lg">{profile.heading}</h2>
        <p className="mt-4 text-body-md text-fg-soft">{profile.thesis}</p>
        <div className="mt-8 grid items-start gap-6 md:grid-cols-12">
          <Portrait />
          <div className="md:col-span-8">
            <p className="max-w-prose text-body-lg">{portfolio.identity.bio}</p>
            <h3 className="mt-8 font-display text-headline-md">{profile.education}</h3>
            <ul className="mt-4 divide-y divide-hairline border-y border-hairline">
              {portfolio.education.map(study => (
                <li key={study.qualification} className="flex flex-wrap justify-between gap-2 py-4">
                  <div>
                    <p className="text-body-md">{study.qualification}</p>
                    <p className="text-body-sm text-muted-strong">{study.school}</p>
                  </div>
                  <span className="font-mono text-label-md text-muted-strong">{study.dates}</span>
                </li>
              ))}
            </ul>
            <h3 className="mt-8 font-display text-headline-md">{profile.skills}</h3>
            <dl className="mt-4 space-y-2">
              {Object.entries(profile.tiers).map(([tier, label]) => (
                <div key={tier} className="grid grid-cols-[6rem_1fr] items-baseline gap-2">
                  <dt className="font-mono text-label-md text-muted-strong">{label}</dt>
                  <dd className="text-body-md">{portfolio.skills[tier].join(" · ")}</dd>
                </div>
              ))}
            </dl>
            <nav aria-label={profile.links} className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              <a className={linkStyle} href={portfolio.identity.resume} download>{shell.cv}</a>
              <a className={linkStyle} href={portfolio.contact.github}>{profile.github}</a>
              <a className={linkStyle} href={portfolio.contact.linkedin}>{profile.linkedin}</a>
            </nav>
          </div>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-12">
          <section className={children ? "md:col-span-6" : "md:col-span-12"}>
            <h3 className="font-display text-headline-md">{profile.campus}</h3>
            <ul className="mt-4 divide-y divide-hairline border-y border-hairline">
              {portfolio.affiliations.map(item => (
                <li key={item.organization} className="flex flex-wrap justify-between gap-2 py-4">
                  <div>
                    <h4 className="text-body-md">{item.organization} · {item.role}</h4>
                    <p className="text-body-sm text-muted-strong">{item.contribution}</p>
                  </div>
                  <span className="font-mono text-label-md text-muted-strong">{item.dates}</span>
                </li>
              ))}
            </ul>
          </section>
          {children}
        </div>
        <ol aria-label={profile.faq} className="mt-12 border-t border-hairline">
          {portfolio.faq.map((entry, index) => <Disclosure key={entry.question} index={index} {...entry} />)}
        </ol>
      </div>
    </section>
  );
}
