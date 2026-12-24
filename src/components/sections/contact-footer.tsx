import { Eyebrow } from "@/components/ui/eyebrow";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import { ButtonCopy } from "@/components/ui/button-copy";
import { contact, portfolio } from "@/data/portfolio";

const link = "inline-flex min-h-11 min-w-11 items-center py-2 text-body-md text-muted-strong hover:text-fg hover:underline active:opacity-80";

export function ContactFooter() {
  return (
    <footer id="contact" tabIndex={-1} aria-labelledby="contact-title"
      className="min-h-[calc(100dvh-64px)] scroll-mt-16 border-t border-hairline px-4 py-16 md:px-6 md:py-24 lg:min-h-[calc(100dvh-72px)] lg:scroll-mt-[72px] lg:py-28">
      <div className="mx-auto max-w-[1200px]">
        <p className="font-mono text-label-md text-muted-strong"><Eyebrow>{contact.eyebrow}</Eyebrow></p>
        <h2 id="contact-title" className="mt-2 font-display text-headline-lg">{contact.heading}</h2>
        <p className="mt-4 text-body-md text-fg-soft">{contact.thesis}</p>
        <div className="mt-8 grid items-start gap-6 md:grid-cols-2">
          <a href={contact.mail.href}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-fg px-4 font-mono text-label-lg text-bg hover:bg-fg-soft active:underline">
            {contact.hello}<ArrowUpRightIcon aria-hidden="true" size={18} />
          </a>
          <ButtonCopy />
        </div>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          {contact.channels.map(({ label, href }) => href && (
            <a key={href} className={link} href={href}>{label}</a>
          ))}
        </div>
        <nav aria-label={contact.sitemap} className="mt-12 grid gap-6 border-t border-hairline pt-8 md:grid-cols-2 lg:grid-cols-4">
          {contact.groups.map(({ title, links }) => (
            <div key={title}>
              <h3 className="font-display text-headline-md">{title}</h3>
              <ul className="mt-4">
                {links.map(({ label, href }) => href && (
                  <li key={label}>
                    <a className={link} href={href} download={href === portfolio.identity.resume}>{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </footer>
  );
}
