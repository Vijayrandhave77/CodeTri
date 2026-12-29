"use client";

import React, { useState } from "react";
import { Share2, Copy, Check } from "lucide-react";
import { FaLinkedinIn, FaXTwitter, FaWhatsapp } from "react-icons/fa6";

interface CaseStudyActionsProps {
  slug: string;
  title: string;
  liveUrl?: string;
}

export default function CaseStudyActions({ slug, title }: CaseStudyActionsProps) {
  const [copied, setCopied] = useState(false);

  const getShareUrl = () => {
    if (typeof window !== "undefined") {
      return window.location.href;
    }
    return `https://www.kodetri.com/case-studies/${slug}`;
  };

  const handleCopy = async () => {
    try {
      const url = getShareUrl();
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = url;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand("copy");
        textArea.remove();
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch (err) {
      console.error("Failed to copy link:", err);
    }
  };

  const encodedUrl = encodeURIComponent(`https://www.kodetri.com/case-studies/${slug}`);
  const encodedTitle = encodeURIComponent(`Check out this case study: ${title} by Kodetri Technologies`);

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between text-xs font-semibold text-slate-300 uppercase tracking-wider">
        <span className="flex items-center gap-1.5">
          <Share2 className="w-3.5 h-3.5 text-[#64bcd0]" />
          Share Case Study
        </span>
      </div>

      <div className="flex items-center gap-2">
        {/* Copy Link Button */}
        <button
          onClick={handleCopy}
          type="button"
          aria-label="Copy case study link"
          className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-all active:scale-95"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-300" />
              <span className="text-emerald-300 font-bold">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-slate-300" />
              <span>Copy Link</span>
            </>
          )}
        </button>

        {/* LinkedIn */}
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on LinkedIn"
          className="w-9 h-9 rounded-xl bg-white/10 hover:bg-[#0A66C2] text-white flex items-center justify-center transition-all duration-200 border border-white/15"
        >
          <FaLinkedinIn className="w-3.5 h-3.5" />
        </a>

        {/* Twitter / X */}
        <a
          href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on X"
          className="w-9 h-9 rounded-xl bg-white/10 hover:bg-black text-white flex items-center justify-center transition-all duration-200 border border-white/15"
        >
          <FaXTwitter className="w-3.5 h-3.5" />
        </a>

        {/* WhatsApp */}
        <a
          href={`https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on WhatsApp"
          className="w-9 h-9 rounded-xl bg-white/10 hover:bg-[#25D366] text-white flex items-center justify-center transition-all duration-200 border border-white/15"
        >
          <FaWhatsapp className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
