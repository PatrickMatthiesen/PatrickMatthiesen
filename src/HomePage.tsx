import { ArrowLeftRight, ArrowUpRight } from 'lucide-react'
import { CellBridgeVideo } from './components/CellBridgeVideo'
import { KabaleHand } from './components/KabaleHand'
import { NewTabLink } from './components/NewTabLink'
import { ScreenshotStack } from './components/ScreenshotStack'
import { cantaroImages, featured, github, moreProjects } from './projects'
import './HomePage.css'

function CantaroDetails() {
  return (
    <div className="cantaro-details">
      <h3>
        Episode tracking
        <img src="/gallery/crunchyroll.svg" alt="" width={20} height={20} />
        <img src="/gallery/anilist.svg" alt="" width={20} height={20} />
        <img src="/gallery/myanimelist.svg" alt="" width={20} height={20} />
        <img src="/gallery/simkl.svg" alt="" width={20} height={20} />
      </h3>
      <p>
        The browser extension tracks the episodes you watch on Crunchyroll.
        Sync your progress with AniList, MyAnimeList and SIMKL.
      </p>
      <h3>
        <span><img src="/gallery/spotify.svg" alt="" width={20} height={20} /> Spotify</span>
        <ArrowLeftRight size={18} role="img" aria-label="Two-way sync with" />
        <span><img src="/gallery/youtube-music.svg" alt="" width={20} height={20} /> YouTube Music</span>
      </h3>
      <p>
        Add, remove or reorder songs in either app. Cantaro syncs linked playlists both ways.
      </p>
    </div>
  )
}

function FeaturedProject({ project }: { project: typeof featured[number] }) {
  const { id, name, logo, href, description } = project
  const heading = (
    <div className="project-heading">
      <img src={logo} alt="" width={40} height={40} />
      <h2 id={`${id}-title`}>
        {id === 'kabale' ? name : (
          <NewTabLink href={href} aria-label={`${name} on GitHub`}>
            {name}<ArrowUpRight size={18} aria-hidden="true" />
          </NewTabLink>
        )}
      </h2>
    </div>
  )

  if (id === 'kabale') {
    return (
      <article aria-labelledby="kabale-title">
        <NewTabLink
          id={id}
          href={href}
          className="project kabale-link"
          aria-labelledby="kabale-play"
          aria-describedby="kabale-description kabale-account"
        >
          <div className="project-copy">
            {heading}
            <p id="kabale-description">{description}</p>
            <div className="game-action">
              <span id="kabale-play">Play Kabale <ArrowUpRight size={17} aria-hidden="true" /></span>
              <span id="kabale-account">No account needed</span>
            </div>
          </div>
          <KabaleHand />
        </NewTabLink>
      </article>
    )
  }

  return (
    <article id={id} className="project" aria-labelledby={`${id}-title`}>
      <div className="project-copy">
        {heading}
        <p>{description}</p>
        {id === 'cantaro' && <CantaroDetails />}
      </div>
      {id === 'cellbridge' ? <CellBridgeVideo /> : <ScreenshotStack name={name} images={cantaroImages} />}
    </article>
  )
}

export function HomePage() {
  return (
    <main>
      <span id="new-tab" hidden>Opens in a new tab</span>
      <header className="site-header">
        <h1>Patrick Matthiesen</h1>
        <NewTabLink className="github" href={github}>
          GitHub <ArrowUpRight size={14} aria-hidden="true" />
        </NewTabLink>
        <nav aria-label="Projects">
          {featured.map(({ id, name }) => (
            <a key={id} href={`#${id}`}>{name}</a>
          ))}
          <a href="#more-projects">More projects</a>
        </nav>
      </header>

      {featured.map(project => <FeaturedProject key={project.id} project={project} />)}

      <section id="more-projects" className="more-projects" aria-labelledby="more-title">
        <h2 id="more-title">More projects</h2>
        <ul role="list">
          {moreProjects.map(({ name, description }) => (
            <li key={name}>
              <NewTabLink href={`${github}/${name}`}>
                {name} <ArrowUpRight size={14} aria-hidden="true" />
              </NewTabLink>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
