import { useEffect, useState } from "react";
import { RacingGame } from "./components/RacingGame";
import { awards } from "./content/awards";
import { lifePosts } from "./content/life";
import { papers } from "./content/papers";
import { profile } from "./content/profile";
import { projects, type ContentItem } from "./content/projects";

type Language = "zh" | "en";
type Page = "about" | "projects" | "papers" | "awards" | "life" | "game";

const ArrowIcon = ({ diagonal = false }: { diagonal?: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={diagonal ? "M7 17 17 7M8 7h9v9" : "M5 12h14m-5-5 5 5-5 5"} />
  </svg>
);

const MailIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m4 7 8 6 8-6" />
  </svg>
);

function SectionHeading({ title }: { title: string }) {
  return (
    <div className="section-heading">
      <div>
        <h2>{title}</h2>
      </div>
    </div>
  );
}

function ContentSection({
  id,
  title,
  items,
  language,
  onOpen,
}: {
  id: string;
  title: string;
  items: ContentItem[];
  language: Language;
  onOpen: (item: ContentItem, category: string) => void;
}) {
  return (
    <section id={id} className="content-section">
      <SectionHeading title={title} />
      <div className="content-grid">
        {items.map((item) => (
          <button className="content-card" key={item.id} onClick={() => onOpen(item, title)}>
            <div className="card-image">
              <img src={item.image} alt="" style={{ objectPosition: item.imagePosition }} />
            </div>
            <div className="card-copy">
              <div className="card-meta">
                <span>{item.year}</span>
                <span>{item.tags[0][language]}</span>
              </div>
              <h3>{item.title[language]}</h3>
              <p>{item.summary[language]}</p>
              <span className="card-arrow">
                <ArrowIcon diagonal />
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

function LifeSection({ language }: { language: Language }) {
  return (
    <section className="life-section">
      <SectionHeading title={language === "zh" ? "生活动态" : "Life updates"} />
      <div className="life-feed">
        {lifePosts.map((post) => (
          <article className="life-post" key={post.id}>
            <div className="life-post-body">
              <p>{post.text[language]}</p>
              <div className={`life-images images-${post.images.length}`}>
                {post.images.map((image) => (
                  <img src={image} alt="" key={image} />
                ))}
              </div>
              <div className="life-meta">
                <time>{post.date[language]}</time>
                {post.location && <span>{post.location[language]}</span>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function App() {
  const [language, setLanguage] = useState<Language>("zh");
  const [activePage, setActivePage] = useState<Page>("about");
  const [detail, setDetail] = useState<{ item: ContentItem; category: string } | null>(null);
  const t =
    language === "zh"
      ? {
          nav: ["个人信息", "项目", "论文", "竞赛", "生活", "小游戏"],
          intro: "你好，我是",
          location: "来自",
          about: "关于我",
          projects: "精选项目",
          papers: "论文与研究",
          awards: "比赛与奖项",
          contact: "联系我",
          available: "欢迎交流与合作",
          close: "关闭详情",
          view: "查看相关链接",
        }
      : {
          nav: ["Profile", "Projects", "Papers", "Competition", "Life", "Game"],
          intro: "Hello I'm",
          location: "Based in",
          about: "About me",
          projects: "Selected projects",
          papers: "Papers & research",
          awards: "Awards & competitions",
          contact: "Contact me",
          available: "Open to conversations & collaborations",
          close: "Close details",
          view: "View related link",
        };

  useEffect(() => {
    if (!detail) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setDetail(null);
    document.body.classList.add("modal-open");
    window.addEventListener("keydown", close);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", close);
    };
  }, [detail]);

  const navIds = ["about", "projects", "papers", "awards", "life", "game"];
  const goToPage = (page: Page) => {
    setActivePage(page);
    setDetail(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="site">
      <header className="topbar">
        <button className="wordmark" onClick={() => goToPage("about")} aria-label="zhouheng home">
          ZH<span>.</span>
        </button>
        <nav aria-label={language === "zh" ? "主导航" : "Main navigation"}>
          {t.nav.map((item, index) => (
            <button
              className={activePage === navIds[index] ? "active" : ""}
              onClick={() => goToPage(navIds[index] as Page)}
              key={item}
            >
              {item}
            </button>
          ))}
        </nav>
        <button
          className="language-switch"
          onClick={() => setLanguage(language === "zh" ? "en" : "zh")}
        >
          <span className={language === "zh" ? "active" : ""}>中</span>
          <i />
          <span className={language === "en" ? "active" : ""}>EN</span>
        </button>
      </header>

      <main className="page-main">
        {activePage === "about" && (
          <div className="page-view" key="about">
            <section className="hero">
              <div className="sun-orbit" aria-hidden="true">
                <div className="sun-disc" />
                <span className="orbit-dot" />
              </div>
              <h1>
                {t.intro}
                <br />
                <strong>{profile.name}</strong>
              </h1>
              <div className="hero-bottom">
                <p>{profile.bio[language]}</p>
                <dl>
                  <div>
                    <dt>{t.location}</dt>
                    <dd>{profile.location[language]}</dd>
                  </div>
                  <div>
                    <dt>{language === "zh" ? "性别" : "Gender"}</dt>
                    <dd>{profile.gender[language]}</dd>
                  </div>
                </dl>
              </div>
            </section>
            <section className="contact-section compact-contact">
              <span className="contact-status">
                <i /> {t.available}
              </span>
              <h2>{t.contact}</h2>
              <a href={`mailto:${profile.email}`}>
                <MailIcon />
                {profile.email}
                <ArrowIcon diagonal />
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub
                <span>{profile.github}</span>
                <ArrowIcon diagonal />
              </a>
            </section>
          </div>
        )}

        {activePage === "projects" && (
          <div className="page-view" key="projects">
            <ContentSection
              id="projects"
              title={t.projects}
              items={projects}
              language={language}
              onOpen={(item, category) => setDetail({ item, category })}
            />
          </div>
        )}
        {activePage === "papers" && (
          <div className="page-view" key="papers">
            <ContentSection
              id="papers"
              title={t.papers}
              items={papers}
              language={language}
              onOpen={(item, category) => setDetail({ item, category })}
            />
          </div>
        )}
        {activePage === "awards" && (
          <div className="page-view" key="awards">
            <ContentSection
              id="awards"
              title={t.awards}
              items={awards}
              language={language}
              onOpen={(item, category) => setDetail({ item, category })}
            />
          </div>
        )}
        {activePage === "life" && (
          <div className="page-view" key="life">
            <LifeSection language={language} />
          </div>
        )}
        {activePage === "game" && (
          <div className="page-view" key="game">
            <section id="game" className="game-section">
              <RacingGame language={language} />
            </section>
          </div>
        )}
      </main>

      {detail && (
        <div
          className="modal-backdrop"
          onMouseDown={(event) => event.target === event.currentTarget && setDetail(null)}
        >
          <article
            className="detail-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="detail-title"
          >
            <button className="modal-close" onClick={() => setDetail(null)} aria-label={t.close}>
              <span />
              <span />
            </button>
            <div className="modal-image">
              <img
                src={detail.item.image}
                alt=""
                style={{ objectPosition: detail.item.imagePosition }}
              />
            </div>
            <div className="modal-content">
              <p className="modal-eyebrow">
                {detail.category} · {detail.item.year}
              </p>
              <h2 id="detail-title">{detail.item.title[language]}</h2>
              <p className="modal-summary">{detail.item.summary[language]}</p>
              <div className="modal-rule" />
              <p className="modal-description">{detail.item.description[language]}</p>
              <div className="tag-row">
                {detail.item.tags.map((tag) => (
                  <span key={tag.en}>{tag[language]}</span>
                ))}
              </div>
              {detail.item.link && (
                <a href={detail.item.link} target="_blank" rel="noreferrer">
                  {t.view} <ArrowIcon diagonal />
                </a>
              )}
            </div>
          </article>
        </div>
      )}
    </div>
  );
}
