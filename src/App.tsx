import { useState } from 'react'
import type { CSSProperties, FormEvent, ReactNode } from 'react'
import futurePhoto from './assets/download (1).jpg'
import firstPhoto from './assets/WhatsApp Image 2026-06-17 at 12.24.48 AM (2).jpeg'
import secondPhoto from './assets/WhatsApp Image 2026-06-17 at 12.32.34 AM.jpeg'
import './App.css'

type View = 'dedicatorias' | 'canciones' | 'fotos'

const acceptedNames = ['Emilia', 'emilia', 'emi', 'Emi', ]
const entranceSpotifyUrl = 'https://open.spotify.com/track/5TTGoX70AFrTvuEtqHK37S?si=2136baab5de645df'

const dedicatorias = [
  {
    title: 'Cuando sonries',
    text: 'Se me ordena el mundo en un segundo. Contigo hasta los dias simples tienen algo especial.',
  },
  {
    title: 'Mi lugar favorito',
    text: 'No es una ciudad ni una casa: es cualquier lugar donde estes tu, riendote cerquita mio.',
  },
  {
    title: 'Promesa pequeña',
    text: 'Quiero seguir guardando momentos contigo, de esos que despues vuelven como canciones.',
  },
]

const canciones = [
  {
    title: 'Nuestra cancion',
    artist: 'Artista favorito',
    embedUrl: 'https://open.spotify.com/embed/track/5XeFesFbtLpXzIVDNQP22n?utm_source=generator',
  },
  {
    title: 'Esta cancion me recuerda a nuestro amor',
    artist: 'Una voz bonita',
    embedUrl: 'https://open.spotify.com/embed/track/1G9wM0DIuyxn0m0QeENIkl?utm_source=generator',
  },
  {
    title: 'Mi cancion para ti',
    artist: 'La playlist de nosotros',
    embedUrl: 'https://open.spotify.com/embed/track/2262bWmqomIaJXwCRHr13j?utm_source=generator',
  },
]

const fotos = [
  {
    title: 'Nosotros',
    caption: 'Una foto para guardar lo bonito de nosotros.',
    src: firstPhoto,
  },
  {
    title: 'Antes de ser nosotros',
    caption: 'Ese momento que empezo a sentirse como destino.',
    src: secondPhoto,
  },
  {
    title: 'Los dos en un futuro',
    caption: 'Lo que sueño contigo, poquito a poquito.',
    src: futurePhoto,
  },
]

const getSpotifyEmbedUrl = (url: string) => {
  const cleanUrl = url.split('?')[0]
  const spotifyPath = cleanUrl.replace('https://open.spotify.com/', '')

  return `https://open.spotify.com/embed/${spotifyPath}?utm_source=generator&theme=0`
}

function ActivityPanel({
  active,
  children,
}: {
  active: boolean
  children: ReactNode
}) {
  // Reemplaza este wrapper por AnimateActivity cuando tengas motion-plus:
  // <AnimateActivity mode={active ? 'visible' : 'hidden'} layoutMode="pop">...</AnimateActivity>
  return (
    <section className={`activity-panel ${active ? 'visible' : 'hidden'}`}>
      {children}
    </section>
  )
}

