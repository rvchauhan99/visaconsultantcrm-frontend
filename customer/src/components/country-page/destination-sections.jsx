import { resolveFileUrl } from "@/lib/api";
import { cn } from "@/lib/utils";
import { Section } from "./primitives";

/** `fanned`: partly under its neighbour, so the name is in the middle and the text waits for the pointer. */
function PhotoCard({ title, text, badge, imageUrl, className, fanned = false }) {
  return (
    <div className={cn("group relative rounded-3xl overflow-hidden shadow-sm bg-gradient-to-br from-indigo-900 to-slate-900", className)}>
      {imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={resolveFileUrl(imageUrl)} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
      {badge ? (
        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/95 text-emerald-700 text-[11px] font-extrabold">{badge}</span>
      ) : null}
      <div className={cn("absolute bottom-4 inset-x-5", fanned && "sm:inset-x-6 sm:text-center")}>
        <h3 className={cn("text-xl font-black text-white tracking-tight drop-shadow-md", fanned && "sm:text-lg sm:leading-tight")}>{title}</h3>
        {text ? <p className={cn("text-xs text-white/85 mt-0.5", fanned && "sm:hidden sm:group-hover:block")}>{text}</p> : null}
      </div>
    </div>
  );
}

// A fan needs a middle card and enough beside it; one row holds no more than seven
const inFan = (count) => count >= 3 && count <= 7;

/** Photos held like a hand of cards; on a phone, a row to swipe. */
export function Places({ cities, title, intro, onApply, applyLabel }) {
  const middle = (cities.length - 1) / 2;
  const heading = title || "Popular places";
  if (!inFan(cities.length)) return <Cities cities={cities} title={heading} intro={intro} />;
  return (
    <Section id="cities" title={heading} intro={intro} center>
      <ul className="flex sm:justify-center gap-3 sm:gap-0 overflow-x-auto sm:overflow-visible snap-x -mx-4 px-4 sm:mx-0 sm:px-0 pb-3 sm:py-6 [scrollbar-width:none]" data-testid="country-places">
        {cities.map((c, i) => {
          const away = i - middle;
          return (
            <li
              key={`${c.name}-${i}`}
              className="snap-center shrink-0 w-[230px] sm:w-auto sm:flex-1 sm:shrink sm:max-w-[210px] sm:-mx-3 sm:[transform:var(--fan)] sm:[z-index:var(--level)] sm:hover:z-20 sm:hover:[transform:translateY(-8px)] transition-transform duration-300"
              style={{ "--fan": `translateY(${Math.abs(away) * 7}px) rotate(${away * 2.5}deg)`, "--level": 10 - Math.round(Math.abs(away)) }}
            >
              <PhotoCard title={c.name} text={c.caption} imageUrl={c.image_url} fanned className="h-[300px] sm:h-[320px] shadow-lg" />
            </li>
          );
        })}
      </ul>
      <div className="text-center">
        <button type="button" onClick={onApply} data-testid="apply-now-places" className="px-12 h-12 rounded-full bg-visa hover:bg-visa-hover active:scale-[0.98] text-white font-bold text-sm shadow-lg shadow-indigo-500/30 transition cursor-pointer">
          {applyLabel}
        </button>
      </div>
    </Section>
  );
}

export function Cities({ cities, title = "Popular places", intro }) {
  // First city gets the tall tile when there are enough to build the mosaic
  const mosaic = cities.length >= 5;
  return (
    <Section id="cities" title={title} intro={intro}>
      <div className={cn("grid grid-cols-1 gap-4", cities.length > 1 && "sm:grid-cols-2", mosaic && "lg:grid-cols-3")}>
        {cities.map((c, i) => (
          <PhotoCard
            key={`${c.name}-${i}`}
            title={c.name}
            text={c.caption}
            imageUrl={c.image_url}
            className={cn("h-[204px]", mosaic && i === 0 && "lg:row-span-2 lg:h-[424px]")}
          />
        ))}
      </div>
    </Section>
  );
}

export function BonusDestinations({ country, docName, destinations }) {
  return (
    <Section
      id="bonus-destinations"
      title={`Places you can visit with a ${country} ${docName}`}
      intro="Entry rules change. Check the latest rules for your passport before you book."
    >
      <ul className="flex gap-4 overflow-x-auto pb-3 snap-x">
        {destinations.map((d, i) => (
          <li key={`${d.country}-${i}`} className="snap-start shrink-0 w-[240px]">
            <PhotoCard title={d.country} badge={d.entry_type} imageUrl={d.image_url} className="h-[260px]" />
          </li>
        ))}
      </ul>
    </Section>
  );
}
