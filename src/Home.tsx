import manifest from "../manifest.json";
import "./home.css";

type Page = (typeof manifest.pages)[number];

function pageHref(page: Page): string {
  return `${manifest.base}${page.folder}/${page.slug}/`;
}

export default function Home() {
  return (
    <div className="home">
      <div className="home-wrap">
        <header className="home-hero">
          <p className="home-kicker">Pustaka pribadi</p>
          <h1>Arsip Saya</h1>
          <p className="home-lead">
            Katalog fanfic GL dan novel 52shuku. Pilih rak di bawah untuk membuka daftar lengkapnya.
          </p>
        </header>

        {manifest.home.sections.map((section) => {
          const pages = manifest.pages.filter((page) => page.folder === section.folder);
          const groupKeys = [...new Set(pages.map((page) => page.group))];
          return (
            <section key={section.id} className="home-section" aria-labelledby={`sec-${section.id}`}>
              <h2 id={`sec-${section.id}`}>{section.title}</h2>
              {groupKeys.map((key) => {
                const group = manifest.groups[key as keyof typeof manifest.groups];
                const items = pages.filter((page) => page.group === key);
                return (
                  <div key={key} className="home-group">
                    <h3>{group?.title ?? key}</h3>
                    <ul className="home-list">
                      {items.map((page) => (
                        <li key={page.slug}>
                          <a href={pageHref(page)}>
                            {page.title}
                            <span aria-hidden="true">→</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </section>
          );
        })}
      </div>
    </div>
  );
}
