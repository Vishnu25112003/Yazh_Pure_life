import { ChevronRightIcon } from "./icons";
import { useSite } from "../site";
import { ProductCarousel } from "./ProductCarousel";

export function DispenserSection() {
  const { dispensers, catalogs } = useSite();
  return (
    <ProductCarousel sectionId="dispenser" title="Water dispensers & coolers in Chennai" products={dispensers}>
      <div className="px-[var(--space-6)] pb-[var(--space-6)] grid gap-[var(--space-3)]">
        <p className="m-0 opacity-85">
          Looking for a water dispenser in Chennai? Yazh Pure Life offers quality water dispensers and coolers for
          homes, offices, schools, hostels and factories — with expert installation and on-time service by our own
          technicians.
        </p>
        <div className="flex gap-[var(--space-3)] items-center flex-wrap">
          {catalogs?.dispenser?.published && (
            <a className="btn btn-primary" href="/catalog/dispenser">
              {catalogs.dispenser.label}
            </a>
          )}
          <p className="consult-cta">
            Not sure which one?
            <a href="#consultation" className="btn btn-secondary">
              Get a free consultation <ChevronRightIcon size={16} className="btn-arrow" />
            </a>
          </p>
        </div>
      </div>
    </ProductCarousel>
  );
}
