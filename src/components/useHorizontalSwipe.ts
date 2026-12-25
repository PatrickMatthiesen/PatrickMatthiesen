import { useRef, type MouseEvent, type PointerEvent } from 'react'

export type Step = -1 | 1

type SwipeOptions = {
  onFinish: (step: Step | null) => void
  onPull?: (step: Step, offset: number) => void
  leftStep?: (target: EventTarget) => Step
}

type Gesture = {
  id: number
  x: number
  y: number
  moved: boolean
  canPull: boolean
  pulling: boolean
  leftStep: Step
}

const clickSlop = 12
const pullThreshold = 6
const swipeThreshold = 36
const horizontalRatio = 1.5

export function useHorizontalSwipe({ onFinish, onPull, leftStep }: SwipeOptions) {
  const gesture = useRef<Gesture | null>(null)
  const suppressClick = useRef(false)

  function onPointerDown(event: PointerEvent<HTMLElement>) {
    if (!event.isPrimary || event.button !== 0) return

    suppressClick.current = false
    gesture.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      moved: false,
      canPull: Boolean(onPull) && !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      pulling: false,
      leftStep: leftStep?.(event.target) ?? 1,
    }
    // Keep native button clicks on the element that received the press.
    if (event.target instanceof Element) event.target.setPointerCapture(event.pointerId)
  }

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    const start = gesture.current
    if (start?.id !== event.pointerId) return

    const horizontal = event.clientX - start.x
    const vertical = Math.abs(event.clientY - start.y)
    if (Math.max(Math.abs(horizontal), vertical) >= clickSlop) start.moved = true
    if (!start.canPull) return

    if (!start.pulling) {
      if (horizontal >= -pullThreshold || horizontal >= -vertical * horizontalRatio) return
      start.pulling = true
      start.moved = true
    }

    onPull?.(start.leftStep, Math.min(0, horizontal + pullThreshold))
  }

  function onPointerUp(event: PointerEvent<HTMLElement>) {
    const start = gesture.current
    if (start?.id !== event.pointerId) return
    gesture.current = null

    const horizontal = event.clientX - start.x
    const vertical = Math.abs(event.clientY - start.y)
    suppressClick.current = start.moved || Math.max(Math.abs(horizontal), vertical) >= clickSlop

    if (Math.abs(horizontal) >= swipeThreshold && Math.abs(horizontal) > vertical * horizontalRatio) {
      onFinish(horizontal < 0 ? start.leftStep : -1)
    } else {
      onFinish(null)
    }
  }

  function cancelPointer(event: PointerEvent<HTMLElement>) {
    const start = gesture.current
    if (start?.id !== event.pointerId) return

    suppressClick.current = start.moved
    gesture.current = null
    onFinish(null)
  }

  function shouldIgnoreClick(event: MouseEvent<HTMLElement>) {
    const ignore = suppressClick.current && event.detail !== 0
    suppressClick.current = false
    return ignore
  }

  return {
    swipeHandlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel: cancelPointer,
      onLostPointerCapture: cancelPointer,
    },
    shouldIgnoreClick,
  }
}
