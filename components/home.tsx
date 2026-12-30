import { CONTACT, DOWNLOAD, REPO, type Copy } from "../content/copy";
import { Wall, commit, crates, date, total } from "./wall";

function List({ items }: { items: [string, string][] }) {
  return (
    <dl>
      {items.map(([term, text]) => (
        <div key={term}><dt>{term}</dt><dd>{text}</dd></div>
      ))}
    </dl>
  );
}

// The comments keep Cloudflare from hiding the address behind a script of its own.
const MAIL = `<!--email_off--><a href="mailto:${CONTACT}">${CONTACT}</a><!--/email_off-->`;

export function Home({ copy }: { copy: Copy }) {
  const number = new Intl.NumberFormat(copy.lang);
  const day = new Intl.DateTimeFormat(copy.lang === "en" ? "en-GB" : "es", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
  return (
    <>
      <header className="sky">
        <nav className="band">
          <a className="brand" href={copy.lang === "en" ? "/" : "/es"}><img src="/icon.svg" alt="" width="36" height="36" />Sillar</a>
          <a className="wide" href="#pages">{copy.nav.pages}</a>
          <a className="wide" href="#state">{copy.nav.state}</a>
          <a className="wide" href="#how">{copy.nav.how}</a>
          <a className="wide" href="#build">{copy.nav.build}</a>
          <a className="lang" href={copy.other.href} hrefLang={copy.other.lang} lang={copy.other.lang}>{copy.other.label}</a>
        </nav>
        <div className="band hero">
          <h1>{copy.heading}</h1>
          <p>{copy.intro}</p>
          <p className="actions"><a className="button" href={DOWNLOAD}>{copy.download}</a><a className="button plain" href={REPO}>{copy.source}</a></p>
          <p className="small">{copy.downloadNote}</p>
        </div>
        <Wall copy={copy} />
      </header>
      <main>
        <p className="band note">{copy.wallNote(number.format(crates), number.format(total), commit, day)}</p>
        <section className="band" id="pages">
          <h2>{copy.pages.heading}</h2>
          <p>{copy.pages.text}</p>
          <div className="shots">
            {copy.pages.items.map((item, i) => (
              <figure key={item.file}>
                <img src={`/captures/${item.file}.webp`} alt={item.alt} width="1280" height="800" loading={i ? "lazy" : undefined} />
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section className="band state" id="state">
          <h2>{copy.state.heading}</h2>
          <p>{copy.state.text}</p>
          <div className="two">
            <div><h3>{copy.state.works}</h3><List items={copy.state.worksItems} /></div>
            <div><h3>{copy.state.missing}</h3><List items={copy.state.missingItems} /></div>
          </div>
        </section>
        <section className="band how" id="how">
          <h2>{copy.how.heading}</h2>
          <div className="two">
            <div>{copy.how.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
            <p className="name">{copy.how.name}</p>
          </div>
        </section>
        <section className="band" id="privacy">
          <h2>{copy.privacy.heading}</h2>
          <div className="three"><List items={copy.privacy.items} /></div>
        </section>
        <section className="band build" id="agents">
          <h2>{copy.agents.heading}</h2>
          <div className="two">
            <p>{copy.agents.text}</p>
            <pre><code>{"sillar --headless --screenshot=page.png https://example.com\nsillar --headless --dump-text https://example.com\nsillar mcp"}</code></pre>
          </div>
        </section>
        <section className="band build" id="build">
          <h2>{copy.build.heading}</h2>
          <div className="two">
            <div><p>{copy.build.text}</p><p>{copy.build.needs}</p></div>
            <pre><code>{`git clone ${REPO}\ncd Sillar\ncargo run --release -p sillar`}</code></pre>
          </div>
        </section>
      </main>
      <footer className="band">
        <p>© 2026 sillar-dev. {copy.footer.license}</p>
        <p>{copy.footer.site}</p>
        <p>{copy.footer.contact} <span dangerouslySetInnerHTML={{ __html: MAIL }} /></p>
        <p><a href={REPO}>GitHub</a> <a href={copy.other.href} hrefLang={copy.other.lang} lang={copy.other.lang}>{copy.other.label}</a></p>
      </footer>
    </>
  );
}
