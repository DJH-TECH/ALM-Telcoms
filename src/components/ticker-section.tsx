const credentials = [
  "Membre WBBA",
  "+10 ans d’expertise",
  "8 partenaires officiels",
  "6 pays couverts",
  "1 000 références",
  "Zone B · Dakar",
] as const;

const services = [
  "Conseil et expertise",
  "Formation et audit",
  "SAV et maintenance",
  "Fibre optique",
  "Réseaux FTTx",
  "Transmission optique",
  "Audit et test",
  "Fourniture d’équipements",
] as const;

function Ribbon({
  items,
  tone,
}: {
  items: readonly string[];
  tone: "dark" | "accent";
}) {
  const sequence = Array.from({ length: 2 }, () => items).flat();

  return (
    <div className={`ticker-ribbon is-${tone}`} aria-hidden="true">
      <div className="ticker-track">
        {[0, 1].map((copy) => (
          <p key={copy}>
            {sequence.map((item, index) => (
              <span className="ticker-item" key={`${copy}-${index}`}>
                {item}
                <i aria-hidden="true" />
              </span>
            ))}
          </p>
        ))}
      </div>
    </div>
  );
}

export function TickerSection() {
  return (
    <section className="ticker-section" aria-label="Savoir-faire et repères ALM Telecoms">
      <Ribbon items={credentials} tone="dark" />
      <Ribbon items={services} tone="accent" />
    </section>
  );
}
