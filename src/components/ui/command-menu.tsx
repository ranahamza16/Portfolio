"use client";

// UI.Unlumen · command-menu. Native modal and keyboard controls replace
// the registry's CommandDialog, kbd and theme-provider dependencies.
import * as React from "react";
import { MagnifyingGlassIcon, ListIcon, XIcon, ArrowUpRightIcon } from "@phosphor-icons/react";
import { shell } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export type CommandMenuItemDef = {
  label: string;
  href?: string;
  download?: boolean;
  action?: () => void;
  copy?: string;
};

export type CommandMenuGroupDef = {
  heading: string;
  items: CommandMenuItemDef[];
};

const control = "inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-sm hover:bg-surface active:underline";

function CommandMenuTrigger({ onClick, open }: { onClick: () => void; open: boolean }) {
  return (
    <button type="button" onClick={onClick} aria-label={shell.menu}
      aria-haspopup="dialog" aria-expanded={open} aria-keyshortcuts="Meta+k Control+k"
      className={cn(control, "gap-2 lg:px-2")}>
      <ListIcon size={20} aria-hidden="true" className="lg:hidden" />
      <MagnifyingGlassIcon size={16} aria-hidden="true" className="hidden lg:block" />
      <kbd className="hidden rounded-sm border border-hairline-strong px-1.5 py-1 font-mono text-label-md lg:block">
        {shell.shortcut}
      </kbd>
    </button>
  );
}

export function CommandMenu({ groups }: { groups: CommandMenuGroupDef[] }) {
  const dialog = React.useRef<HTMLDialogElement>(null);
  const input = React.useRef<HTMLInputElement>(null);
  const list = React.useRef<HTMLDivElement>(null);
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState("");
  const [manual, setManual] = React.useState("");
  const session = React.useRef(0);

  const toggle = React.useCallback(() => {
    const panel = dialog.current!;
    if (panel.open) return panel.close();
    session.current++;
    setQuery("");
    setStatus("");
    setManual("");
    setOpen(true);
    panel.showModal();
    input.current?.focus();
    list.current?.scrollTo(0, 0);
  }, []);

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        e.stopPropagation();
        if (!e.repeat) toggle();
      }
    };
    document.addEventListener("keydown", down, { capture: true });
    return () => document.removeEventListener("keydown", down, { capture: true });
  }, [toggle]);

  React.useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => { root.style.overflow = previous; };
  }, [open]);

  const results = groups.map(group => ({
    ...group,
    items: group.items.filter(item => item.label.toLowerCase().includes(query.trim().toLowerCase())),
  })).filter(group => group.items.length);

  async function copy(email: string) {
    const current = session.current;
    setStatus(shell.copying);
    setManual("");
    try {
      await navigator.clipboard.writeText(email);
      if (session.current === current) setStatus(shell.copied);
    } catch {
      if (session.current !== current) return;
      setManual(email);
      setStatus(shell.failed);
    }
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLDialogElement>) {
    if (e.nativeEvent.isComposing) return;
    const tab = e.key === "Tab";
    if (!tab && !["ArrowUp", "ArrowDown", "Enter"].includes(e.key)) return;
    const controls = Array.from(e.currentTarget.querySelectorAll<HTMLElement>(
      tab ? "input,button:not(:disabled),a[href]" : "[data-command]:not(:disabled)"
    ));
    if (!controls.length) return;
    if (e.key === "Enter") {
      if (e.target === input.current) {
        e.preventDefault();
        controls[0].click();
      }
      return;
    }
    e.preventDefault();
    const i = controls.indexOf(document.activeElement as HTMLElement);
    const back = tab ? e.shiftKey : e.key === "ArrowUp";
    const next = i < 0 ? (back ? controls.length - 1 : 0) : i + (back ? -1 : 1);
    controls[(next + controls.length) % controls.length].focus();
  }

  const row = "flex min-h-11 w-full cursor-pointer items-center justify-between rounded-sm px-3 text-left text-body-sm hover:bg-surface focus-visible:bg-surface active:underline disabled:cursor-wait";
  return (
    <>
      <CommandMenuTrigger onClick={toggle} open={open} />
      <dialog ref={dialog} aria-label={shell.menu} data-lenis-prevent=""
        onKeyDown={onKeyDown}
        onClose={() => setOpen(false)}
        onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
        className="fixed inset-0 m-auto w-[min(560px,100vw-32px)] max-w-none rounded-md border border-hairline-strong bg-bg text-fg backdrop:bg-black/72 backdrop:backdrop-blur-[8px]">
        <div className="flex max-h-[min(76dvh,600px)] flex-col">
          <div className="flex shrink-0 items-center gap-3 border-b border-hairline py-2 pr-2 pl-5">
            <MagnifyingGlassIcon size={16} aria-hidden="true" />
            <input ref={input} value={query} aria-label={shell.search} placeholder={shell.search}
              onChange={e => { setQuery(e.target.value); list.current?.scrollTo(0, 0); }}
              className="h-11 min-w-0 flex-1 rounded-sm px-1 text-body-md placeholder:text-muted-strong" />
            <button className={control} aria-label={shell.close} onClick={() => dialog.current?.close()}>
              <XIcon size={16} aria-hidden="true" />
            </button>
          </div>
          <div ref={list} className="scroll-py-2 overflow-y-auto overscroll-contain px-2">
            {!results.length && (
              <div className="flex flex-wrap items-center justify-between gap-2 p-3 text-body-sm">
                <span role="status">{shell.empty}</span>
                <button className={cn(control, "px-2 underline")} onClick={() => {
                  setQuery("");
                  input.current?.focus();
                }}>{shell.clear}</button>
              </div>
            )}
            {results.map(group => (
              <div key={group.heading} role="group" aria-label={group.heading}
                className="border-b border-hairline py-2 last:border-0">
                <div className="px-3 py-2 font-mono text-label-sm uppercase text-muted-strong">{group.heading}</div>
                {group.items.map(item => item.href ? (
                  <a key={item.label} data-command="" className={row} href={item.href}
                    download={item.download} onClick={() => dialog.current?.close()}
                    target={item.href.startsWith("https:") ? "_blank" : undefined} rel="noopener noreferrer">
                    {item.label}
                    {item.href.startsWith("https:") && <ArrowUpRightIcon size={16} aria-hidden="true" />}
                  </a>
                ) : (
                  <button key={item.label} data-command="" className={row}
                    disabled={!!item.copy && status === shell.copying}
                    onClick={() => {
                      if (item.copy) return void copy(item.copy);
                      dialog.current?.close();
                      item.action?.();
                    }}>{item.label}</button>
                ))}
              </div>
            ))}
          </div>
          <div role="status" className="shrink-0 text-body-sm text-muted-strong not-empty:border-t not-empty:border-hairline not-empty:p-4">
            {status}{manual && <span className="block select-all">{manual}</span>}
          </div>
        </div>
      </dialog>
    </>
  );
}
