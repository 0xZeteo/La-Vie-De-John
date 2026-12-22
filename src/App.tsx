import { forwardRef, useEffect, useMemo, useRef, useState } from 'react'
import HTMLFlipBook from 'react-pageflip'
import {
  ArrowLeft, ArrowRight, Bookmark, BookmarkCheck, ChevronDown, Expand, List,
  Menu, Settings, Volume2, X,
} from 'lucide-react'
import { chapters } from './content'
import './App.css'

type PageProps = React.PropsWithChildren<{ className?: string }>

const Page = forwardRef<HTMLDivElement, PageProps>(function Page({ children, className = '' }, ref) {
  return <div className={`book-page ${className}`} ref={ref}>{children}</div>
})

function navigate(path: string) {
  window.history.pushState({}, '', path)
  window.dispatchEvent(new PopStateEvent('popstate'))
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function Header({ dark = false }: { dark?: boolean }) {
  const [menu, setMenu] = useState(false)
  return (
    <header className={`site-header ${dark ? 'reader-header' : ''}`}>
      <button className="brand" onClick={() => navigate('/')}>La Vie de <em>John</em></button>
      <nav className={menu ? 'open' : ''} aria-label="Navigation principale">
        <button onClick={() => navigate('/book/1')}>Le livre</button>
        <button onClick={() => navigate('/book/1/chapters')}>Chapitres</button>
        <button onClick={() => navigate('/about')}>À propos</button>
      </nav>
      <div className="header-actions">
        <span className="language">FR <ChevronDown size={13} /></span>
        <button className="primary small" onClick={() => navigate('/book/1/read')}>Commencer à lire</button>
        <button className="menu-button" aria-label="Ouvrir le menu" onClick={() => setMenu(!menu)}>
          {menu ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer>
      <div className="footer-brand">La Vie de <em>John</em></div>
      <p>Une histoire pour apprendre le français naturellement.</p>
      <div className="footer-links">
        <button onClick={() => navigate('/book/1')}>Le livre</button>
        <button onClick={() => navigate('/book/1/chapters')}>Chapitres</button>
        <button onClick={() => navigate('/about')}>À propos</button>
      </div>
    </footer>
  )
}

function Cover({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`book-cover ${compact ? 'compact' : ''}`}>
      <div className="cover-frame">
        <div className="cover-kicker">Livre 1</div>
        <div className="cover-mark" aria-hidden="true">
          <span>L</span><i /><span>J</span>
        </div>
        <h1>La Vie<br />de John</h1>
        <p>Une nouvelle direction</p>
        <div className="cover-footer">
          <span>Nigerian · French edition</span>
          <b>LVJ</b>
        </div>
      </div>
    </div>
  )
}

function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="hero-section">
          <div className="hero-copy">
            <div className="eyebrow"><span /> Roman interactif en français</div>
            <h1>Apprenez le français<br />à travers une <i>histoire.</i></h1>
            <p className="hero-lead">Suivez John dans son quotidien à Lagos et découvrez le français naturellement, chapitre après chapitre.</p>
            <div className="hero-meta">
              <span><b>A1</b><small>Niveau</small></span>
              <span><b>20</b><small>Chapitres</small></span>
              <span><b>Gratuit</b><small>Sans compte</small></span>
            </div>
            <button className="primary" onClick={() => navigate('/book/1/read')}>Commencer à lire <ArrowRight size={17} /></button>
          </div>
          <div className="hero-art">
            <div className="sun-disc" />
            <Cover />
            <div className="open-label">LIVRE OUVERT</div>
          </div>
        </section>

        <section className="story-section">
          <div className="section-label">01 — L’histoire</div>
          <div className="story-grid">
            <h2>Une vie ordinaire.<br />Une langue extraordinaire.</h2>
            <div>
              <p>John vient d’obtenir son diplôme. À Lagos, il apprend à trouver sa place, à suivre ses rêves et à prendre des décisions qui changeront son avenir.</p>
              <p className="english">John has just graduated. In Lagos, he learns to find his place, follow his dreams and make choices that will shape his future.</p>
            </div>
          </div>
        </section>

        <section className="characters-section">
          <div className="section-heading">
            <div><span>Les personnages</span><h2>Rencontrez ceux qui<br />accompagnent John.</h2></div>
            <button className="text-button" onClick={() => navigate('/about')}>Découvrir leurs histoires <ArrowRight size={15} /></button>
          </div>
          <div className="character-grid">
            {[
              ['J', 'John', '23 ans · Lagos', 'Un jeune diplômé à la recherche d’une nouvelle direction.'],
              ['D', 'David', 'Son meilleur ami', 'Curieux, loyal et toujours prêt à provoquer une nouvelle discussion.'],
              ['S', 'Sarah', 'Une amie essentielle', 'Intelligente et confiante, elle encourage John à prendre son temps.'],
              ['G', 'Madame Grace', 'Sa mère', 'Chaleureuse et attentive aux rêves de sa famille.'],
            ].map(([initial, name, role, text]) => (
              <article className="character-card" key={name}>
                <div className="portrait"><span>{initial}</span></div>
                <h3>{name}</h3><small>{role}</small><p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="learn-section">
          <div className="section-label">02 — Apprendre</div>
          <h2>Plus qu’un livre.<br />Une expérience de langue.</h2>
          <div className="feature-grid">
            {[
              ['01', 'Lisez', 'Une histoire continue en français, conçue pour un niveau A1 vers A2.'],
              ['02', 'Comprenez', 'Cliquez sur les mots difficiles et révélez leur traduction en anglais.'],
              ['03', 'Pratiquez', 'Répondez aux questions, travaillez les dialogues et préparez votre expression orale.'],
            ].map(([number, title, text]) => (
              <article key={title}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

function BookDetails() {
  return (
    <>
      <Header />
      <main className="details-page">
        <div className="details-cover"><Cover /></div>
        <div className="details-copy">
          <div className="eyebrow">Livre 1 · Niveau A1 → A2</div>
          <h1>La Vie de John</h1>
          <h2>Une nouvelle direction</h2>
          <p>Suivez John à Lagos, dans sa famille, avec ses amis et dans sa recherche d’une première expérience professionnelle.</p>
          <div className="details-stats"><span><b>20</b> chapitres</span><span><b>~80</b> pages</span><span><b>0 €</b> toujours</span></div>
          <button className="primary" onClick={() => navigate('/book/1/read')}>Lire maintenant <ArrowRight size={17} /></button>
          <button className="text-button" onClick={() => navigate('/book/1/chapters')}>Voir tous les chapitres <ArrowRight size={15} /></button>
        </div>
      </main>
      <Footer />
    </>
  )
}

function ChaptersPage() {
  return (
    <>
      <Header />
      <main className="chapters-page">
        <div className="chapters-heading"><div className="eyebrow">La Vie de John · Livre 1</div><h1>Sommaire</h1><p>20 chapitres · Niveau A1–A2</p></div>
        <div className="chapter-list">
          {chapters.map((chapter) => (
            <button key={chapter.number} onClick={() => navigate(`/book/1/read?chapter=${chapter.number}`)}>
              <span className="chapter-no">{String(chapter.number).padStart(2, '0')}</span>
              <span className="chapter-names"><b>{chapter.title}</b><small>{chapter.englishTitle}</small></span>
              <span className="chapter-theme">{chapter.theme}</span>
              <ArrowRight size={17} />
            </button>
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}

function About() {
  return (
    <>
      <Header />
      <main className="about-page">
        <div className="about-heading"><div className="eyebrow">À propos du projet</div><h1>Une histoire pour<br /><i>donner envie de parler.</i></h1></div>
        <div className="about-copy">
          <p>La Vie de John est un roman interactif pensé pour les adultes qui apprennent le français. Le récit est l’élément central : les exercices viennent soutenir la lecture, jamais l’inverse.</p>
          <p>Le français est enseigné dans des situations contemporaines à Lagos : la famille, le travail, les amis, les sorties, les décisions et les projets d’avenir.</p>
          <aside><b>Notre engagement</b><span>Accès gratuit · Pas d’inscription · Progression naturelle</span></aside>
        </div>
      </main>
      <Footer />
    </>
  )
}

type FlipHandle = {
  pageFlip: () => {
    flipNext: () => void
    flipPrev: () => void
    flip: (page: number) => void
    getPageCount: () => number
    getCurrentPageIndex: () => number
  }
}

function Reader() {
  const params = new URLSearchParams(window.location.search)
  const requestedChapter = Number(params.get('chapter') || '1')
  const savedPage = Number(localStorage.getItem('lvj-last-page') || '1')
  const [pageIndex, setPageIndex] = useState(savedPage)
  const [translation, setTranslation] = useState(true)
  const [tocOpen, setTocOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [fontSize, setFontSize] = useState('medium')
  const [bookmarked, setBookmarked] = useState(false)
  const [activeVocabulary, setActiveVocabulary] = useState<string | null>(null)
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({})
  const flipRef = useRef<FlipHandle | null>(null)

  const pages = useMemo(() => {
    const result: React.ReactNode[] = [
      <Page key="cover" className="cover-page"><Cover /></Page>,
      <Page key="inside"><div className="inside-cover"><span>LIVRE 1</span><h1>La Vie de John</h1><p>Une nouvelle direction</p><small>Roman interactif · Français A1–A2</small></div></Page>,
    ]

    chapters.forEach((chapter) => {
      result.push(
        <Page key={`open-${chapter.number}`} className="chapter-opening">
          <div className="chapter-ornament">CHAPITRE {String(chapter.number).padStart(2, '0')}</div>
          <div className="chapter-opening-rule" />
          <h1>{chapter.title}</h1>
          <h2>{chapter.englishTitle}</h2>
          <div className="opening-letter">{chapter.title.charAt(0)}</div>
          <div className="chapter-theme-label">{chapter.theme}</div>
        </Page>,
      )
      chapter.paragraphs.forEach((_, paragraphIndex) => {
        if (paragraphIndex % 2 !== 0) return
        const pageParagraphs = chapter.paragraphs.slice(paragraphIndex, paragraphIndex + 2)
        result.push(
          <Page key={`story-${chapter.number}-${paragraphIndex}`}>
            <article className="story-page">
              <div className="running-head"><span>CHAPITRE {String(chapter.number).padStart(2, '0')}</span><span>{chapter.title}</span></div>
              {pageParagraphs.map((pageParagraph, localIndex) => {
                const originalIndex = paragraphIndex + localIndex
                return (
                  <div className="paragraph-block" key={pageParagraph}>
                    {originalIndex === 0 && <span className="drop-cap">{pageParagraph.charAt(0)}</span>}
                    <p>{originalIndex === 0 ? pageParagraph.slice(1) : pageParagraph}</p>
                    {translation && <p className="paragraph-translation">{chapter.translations[originalIndex]}</p>}
                  </div>
                )
              })}
              {paragraphIndex === 0 && (
                <div className="vocab-inline">
                  {chapter.vocabulary.map((item) => (
                    <button key={item.word} onClick={() => setActiveVocabulary(activeVocabulary === item.word ? null : item.word)}>{item.word}</button>
                  ))}
                  {activeVocabulary && (() => {
                    const item = chapter.vocabulary.find((entry) => entry.word === activeVocabulary)
                    return item ? (
                      <div className="vocab-popover">
                        <button className="popover-close" onClick={() => setActiveVocabulary(null)}><X size={13} /></button>
                        <b>{item.word}</b><strong>{item.translation}</strong><small>{item.category} · {item.pronunciation}</small><p>{item.example}</p>
                      </div>
                    ) : null
                  })()}
                </div>
              )}
            </article>
          </Page>,
        )
      })
      result.push(
        <Page key={`learn-${chapter.number}`}>
          <article className="learning-page">
            <div className="running-head"><span>APPRENDRE</span><span>CH. {String(chapter.number).padStart(2, '0')}</span></div>
            <h2>Les mots utiles</h2>
            <div className="word-list">
              {chapter.vocabulary.map((item) => (
                <div key={item.word}><b>{item.word}</b><span>{item.translation}</span><small>{item.category}</small></div>
              ))}
            </div>
            <h2>Dans le contexte</h2>
            <div className="grammar-box"><b>{chapter.grammar.rule}</b><p>{chapter.grammar.explanation}</p><i>{chapter.grammar.example}</i></div>
            <div className="practice-box"><b>À vous</b><p>{chapter.grammar.practice}</p></div>
            <h2>Comprenez-vous ?</h2>
            {chapter.questions.map((question, index) => {
              const key = `${chapter.number}-${index}`
              return (
                <div className="mini-quiz" key={key}>
                  <p>{question.question}</p>
                  {question.answers.map((answer, answerIndex) => (
                    <button
                      key={answer}
                      className={quizAnswers[key] === answerIndex ? (answerIndex === question.correct ? 'correct' : 'wrong') : ''}
                      onClick={() => setQuizAnswers((current) => ({ ...current, [key]: answerIndex }))}
                    >{answer}</button>
                  ))}
                </div>
              )
            })}
            <h2>Expression orale</h2>
            <div className="speaking-list">
              {chapter.speaking.map((prompt) => <p key={prompt}>• {prompt}</p>)}
            </div>
            <div className="writing-box"><b>Expression écrite</b><p>{chapter.writing}</p></div>
          </article>
        </Page>,
      )
    })

    result.push(<Page key="back" className="back-cover"><div className="back-mark">LVJ</div><p>La vie continue.</p></Page>)
    return result
  }, [translation, activeVocabulary, quizAnswers])

  useEffect(() => {
    localStorage.setItem('lvj-last-page', String(pageIndex))
    const saved = localStorage.getItem('lvj-bookmarks')
    setBookmarked(saved ? JSON.parse(saved).includes(pageIndex) : false)
  }, [pageIndex])

  useEffect(() => {
    if (!requestedChapter || requestedChapter < 1) return
    const target = 2 + ((requestedChapter - 1) * 4)
    setTimeout(() => flipRef.current?.pageFlip().flip(target), 300)
  }, [requestedChapter])

  const toggleBookmark = () => {
    const saved: number[] = JSON.parse(localStorage.getItem('lvj-bookmarks') || '[]')
    const next = saved.includes(pageIndex) ? saved.filter((item) => item !== pageIndex) : [...saved, pageIndex]
    localStorage.setItem('lvj-bookmarks', JSON.stringify(next))
    setBookmarked(!saved.includes(pageIndex))
  }

  const goToChapter = (number: number) => {
    setTocOpen(false)
    flipRef.current?.pageFlip().flip(2 + ((number - 1) * 4))
  }

  const flipNext = () => flipRef.current?.pageFlip().flipNext()
  const flipPrev = () => flipRef.current?.pageFlip().flipPrev()

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') flipNext()
      if (event.key === 'ArrowLeft') flipPrev()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  })

  const fullscreen = () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.()
    else document.exitFullscreen?.()
  }

  return (
    <div className={`reader-shell reader-font-${fontSize}`}>
      <header className="reader-topbar">
        <button className="reader-brand" onClick={() => navigate('/')}>La Vie de <em>John</em></button>
        <div className="reader-title">Livre 1 <span>·</span> Une nouvelle direction</div>
        <button className="reader-close" onClick={() => navigate('/book/1')}><X size={18} /> Fermer</button>
      </header>
      <main className="reader-main">
        <HTMLFlipBook
          ref={flipRef}
          width={430}
          height={620}
          size="stretch"
          minWidth={300}
          maxWidth={500}
          minHeight={430}
          maxHeight={650}
          showCover
          usePortrait={true}
          mobileScrollSupport
          drawShadow
          maxShadowOpacity={0.25}
          flippingTime={900}
          startPage={savedPage}
          startZIndex={0}
          autoSize={true}
          clickEventForward={true}
          useMouseEvents={true}
          swipeDistance={30}
          showPageCorners={true}
          disableFlipByClick={false}
          onFlip={(event) => setPageIndex(event.data)}
          className="flipbook"
          style={{}}
        >
          {pages}
        </HTMLFlipBook>
      </main>
      <div className="reader-toolbar">
        <button className={tocOpen ? 'active' : ''} onClick={() => setTocOpen(!tocOpen)}><List size={19} /><span>Sommaire</span></button>
        <button onClick={flipPrev} aria-label="Page précédente"><ArrowLeft size={18} /></button>
        <div className="page-counter"><b>{pageIndex + 1}</b><span>/ {pages.length}</span></div>
        <button onClick={flipNext} aria-label="Page suivante"><ArrowRight size={18} /></button>
        <button className={bookmarked ? 'active' : ''} onClick={toggleBookmark}>{bookmarked ? <BookmarkCheck size={19} /> : <Bookmark size={19} />}<span>Marquer</span></button>
        <button onClick={() => setTranslation(!translation)} className={translation ? 'active' : ''}><span className="translation-icon">EN</span><span>Traduction</span></button>
        <button disabled title="La narration audio sera disponible avec les enregistrements du livre"><Volume2 size={19} /><span>Audio</span></button>
        <button className={settingsOpen ? 'active' : ''} onClick={() => setSettingsOpen(!settingsOpen)}><Settings size={19} /><span>Affichage</span></button>
        <button onClick={fullscreen}><Expand size={19} /><span>Plein écran</span></button>
      </div>

      {tocOpen && (
        <aside className="toc-panel">
          <div className="panel-heading"><h2>Sommaire</h2><button onClick={() => setTocOpen(false)}><X size={18} /></button></div>
          <div className="toc-list">
            {chapters.map((chapter) => (
              <button key={chapter.number} onClick={() => goToChapter(chapter.number)}>
                <span>{String(chapter.number).padStart(2, '0')}</span><div><b>{chapter.title}</b><small>{chapter.englishTitle}</small></div>
              </button>
            ))}
          </div>
        </aside>
      )}

      {settingsOpen && (
        <aside className="settings-panel">
          <div className="panel-heading"><h2>Affichage</h2><button onClick={() => setSettingsOpen(false)}><X size={18} /></button></div>
          <label>Traduction anglaise</label>
          <button className="setting-toggle" onClick={() => setTranslation(!translation)}>{translation ? 'Visible' : 'Masquée'} <span className={translation ? 'on' : ''} /></button>
          <label>Taille du texte</label>
          <div className="font-options">
            {['small', 'medium', 'large'].map((size) => <button key={size} className={fontSize === size ? 'active' : ''} onClick={() => setFontSize(size)}>{size === 'small' ? 'A' : size === 'medium' ? 'A' : 'A'}</button>)}
          </div>
        </aside>
      )}
    </div>
  )
}

function App() {
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'La Vie de John',
      '/book/1': 'La Vie de John · Livre 1',
      '/book/1/read': 'Lire La Vie de John',
      '/book/1/chapters': 'Chapitres · La Vie de John',
      '/about': 'À propos · La Vie de John',
    }
    document.title = titles[path] || 'La Vie de John'
  }, [path])

  if (path === '/book/1/read') return <Reader />
  if (path === '/book/1/chapters') return <ChaptersPage />
  if (path === '/book/1') return <BookDetails />
  if (path === '/about') return <About />
  return <Home />
}

export default App
