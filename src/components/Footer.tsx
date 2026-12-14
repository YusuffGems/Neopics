import { Instagram, ArrowUpRight, MessageCircle } from "lucide-react";
import { buildWaUrl, trackWaClick } from "@/lib/wa";

import p1 from "@/assets/portfolio-1.jpg";
import p2 from "@/assets/portfolio-2.jpg";
import p3 from "@/assets/portfolio-3.jpg";
import p4 from "@/assets/portfolio-4.jpg";
import p5 from "@/assets/portfolio-5.jpg";
import p6 from "@/assets/portfolio-6.jpg";
import Neopics from "@/assets/logo.png";

const footerWa = buildWaUrl({
  message: "Hi Neopics, I want to book a photoshoot",
  source: "footer",
  campaign: "footer_link",
});

const grid = [p1, p2, p3, p4, p5, p6];
const INSTAGRAM_URL = "https://www.instagram.com/jayarajs2006";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background text-foreground overflow-hidden">
      {/* FULL-BLEED INSTAGRAM FILMSTRIP */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border-b border-border">
        {grid.map((src, i) => (
          <a
            key={i}
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="relative aspect-[4/5] overflow-hidden group border-r border-b lg:border-b-0 border-border last:border-r-0"
          >
            <img
              src={src}
              alt={`Neopics portfolio preview ${i + 1}`}
              loading="lazy"
              className="w-full h-full object-cover grayscale contrast-110 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-white bg-black/60 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-white/20">
                <Instagram size={12} />
                View
              </span>
            </div>
          </a>
        ))}
      </div>

      {/* MAIN EDITORIAL CTA & BRAND SECTION */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end pb-16 border-b border-border">
          
          {/* LEFT: BIG EDITORIAL HEADING */}
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-block text-[10px] uppercase tracking-[0.4em] text-accent">
              Let’s Create Together
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif italic tracking-wide leading-tight">
              Timeless frames for your <br className="hidden sm:block" />
              most defining moments.
            </h2>
          </div>

          {/* RIGHT: SPECIALTIES & ACTION BUTTONS */}
          <div className="lg:col-span-5 flex flex-col lg:items-end justify-between gap-6">
            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground lg:text-right">
              Wedding • Portrait • Cinematic Photography
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={footerWa}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWaClick("footer")}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-foreground text-background text-xs uppercase tracking-[0.2em] font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <MessageCircle size={15} />
                Book a Session
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-foreground/20 text-xs uppercase tracking-[0.2em] hover:border-accent hover:text-accent transition-colors"
              >
                <Instagram size={15} />
                @jayarajs2006
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR: LOGO, COPYRIGHT & CREDIT */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <a href="#" className="flex items-center gap-3 group">
            <img
              src={Neopics}
              alt="NEOPICS Logo"
              className="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </a>

          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 text-[11px] text-muted-foreground">
            <span className="uppercase tracking-[0.2em] text-[10px]">
              © {new Date().getFullYear()} Neopics. All rights reserved.
            </span>

            <span className="hidden sm:inline text-border">|</span>

            <span>
              Designed & Developed by{" "}
              <a
                href="https://www.yusuffux.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground font-medium hover:text-accent transition-colors underline-offset-4 hover:underline"
              >
                YusuffGems
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}