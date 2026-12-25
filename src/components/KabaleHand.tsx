import type { CSSProperties } from 'react'
import './KabaleHand.css'

// Kabale's woodcut court sheets contain the jack, queen and king, in that order.
const hand = [
  { rank: 'J', suit: '♦', art: '/gallery/kabale-diamonds-court.webp' },
  { rank: 'Q', suit: '♠', art: '/gallery/kabale-spades-court.webp' },
  { rank: 'K', suit: '♥', art: '/gallery/kabale-hearts-court.webp' },
  { rank: 'A', suit: '♠', art: '/gallery/kabale-spades-numbers.webp' },
]

export function KabaleHand() {
  return (
    <span className="kabale-hand" aria-hidden="true">
      {hand.map(({ rank, suit, art }, index) => {
        const corner = <>{rank}<span>{suit}{'\uFE0E'}</span></>
        return (
          <span
            className="kabale-card"
            key={`${rank}${suit}`}
            data-rank={rank}
            style={{ '--slot': index - (hand.length - 1) / 2 } as CSSProperties}
          >
            <span className="kabale-face" style={{ backgroundImage: `url("${art}")` }}>
              <span className="kabale-index">{corner}</span>
              <span className="kabale-index">{corner}</span>
            </span>
          </span>
        )
      })}
    </span>
  )
}
