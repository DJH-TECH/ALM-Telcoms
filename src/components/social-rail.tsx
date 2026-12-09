import { socials } from "@/content/nav";

export function SocialRail() {
  return (
    <aside className="social-rail" aria-label="Suivre ALM Telecoms">
      <p>Suivre</p>
      <span className="social-rail-line" aria-hidden="true" />
      <ul>
        {socials.map((item) => {
          const icon = <SocialIcon id={item.id} />;
          return (
            <li key={item.id}>
              {item.href ? (
                <a href={item.href} target="_blank" rel="noreferrer" aria-label={item.label}>
                  {icon}
                </a>
              ) : (
                <span role="img" aria-label={item.label} title={item.label}>
                  {icon}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

function SocialIcon({ id }: { id: (typeof socials)[number]["id"] }) {
  if (id === "facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14.2 8.2h-1.7c-.5 0-.7.3-.7.8v1.5h2.3l-.3 2.3h-2V19h-2.4v-6.2H8v-2.3h1.4V9.1c0-1.9 1.1-3.1 3.1-3.1h1.7v2.2z" />
      </svg>
    );
  }
  if (id === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6.2 9.2H8.6V18H6.2zM7.4 5.4a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8zM10.6 9.2h2.3v1.2h.1c.3-.6 1.2-1.3 2.4-1.3 2.5 0 3 1.7 3 3.8V18h-2.4v-4.2c0-1 0-2.3-1.4-2.3s-1.6 1.1-1.6 2.2V18h-2.4V9.2z" />
      </svg>
    );
  }
  if (id === "x") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5.2 5.4h3.1l3.2 4.3 3.6-4.3h2.7l-5 5.8 5.4 7.2h-3.1l-3.5-4.7-4 4.7H4.9l5.4-6.2L5.2 5.4z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="5" y="5" width="14" height="14" rx="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="16.2" cy="7.8" r="0.9" fill="currentColor" />
    </svg>
  );
}
