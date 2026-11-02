"use client";

import React, { useState } from "react";
import { Share2, Copy, Check, ExternalLink } from "lucide-react";
import { FaLinkedinIn, FaXTwitter, FaWhatsapp } from "react-icons/fa6";

interface CaseStudyActionsProps {
  slug: string;
  title: string;
  liveUrl?: string;
}

export default function CaseStudyActions({ slug, title, liveUrl }: CaseStudyActionsProps) {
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
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-semibold text-slate-400 uppercase tracking-wider">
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
          className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-xs transition-all active:scale-95"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-emerald-600" />
              <span className="text-emerald-700 font-bold">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 text-slate-500" />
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
          className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-[#0A66C2] text-slate-600 hover:text-white flex items-center justify-center transition-all duration-200 shadow-2xs hover:shadow-md"
        >
          <FaLinkedinIn className="w-4 h-4" />
        </a>

        {/* Twitter / X */}
        <a
          href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on X"
          className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-black text-slate-600 hover:text-white flex items-center justify-center transition-all duration-200 shadow-2xs hover:shadow-md"
        >
          <FaXTwitter className="w-3.5 h-3.5" />
        </a>

        {/* WhatsApp */}
        <a
          href={`https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on WhatsApp"
          className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-[#25D366] text-slate-600 hover:text-white flex items-center justify-center transition-all duration-200 shadow-2xs hover:shadow-md"
        >
          <FaWhatsapp className="w-4 h-4" />
        </a>
      </div>

      {liveUrl && (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-[#064268] to-[#0b5c91] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg hover:from-[#084e7a] hover:to-[#064268] transition-all group"
        >
          <span>Launch Live Platform</span>
          <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      )}
    </div>
  );
}

