import { useState } from "react";
import { telLink } from "../data";
import { useSite } from "../site";
import type { Branch } from "../types";
import { ClockOutlineIcon, DropletIcon, MailIcon, MapPinIcon, PhoneIcon, PlusIcon } from "./icons";

function MapButton({ branch }: { branch: Branch }) {
  return (
    <a
      href={branch.mapsUrl}
      target="_blank"
      rel="noopener"
      className="btn btn-ghost-light btn-sm"
      aria-label={`Open ${branch.name} branch in Google Maps`}
    >
      <MapPinIcon size={15} /> View on map
    </a>
  );
}

function ContactButton() {
  const { contact } = useSite();
  return (
    <a href={telLink(contact)} className="btn btn-ghost-light btn-sm" aria-label="Call us about this branch">
      <PhoneIcon size={15} /> Contact
    </a>
  );
}

function BranchSection() {
  const { branches: BRANCHES } = useSite();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="grid gap-[var(--space-3)]">
      <div className="flex items-center gap-[var(--space-2)]">
        <h3 className="m-0 text-[22px] text-white">Our branches</h3>
      </div>

      {/* Desktop: card grid */}
      <div className="hidden dsk:grid grid-cols-4 gap-[var(--space-3)]">
        {BRANCHES.map((branch) => (
          <div key={branch.name} className="branch-card">
            <div className="flex items-start gap-[var(--space-2)]">
              <span className="branch-pin">
                <MapPinIcon size={18} />
              </span>
              <div className="grid gap-0.5">
                <div className="branch-name">{branch.name}</div>
                <span className="branch-tag">{branch.tag}</span>
              </div>
            </div>
            <p className="branch-address">{branch.address}</p>
            <div className="branch-actions">
              <MapButton branch={branch} />
              <ContactButton />
            </div>
          </div>
        ))}
      </div>

      {/* Mobile: FAQ-style accordion */}
      <div className="grid gap-[var(--space-2)] dsk:hidden">
        {BRANCHES.map((branch, i) => {
          const open = openIndex === i;
          const panelId = `branch-panel-${i}`;
          return (
            <div key={branch.name} className={`branch-acc${open ? " is-open" : ""}`}>
              <button
                type="button"
                className="branch-acc-head"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : i)}
              >
                <span className="branch-pin">
                  <MapPinIcon size={16} />
                </span>
                <span className="grid text-left flex-1 min-w-0">
                  <span className="branch-name">{branch.name}</span>
                  <span className="branch-tag-text">{branch.tag}</span>
                </span>
                <span className="branch-acc-toggle" aria-hidden="true">
                  <PlusIcon size={18} />
                </span>
              </button>
              <div id={panelId} className="branch-acc-panel" role="region" hidden={!open}>
                <p className="branch-address">{branch.address}</p>
                <div className="branch-actions">
                  <MapButton branch={branch} />
                  <ContactButton />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Footer() {
  const { contact: CONTACT } = useSite();
  return (
    <footer
      className="ypl-footer text-white pb-[calc(96px+env(safe-area-inset-bottom))] dsk:pb-0"
      style={{ background: "var(--color-accent-800)" }}
    >
      <div className="max-w-[640px] dsk:max-w-[1240px] mx-auto py-[var(--space-6)] px-[var(--space-4)] grid gap-[var(--space-4)]">
        <div className="footer-hero">
          <div className="footer-hero-logo">
            <img src="/assets/logo.png" alt="Yazh Pure Life logo" />
          </div>
          <div className="footer-hero-rule" aria-hidden="true">
            <span />
            <DropletIcon size={22} />
            <span />
          </div>
          <h2 className="footer-hero-title">YPL Healthy Water</h2>
          <p className="footer-hero-sub">For your home and business.</p>
        </div>

        <BranchSection />

        <div className="flex gap-[var(--space-4)] flex-wrap text-[13px]">
          <a href={telLink(CONTACT)} className="flex items-center gap-1.5">
            <PhoneIcon /> {CONTACT.phoneDisplay}
          </a>
          <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-1.5">
            <MailIcon /> {CONTACT.email}
          </a>
          <span className="flex items-center gap-1.5 opacity-80">
            <ClockOutlineIcon /> {CONTACT.hours}
          </span>
        </div>

        <div className="footer-bottom">
          <nav className="footer-links" aria-label="Footer">
            <a href="#top">Home</a>
            <a href="#commercial">Commercial</a>
            <a href="#dispenser">Dispenser</a>
            <a href="#gallery">Gallery</a>
          </nav>
          <div className="footer-copy">© 2026 Yazh Pure Life. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}
