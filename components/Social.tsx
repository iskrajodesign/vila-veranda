import { restaurant } from "@/content/restaurant";

const icons = [
  {
    name: "Facebook",
    url: restaurant.facebook,
    shape: <path fill="currentColor" d="M13.6 22v-8.2h2.8l.5-3.4h-3.3V8.3c0-1 .4-1.8 1.9-1.8H17v-3a18 18 0 0 0-2.4-.2c-2.6 0-4.3 1.6-4.3 4.4v2.7H7.4v3.4h2.9V22z" />,
  },
  {
    name: "Instagram",
    url: restaurant.instagram,
    shape: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="17" cy="7" r="1.2" fill="currentColor" />
      </>
    ),
  },
];

/** Додека нема адреса во restaurant.ts, иконата се гледа, но не води никаде. */
export const Social = () => (
  <ul className="social">
    {icons.map(({ name, url, shape }) => {
      const icon = <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden>{shape}</svg>;
      return <li key={name}>{url ? <a href={url} target="_blank" rel="noopener" aria-label={name}>{icon}</a> : <span role="img" aria-label={name}>{icon}</span>}</li>;
    })}
  </ul>
);
