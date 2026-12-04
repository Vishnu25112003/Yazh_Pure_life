import { useSite } from "../site";
import { ServiceIcon, WrenchIcon, ChevronRightIcon } from "./icons";

// Repeat a short list until one half of the loop is long enough to fill a wide row without a gap.
const MIN_HALF = 12;

function fillHalf(brands: string[]): string[] {
  const half = [...brands];
  while (half.length < MIN_HALF) half.push(...brands);
  return half;
}

export function BrandMarquee() {
  const { ownBrand: OWN_BRAND, serviceBrands } = useSite();
  // Every brand in one list — own brand first — for a single continuous row.
  const allBrands = [OWN_BRAND, ...serviceBrands.flatMap((group) => group.brands).filter((b) => b !== OWN_BRAND)];
  const half = fillHalf(allBrands);
  // Two copies of the half make the loop seamless; only the first real list is read by screen readers.
  const loop = [...half, ...half];

  return (
    <div className="brand-marquee">
      <div className="brand-marquee-head">
        <h2 className="brand-marquee-tag">
          <WrenchIcon size={24} /> Service for every brand
        </h2>
        <p className="brand-marquee-sub">
          Expert RO water purifier repair and service in Chennai for all brands — Yazh Pure Life, Aquaguard, Kent,
          Pureit and more. Filter change, AMC and genuine spares by trained technicians.
        </p>
      </div>

      <div className="brand-row">
        <div className="brand-viewport">
          <ul className="brand-track" style={{ animationDuration: `${half.length * 2.6}s` }}>
            {loop.map((brand, i) => {
              const isCopy = i >= allBrands.length;
              const isOwn = brand === OWN_BRAND;
              return (
                <li key={i} className={`brand-chip${isOwn ? " is-own" : ""}`} aria-hidden={isCopy || undefined}>
                  {brand}
                  {isOwn && <span className="brand-chip-badge">Our brand</span>}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <a className="btn btn-light" href="#service">
        <ServiceIcon size={24} />
        Book a service for any brand
        <ChevronRightIcon size={18} className="btn-arrow" />
      </a>
    </div>
  );
}
