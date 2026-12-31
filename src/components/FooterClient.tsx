"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export default function FooterClient({ children }: { children: ReactNode }) {
  return (
    <footer className="pe-footer">
      <div className="pe-footer-inner">
        <div className="pe-footer-grid">
          <div>
            <Link
              href="/#home"
              className="pe-footer-brand"
              aria-label="PRIMETHIC home"
            >
              <Image
                src="/logo/primethic-logo-white.svg"
                alt=""
                width={30}
                height={30}
                className="h-[28px] w-auto"
              />
              <span>PRIMETHIC</span>
            </Link>
            <p>
              Alignment Intelligence systems for coherence, coordination, and
              continuity through change.
            </p>
            <p>Primethic Private Limited · India · Last updated: December 2026</p>
          </div>

          <div>
            <h3>Explore</h3>
            <Link href="/#home">Home</Link>
            <Link href="/#why-alignment">Why Alignment</Link>
            <Link href="/#framework">Framework</Link>
            <Link href="/#impact">Impact</Link>
            <Link href="/#solutions">Solutions</Link>
            <Link href="/#vision">Vision &amp; Mission</Link>
          </div>

          <div>
            <h3>Information</h3>
            <Link href="/about-us">About us</Link>
            <Link href="/terms-and-condition">Terms &amp; Conditions</Link>
            <Link href="/privacy-policy">Privacy Policy</Link>
          </div>

          <div>
            <h3>Contact us</h3>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=hello@connectec.app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Email : hello@connectec.app
            </a>
          </div>
        </div>
      </div>

      <div className="pe-footer-legal-wrap">
        <div className="pe-footer-legal">
          <div>
            © 2026 Primethic Private Limited. The original content, frameworks,
            and visual representations of Alignment Continuity presented on this
            website are the intellectual property of Primethic Private Limited.
          </div>
          {children ? <div className="pe-footer-legal-note">{children}</div> : null}
        </div>
      </div>
    </footer>
  );
}