function App() {
  const [view, setView] = useState<View>('dedicatorias')
  const [isOpen, setIsOpen] = useState(false)
  const [hasAccess, setHasAccess] = useState(false)
  const [nameInput, setNameInput] = useState('')
  const [nameError, setNameError] = useState('')
  const [heartParticles, setHeartParticles] = useState<number[]>([])
  const [proposalAnswer, setProposalAnswer] = useState<'yes' | null>(null)
  const [noCount, setNoCount] = useState(0)
  const [showProposal, setShowProposal] = useState(false)
  const musicStarted = hasAccess

  const normalizeName = (value: string) =>
    value
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')

  const handleNameSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const normalizedInput = normalizeName(nameInput)
    const canEnter = acceptedNames.some((name) => normalizeName(name) === normalizedInput)

    if (canEnter) {
      setHasAccess(true)
      setNameError('')
      return
    }

    setNameError('Ese no parece ser el nombre secreto. Intenta otra vez.')
  }

  const handleNameChange = (value: string) => {
    setNameInput(value)
    setNameError('')
    setHeartParticles((particles) => [...particles.slice(-18), Date.now()])
  }

  const goToProposal = () => {
    setShowProposal(true)
    window.setTimeout(() => {
      document.getElementById('proposal')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 80)
  }

  return (
    <main className="love-page">
      <div className="floating-hearts" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, index) => (
          <span key={index} style={{ '--i': index } as CSSProperties & Record<'--i', number>}>
            {'\u2665'}
          </span>
        ))}
      </div>

      {!hasAccess && (
        <section className="access-gate" aria-label="Entrada secreta">
          <div className="big-heart-field" aria-hidden="true">
            {Array.from({ length: 8 }).map((_, index) => (
              <span key={index}>{'\u2665'}</span>
            ))}
          </div>
          <div className="gate-card">
            <p className="eyebrow">Antes de entrar</p>
            <h1>Escribe tu nombre para intentar entrar en mi corazon</h1>
            <p className="intro">
              Esta sorpresa solo se abre para la persona correcta.
            </p>

            <form className="name-form" onSubmit={handleNameSubmit}>
              <label htmlFor="secret-name">Nombre secreto</label>
              <input
                id="secret-name"
                value={nameInput}
                onChange={(event) => handleNameChange(event.target.value)}
                placeholder="Ej: Niña bonita"
                autoComplete="off"
              />
              <div className="input-particles" aria-hidden="true">
                {heartParticles.map((particle, index) => (
                  <span
                    key={`${particle}-${index}`}
                    style={
                      {
                        '--particle-index': index,
                      } as CSSProperties & Record<'--particle-index', number>
                    }
                  >
                    {'\u2665'}
                  </span>
                ))}
              </div>
              {nameError && <p className="form-error">{nameError}</p>}
              <button type="submit">Entrar</button>
            </form>
          </div>
        </section>
      )}

      {hasAccess && (
        <>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Un rinconcito para ti</p>
          <h1>Para mi Niña bonita</h1>
          <p className="intro">
            Una pagina con un corazon flotante, cartas, canciones y fotos para
            guardar todo lo lindo que quiero decirte.
          </p>

          <div className="toolbar" aria-label="Secciones de la pagina">
            <button
              className={view === 'dedicatorias' ? 'active' : ''}
              type="button"
              onClick={() => setView('dedicatorias')}
            >
              Dedicatorias
            </button>
            <button
              className={view === 'canciones' ? 'active' : ''}
              type="button"
              onClick={() => setView('canciones')}
            >
              Canciones
            </button>
            <button
              className={view === 'fotos' ? 'active' : ''}
              type="button"
              onClick={() => setView('fotos')}
            >
              Fotos
            </button>
          </div>
        </div>

        <button
          className={`heart-stage ${isOpen ? 'open' : ''}`}
          type="button"
          aria-label="Abrir o cerrar el corazon"
          onClick={() => setIsOpen((current) => !current)}
        >
          <span className="ring ring-one"></span>
          <span className="ring ring-two"></span>
          <span className="heart-3d">
            <span className="heart-face">{'\u2665'}</span>
            <span className="heart-shine"></span>
          </span>
          <span className="tiny-note">{isOpen ? 'Cerrar' : 'Tocame primero'}</span>
        </button>

        <button
          className="proposal-heart-shortcut"
          type="button"
          aria-label="Ir directo a la propuesta"
          onClick={goToProposal}
        >
          <span>{'\u2665'}</span>
          <small>Propuesta</small>
        </button>
      </section>

      {musicStarted && (
        <div className="entrance-player">
          <span>Cancion de entrada</span>
          <iframe
            title="Cancion de entrada"
            src={getSpotifyEmbedUrl(entranceSpotifyUrl)}
            width="100%"
            height="80"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          ></iframe>
        </div>
      )}

      <div className="content-shell">
        <ActivityPanel active={isOpen && view === 'dedicatorias'}>
          <div className="section-heading">
            <span>01</span>
            <h2>Dedicatorias</h2>
          </div>
          <div className="card-grid">
            {dedicatorias.map((item) => (
              <article className="message-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </ActivityPanel>

        <ActivityPanel active={isOpen && view === 'canciones'}>
          <div className="section-heading">
            <span>02</span>
            <h2>Canciones</h2>
          </div>
          <div className="song-list">
            {canciones.map((song, index) => (
              <article className="song-card" key={song.title}>
                <div className="song-meta">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <strong>{song.title}</strong>
                    <p>{song.artist}</p>
                  </div>
                </div>
                <iframe
                  title={`${song.title} - ${song.artist}`}
                  src={song.embedUrl}
                  width="100%"
                  height="152"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                ></iframe>
              </article>
            ))}
          </div>
        </ActivityPanel>

        <ActivityPanel active={isOpen && view === 'fotos'}>
          <div className="section-heading">
            <span>03</span>
            <h2>Fotos</h2>
          </div>
          <div className="photo-grid">
            {fotos.map((photo) => (
              <article className="photo-card" key={photo.title}>
                <img className="photo-image" src={photo.src} alt={photo.title} />
                <h3>{photo.title}</h3>
                <p>{photo.caption}</p>
              </article>
            ))}
          </div>
        </ActivityPanel>

        {!isOpen && (
          <div className="closed-note">
            <strong>El corazon esta guardando la sorpresa.</strong>
            <span>Toca el corazon para abrir las dedicatorias, canciones y fotos.</span>
          </div>
        )}
      </div>

      {showProposal && (
      <section className="proposal-section" id="proposal" aria-label="Propuesta final">
        <div className="proposal-photo-wrap">
          <img className="proposal-photo" src={futurePhoto} alt="Los dos en un futuro" />
        </div>

        <div className="proposal-card">
          <p className="eyebrow">La ultima pregunta</p>
          <h2>¿Te quieres casar conmigo?</h2>
          <p>
            Despues de todo lo que somos, de nuestras canciones, fotos y promesas,
            esta es la parte donde te pregunto si quieres seguir conmigo para siempre.
          </p>

          <div className="proposal-actions">
            <button type="button" className="yes-button" onClick={() => setProposalAnswer('yes')}>
              Si
            </button>
            <button
              type="button"
              className="no-button"
              style={
                {
                  '--no-x': `${Math.min(noCount * 18, 90)}px`,
                  '--no-y': `${noCount % 2 === 0 ? -10 : 12}px`,
                } as CSSProperties & Record<'--no-x' | '--no-y', string>
              }
              onMouseEnter={() => setNoCount((count) => count + 1)}
              onClick={() => setNoCount((count) => count + 1)}
            >
              No
            </button>
          </div>

          {proposalAnswer === 'yes' && (
            <div className="proposal-answer">
              <span>{'\u2665'}</span>
              <strong>Sabia que dirias que si.</strong>
              <p>Ahora esta pagina tiene final feliz.</p>
            </div>
          )}
        </div>
      </section>
      )}
        </>
      )}
    </main>
  )
}

export default App
