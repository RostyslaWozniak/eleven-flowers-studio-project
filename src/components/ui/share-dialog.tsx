"use client";

import { useState } from "react";
import {
  FacebookIcon,
  MessageCircle,
  Share2,
  TvIcon,
  XIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { isMobileDevice } from "@/lib/utils/is-mobile";
import { GoogleLogo } from "./icons/google-logo";
import { DialogWrapper } from "../dialog-wrapper";

type ShareDialogProps = {
  title: string;
  url?: string;
  text?: string;
};

function getShareLinks(url: string, title: string, text = "") {
  const u = encodeURIComponent(url);
  const subject = encodeURIComponent(title);
  const body = encodeURIComponent(`${text}\n\n${url}`.trim());

  return [
    {
      name: "WhatsApp",
      icon: MessageCircle,
      color: "bg-[#25D366]",
      href: `https://wa.me/?text=${body}`,
    },
    {
      name: "Facebook",
      icon: FacebookIcon,
      color: "bg-[#1877F2]",
      href: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
    },
    {
      name: "X",
      icon: XIcon,
      color: "bg-black",
      href: `https://x.com/intent/post?url=${u}&text=${subject}`,
    },
    {
      name: "Gmail",
      icon: GoogleLogo,
      color: "bg-[#EA4335]",
      href: `https://mail.google.com/mail/?view=cm&fs=1&su=${subject}&body=${body}`,
    },
    {
      name: "Telegram",
      icon: TvIcon,
      color: "bg-[#26A5E4]",
      href: `https://t.me/share/url?url=${u}&text=${subject}`,
    },
  ];
}

export function ShareDialog({ title, url, text }: ShareDialogProps) {
  const [open, setOpen] = useState(false);
  const [shareUrl, setShareUrl] = useState("");
  const [copied, setCopied] = useState(false);

  async function handleClick() {
    const current = url ?? window.location.href;
    if (isMobileDevice() && navigator.share) {
      try {
        await navigator.share({ title, text, url: current });
      } catch (error) {
        if ((error as Error).name !== "AbortError") console.error(error);
      }
      return;
    }

    setShareUrl(current);
    setOpen(true);
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <>
      <Button variant="outline" size="sm" onClick={handleClick}>
        <Share2 aria-hidden="true" />
        Share
      </Button>
      <DialogWrapper isOpen={open} setIsOpen={setOpen} title="Share">
        <ul className="-mx-1 flex snap-x gap-4 overflow-x-auto px-1 pb-2">
          {getShareLinks(shareUrl, title, text).map(
            ({ name, icon: Icon, color, href }) => (
              <li key={name} className="snap-start">
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-16 flex-col items-center gap-2 text-xs"
                >
                  <span
                    className={`grid size-14 place-items-center rounded-full text-white ${color}`}
                  >
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  {name}
                </a>
              </li>
            ),
          )}
        </ul>
        <div className="flex items-center gap-2 rounded-lg border p-1.5 pl-3">
          <Input
            readOnly
            value={shareUrl}
            aria-label="Link to share"
            onFocus={(e) => e.currentTarget.select()}
            className="h-8 border-0 p-0 shadow-none focus-visible:ring-0"
          />
          <Button size="sm" className="rounded-full" onClick={handleCopy}>
            {copied ? "Copied" : "Copy"}
          </Button>
        </div>
      </DialogWrapper>
    </>
  );
}
