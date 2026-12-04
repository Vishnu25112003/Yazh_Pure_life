import { ChevronRightIcon } from "./icons";
import { useSite } from "../site";
import { ProductCarousel } from "./ProductCarousel";

export function DomesticSection() {
  const { domesticProducts, catalogs } = useSite();
  return (
    <ProductCarousel sectionId="domestic" title="Domestic RO water purifiers in Chennai" products={domesticProducts}>
      <div className="px-[var(--space-6)] pb-[var(--space-6)] grid gap-[var(--space-3)]">
        <span className="tag tag-accent justify-self-start">Most popular</span>
        <p className="m-0 opacity-85">
          Looking for the best RO water purifier for your home in Chennai? Choose from RO, RO + UV, RO + UF and
          alkaline water purifiers for safe, healthy drinking water — with expert installation, genuine spares and
          on-time service by our own technicians in Kolathur, Avadi and across Chennai.
        </p>
        <div className="flex gap-[var(--space-3)] items-center flex-wrap">
          {catalogs?.domestic?.published && (
            <a className="btn btn-primary" href="/catalog/domestic">
              {catalogs.domestic.label}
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
