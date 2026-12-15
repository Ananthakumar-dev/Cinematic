import Link from "next/link";
import {
  Clapperboard,
  Headphones,
  Mail,
  TicketCheck,
} from "lucide-react";

import Logo from "@/components/site/logo";
import { Button, buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { FOOTER_DIRECTORY } from "@/lib/mock-home";

const SUPPORT_HIGHLIGHTS = [
  {
    icon: Headphones,
    label: "24/7 CUSTOMER CARE",
  },
  {
    icon: TicketCheck,
    label: "RESEND BOOKING CONFIRMATION",
  },
  {
    icon: Mail,
    label: "SUBSCRIBE TO THE NEWSLETTER",
  },
];

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "X (Twitter)",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-4">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4">
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3v6Z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="w-full bg-zinc-900 text-zinc-300">
      {/* Partner CTA Bar (BookMyShow "List your Show" strip) */}
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-6 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-start gap-3 sm:items-center">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-zinc-800 text-rose-400">
            <Clapperboard className="size-5" />
          </div>
          <div className="space-y-0.5 text-sm">
            <p className="font-semibold text-white">
              List your Show
              <span className="ml-2 font-normal text-zinc-400">
                Got a show, event, activity or a great experience? Partner with
                us &amp; get listed on Cinematic.
              </span>
            </p>
          </div>
        </div>

        <Link
          href="#"
          className={cn(
            buttonVariants({ size: "default" }),
            "shrink-0 bg-rose-600 text-white hover:bg-rose-700"
          )}
        >
          Contact today!
        </Link>
      </div>

      {/* Trust & Support Strip */}
      <div className="w-full bg-zinc-800/80 py-6">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          {SUPPORT_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex flex-col items-center justify-center gap-2 text-center text-zinc-400 transition-colors hover:text-zinc-200"
              >
                <Icon className="size-7 stroke-[1.5]" />
                <span className="text-[11px] font-medium tracking-wider uppercase">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Directory Links */}
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FOOTER_DIRECTORY.map((section) => (
            <div key={section.heading} className="space-y-2.5">
              <h3 className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                {section.heading}
              </h3>
              <ul className="space-y-1.5 text-xs text-zinc-400">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Brand Divider */}
        <div className="flex items-center gap-4 pt-4">
          <Separator className="flex-1 bg-zinc-700" />
          <Logo
            className="text-white"
            iconClassName="text-rose-500"
          />
          <Separator className="flex-1 bg-zinc-700" />
        </div>

        {/* Social Links & Copyright */}
        <div className="flex flex-col items-center gap-4 pb-2 text-center">
          <div className="flex items-center gap-2">
            {SOCIAL_LINKS.map((social) => (
              <Button
                key={social.label}
                variant="ghost"
                size="icon"
                nativeButton={false}
                render={
                  <Link href={social.href} aria-label={social.label} />
                }
                className="rounded-full bg-zinc-800 text-zinc-300 hover:bg-zinc-700 hover:text-white"
              >
                {social.icon}
              </Button>
            ))}
          </div>

          <p className="max-w-2xl text-[11px] leading-relaxed text-zinc-500">
            Copyright 2026 &copy; Cinematic Entertainment Pvt. Ltd. All Rights
            Reserved. The content and images used on this site are copyright
            protected and copyrights vests with the respective owners.
          </p>
        </div>
      </div>
    </footer>
  );
}
