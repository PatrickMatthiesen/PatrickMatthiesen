import { ArrowLeft, ArrowRight, Maximize2 } from 'lucide-react'
import { useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { ScreenshotDialog, type Screenshot } from './ScreenshotDialog'
import { useHorizontalSwipe, type Step } from './useHorizontalSwipe'
import './ScreenshotStack.css'

type ScreenshotStackProps = {
  name: string
  images: readonly Screenshot[]
}

type Drag = { step: Step; offset: number }
type Motion = { kind: 'turn'; from: number; step: Step; offset: number } | { kind: 'return'; drag: Drag }
type Selection = { index: number; motion: Motion | null; drag: Drag | null; pending: number }

const initialSelection: Selection = { index: 0, motion: null, drag: null, pending: 0 }
const reducedMotion = '(prefers-reduced-motion: reduce)'

function wrap(index: number, total: number) {
  return ((index % total) + total) % total
}

function advance(selection: Selection, step: Step, total: number): Selection {
  return {
    ...selection,
    index: wrap(selection.index + step, total),
    motion: { kind: 'turn', from: wrap(selection.index, total), step, offset: selection.drag?.offset ?? 0 },
    drag: null,
  }
}

function settle(selection: Selection, total: number): Selection {
  return { ...initialSelection, index: wrap(selection.index + selection.pending, total) }
}

function returnDrag(selection: Selection): Selection {
  if (!selection.drag) return selection
  return { ...selection, motion: { kind: 'return', drag: selection.drag }, drag: null }
}

export function ScreenshotStack({ name, images }: ScreenshotStackProps) {
  const [selection, setSelection] = useState(initialSelection)
  const descriptionId = useId()
  const printsRef = useRef<HTMLDivElement>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const expandRef = useRef<HTMLButtonElement>(null)

  const total = images.length
  const canCycle = total > 1
  const { motion } = selection

  useLayoutEffect(() => {
    if (!motion) return

    // Cancellation also completes the motion, including a change to reduced motion.
    const animations = printsRef.current?.getAnimations({ subtree: true }).filter(
      (animation) => animation instanceof CSSAnimation
        && animation.animationName.startsWith('screenshot-stack-'),
    ) ?? []
    // Consecutive turns can reuse the same CSS animation on a keyed card.
    for (const animation of animations) {
      animation.currentTime = 0
      animation.play()
    }

    let active = true
    void Promise.allSettled(animations.map((animation) => animation.finished)).then(() => {
      if (!active) return
      setSelection((previous) => {
        if (previous.motion !== motion) return previous
        if (total < 2) return initialSelection
        // Animate at most one more turn. A burst of commands skips to its destination.
        const step = previous.pending
        if ((step === 1 || step === -1) && animations.length > 0 && !window.matchMedia(reducedMotion).matches) {
          return advance({ ...previous, pending: 0 }, step, total)
        }
        return settle(previous, total)
      })
    })
    return () => { active = false }
  }, [total, motion])

  function cycle(step: Step) {
    if (!canCycle) return

    const instant = dialogRef.current?.open || window.matchMedia(reducedMotion).matches
    setSelection((previous) => {
      if (instant) {
        const resting = settle(previous, total)
        return { ...resting, index: wrap(resting.index + step, total) }
      }
      if (previous.motion) return { ...previous, pending: previous.pending + step }
      if (previous.drag && previous.drag.step !== step) {
        return returnDrag({ ...previous, pending: step })
      }
      return advance(previous, step, total)
    })
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!canCycle || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      if (event.repeat && motion) return
      cycle(event.key === 'ArrowLeft' ? -1 : 1)
    }
  }

  function cardStep(target: EventTarget): Step {
    return total === 3 && target instanceof HTMLImageElement && target.dataset.depth === '2' ? -1 : 1
  }

  const { swipeHandlers, shouldIgnoreClick } = useHorizontalSwipe({
    leftStep: cardStep,
    onFinish(step) {
      if (step === null) setSelection(returnDrag)
      else cycle(step)
    },
    onPull: motion ? undefined : (step, offset) => {
      setSelection((previous) => {
        if (previous.motion || (previous.drag?.offset ?? 0) === offset) return previous
        return { ...previous, drag: offset ? { step, offset } : null }
      })
    },
  })

  if (total === 0) return null

  const index = wrap(selection.index, total)
  const current = images[index]
  const count = `${index + 1} / ${total}`
  const spokenCount = `, ${index + 1} of ${total}`
  const turn = motion?.kind === 'turn' ? motion : null
  const drag = motion?.kind === 'return' ? motion.drag : selection.drag
  const movingStep = turn?.step ?? drag?.step
  const startingIndex = turn?.from ?? index
  const movingIndex = movingStep === -1 ? wrap(startingIndex - 1, total) : startingIndex

  const navigation = canCycle && (
    <div className="screenshot-stack-navigation" role="group" aria-label={`Navigate ${name} screenshots`}>
      <button type="button" className="screenshot-stack-control" aria-label="Previous screenshot" onClick={() => cycle(-1)}>
        <ArrowLeft size={16} aria-hidden="true" />
      </button>
      <span className="screenshot-stack-count" aria-hidden="true">{count}</span>
      <button type="button" className="screenshot-stack-control" aria-label="Next screenshot" onClick={() => cycle(1)}>
        <ArrowRight size={16} aria-hidden="true" />
      </button>
    </div>
  )

  return (
    <div className="screenshot-stack" onKeyDown={handleKeyDown}>
      <figure className="screenshot-stack-figure">
        <div
          ref={printsRef}
          className="screenshot-stack-prints"
          data-pair={total === 2 || undefined}
          data-direction={movingStep === -1 ? 'previous' : undefined}
          style={{ '--print-count': total, '--print-drag': `${turn?.offset ?? drag?.offset ?? 0}px` } as CSSProperties}
          onClick={(event) => {
            if (!shouldIgnoreClick(event) && event.target !== event.currentTarget) cycle(cardStep(event.target))
          }}
          {...(canCycle ? swipeHandlers : undefined)}
        >
          {images.map((image, imageIndex) => {
            const depth = wrap(imageIndex - index, total)
            const pose = Math.min(3, depth)
            const from = turn ? Math.min(3, wrap(imageIndex - turn.from, total)) : pose
            const moving = movingStep !== undefined && imageIndex === movingIndex

            return (
              <img
                key={image.src}
                className="screenshot-stack-print"
                data-depth={pose}
                data-from={from !== pose && !moving ? from : undefined}
                data-motion={moving ? motion?.kind ?? 'drag' : undefined}
                src={image.src}
                alt={canCycle ? '' : image.alt}
                width={1360}
                height={800}
                loading={depth === 0 ? 'eager' : 'lazy'}
                aria-hidden={canCycle || undefined}
                style={{ '--print-layer': total - depth } as CSSProperties}
                draggable={false}
              />
            )
          })}
          {canCycle && (
            <button
              type="button"
              className="screenshot-stack-front"
              aria-label={`Next screenshot for ${name}`}
              aria-describedby={descriptionId}
            />
          )}
        </div>
        <figcaption className="screenshot-stack-caption">
          <span className="screenshot-stack-title" role="status">
            {current.title}
            <span className="sr-only">{spokenCount}</span>
          </span>
          <span id={descriptionId} hidden>{current.alt}</span>
          <div className="screenshot-stack-caption-actions">
            {canCycle ? navigation : <span className="screenshot-stack-count" aria-hidden="true">{count}</span>}
            <button
              ref={expandRef}
              type="button"
              className="screenshot-stack-control screenshot-stack-action"
              aria-label={`Expand ${name} screenshot`}
              aria-haspopup="dialog"
              onClick={() => {
                setSelection((previous) => settle(previous, total))
                dialogRef.current?.showModal()
              }}
            >
              <Maximize2 size={14} aria-hidden="true" /> Expand
            </button>
          </div>
        </figcaption>
      </figure>

      <ScreenshotDialog
        dialogRef={dialogRef}
        name={name}
        image={current}
        spokenCount={spokenCount}
        navigation={navigation}
        onClose={() => expandRef.current?.focus()}
        onSwipe={canCycle ? cycle : undefined}
      />
    </div>
  )
}
