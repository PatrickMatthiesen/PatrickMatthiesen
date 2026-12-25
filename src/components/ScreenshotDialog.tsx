import { ArrowUpRight, X } from 'lucide-react'
import { useRef, type ReactNode, type RefObject } from 'react'
import { NewTabLink } from './NewTabLink'
import { useHorizontalSwipe, type Step } from './useHorizontalSwipe'

export type Screenshot = { src: string; title: string; alt: string }

type ScreenshotDialogProps = {
  dialogRef: RefObject<HTMLDialogElement | null>
  name: string
  image: Screenshot
  spokenCount: string
  navigation: ReactNode
  onClose: () => void
  onSwipe?: (step: Step) => void
}

export function ScreenshotDialog({ dialogRef, name, image, spokenCount, navigation, onClose, onSwipe }: ScreenshotDialogProps) {
  const backdropPressed = useRef(false)
  const { swipeHandlers } = useHorizontalSwipe({
    onFinish(step) {
      if (step !== null) onSwipe?.(step)
    },
  })

  return (
    <dialog
      ref={dialogRef}
      className="screenshot-stack-dialog"
      aria-label={`${name} screenshots`}
      onClose={onClose}
      onPointerDown={(event) => {
        backdropPressed.current = event.target === event.currentTarget
      }}
      onClick={(event) => {
        if (backdropPressed.current && event.target === event.currentTarget) event.currentTarget.close()
        backdropPressed.current = false
      }}
    >
      <div className="screenshot-stack-dialog-content">
        <header className="screenshot-stack-dialog-header">
          <h2 className="screenshot-stack-dialog-title" aria-live="polite" aria-atomic="true">
            {image.title}
            <span className="sr-only">{spokenCount}</span>
          </h2>
          <button
            type="button"
            className="screenshot-stack-control screenshot-stack-action"
            onClick={() => dialogRef.current?.close()}
          >
            <X size={15} aria-hidden="true" /> Close
          </button>
        </header>
        <img
          className="screenshot-stack-dialog-image"
          src={image.src}
          alt={image.alt}
          width={1360}
          height={800}
          loading="lazy"
          decoding="async"
          draggable={false}
          {...(onSwipe ? swipeHandlers : undefined)}
        />
        <footer className="screenshot-stack-dialog-footer">
          {navigation}
          <NewTabLink className="screenshot-stack-control screenshot-stack-action" href={image.src}>
            Original file <ArrowUpRight size={15} aria-hidden="true" />
          </NewTabLink>
        </footer>
      </div>
    </dialog>
  )
}
