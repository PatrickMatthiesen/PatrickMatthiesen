import { useRef, useState } from 'react'
import { Play } from 'lucide-react'
import { NewTabLink } from './NewTabLink'
import './CellBridgeVideo.css'

const video = {
  src: '/gallery/cellbridge-demo.mp4',
  poster: '/gallery/cellbridge-demo.jpg',
  duration: '0:35',
  summary: 'In this silent demo, the Harbor Market notice is open in Word and a browser. When Word saves a change from Pier 4 to Pier 7, the browser tab updates. The stall plan opens in Excel and the welcome slides open in PowerPoint.',
}

export function CellBridgeVideo() {
  const player = useRef<HTMLVideoElement>(null)
  const [view, setView] = useState<'poster' | 'player' | 'error'>('poster')

  function play() {
    const element = player.current
    if (!element) return
    setView('player')
    element.focus({ preventScroll: true })
    void element.play().catch(() => {
      // A blocked play request can still be retried with the native controls.
      if (element.error) setView('error')
    })
  }

  return (
    <div className="demo-video">
      <span id="demo-summary" hidden>{video.summary}</span>
      <video
        ref={player}
        aria-label="CellBridge demo"
        aria-describedby="demo-summary"
        tabIndex={view === 'player' ? 0 : -1}
        controls={view === 'player'}
        onError={() => setView('error')}
        src={video.src}
        poster={video.poster}
        width={1920}
        height={1080}
        preload="none"
        playsInline
        muted
      />
      {view === 'poster' && (
        <button type="button" aria-label={`Play CellBridge demo, ${video.duration}`} aria-describedby="demo-summary" onClick={play}>
          <span className="demo-play"><Play size={22} fill="currentColor" aria-hidden="true" /></span>
          <span className="demo-duration">{video.duration}</span>
        </button>
      )}
      {view === 'error' && (
        <NewTabLink
          className="demo-video-link"
          href={video.src}
          ref={link => {
            if (document.activeElement === player.current) link?.focus({ preventScroll: true })
          }}
        >
          Open the CellBridge demo (MP4)
        </NewTabLink>
      )}
    </div>
  )
}
