"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { whatsappLink } from "@/content/site";

// 30-years anniversary offer strip, shown at the top of the fixed header on every page.
// To retire the offer, remove <AnniversaryBanner /> from Header.tsx (and the --banner-h rule in globals.css).
const KEY = "bbmc-anniversary-banner-closed";

export default function AnniversaryBanner() {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY) === "1") setOpen(false);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("banner-closed", !open);
  }, [open]);

  if (!open) return null;

  const close = () => {
    setOpen(false);
    try {
      localStorage.setItem(KEY, "1");
    } catch {}
  };

  return (
    <div className="relative flex h-[var(--banner-h)] items-center justify-center bg-brand-700 px-10 text-white">
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener"
        className="truncate text-center text-xs font-medium hover:underline sm:text-sm"
      >
        <span aria-hidden="true">🎉 </span>
        <span className="hidden sm:inline">
          <strong className="font-semibold">Celebrating 30 years of BBMC.</strong> Special anniversary discounts on our services.
        </span>
        <span className="sm:hidden">
          <strong className="font-semibold">30 years of BBMC:</strong> anniversary discounts
        </span>
      </a>
      <button
        type="button"
        onClick={close}
        aria-label="Close anniversary offer"
        className="absolute right-1 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-white/80 hover:bg-white/10 hover:text-white"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
