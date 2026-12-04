import { telLink } from "../data";
import { useSite } from "../site";
import { PhoneIcon, WhatsAppIcon, WrenchIcon } from "./icons";

// Phone-only action bar: three real raised buttons (not tabs), so each one plainly reads as tappable.
// Booking a service is the main action, so it is the solid one.
export function MobileBottomBar() {
  const { contact: CONTACT } = useSite();
  return (
    <nav className="mobile-bar dsk:hidden" aria-label="Quick actions">
      <a href={telLink(CONTACT)} className="bar-btn">
        <PhoneIcon size={20} />
        Call
      </a>
      <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener" className="bar-btn">
        <WhatsAppIcon size={20} />
        WhatsApp
      </a>
      <a href="#service" className="bar-btn bar-btn-primary">
        <WrenchIcon size={20} />
        Book service
      </a>
    </nav>
  );
}
