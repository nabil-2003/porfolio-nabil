"use client"

import { useCallback, useEffect, useMemo, useState } from 'react'

type GalleryItem = {
  src: string
  alt: string
}

type ProjectGalleryProps = {
  title: string
  items: GalleryItem[]
}

export default function ProjectGallery({ title, items }: ProjectGalleryProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

  const hasItems = items.length > 0
  const visibleItems = useMemo(() => items.slice(0, 3), [items])
  const hiddenCount = Math.max(items.length - visibleItems.length, 0)
  const firstHiddenIndex = Math.min(visibleItems.length, items.length - 1)

  const openAt = useCallback(
    (index: number) => {
      if (!hasItems) return
      setActiveIndex(index)
      setIsOpen(true)
    },
    [hasItems],
  )

  const close = useCallback(() => {
    setIsOpen(false)
  }, [])

  const goNext = useCallback(() => {
    if (!hasItems) return
    setActiveIndex((index) => (index + 1) % items.length)
  }, [hasItems, items.length])

  const goPrev = useCallback(() => {
    if (!hasItems) return
    setActiveIndex((index) => (index - 1 + items.length) % items.length)
  }, [hasItems, items.length])

  useEffect(() => {
    if (!isOpen) return

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        close()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        goNext()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        goPrev()
      }
    }

    window.addEventListener('keydown', handleKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = previousOverflow
    }
  }, [close, goNext, goPrev, isOpen])

  if (!hasItems) {
    return null
  }

  return (
    <>
      <div className="project-gallery" aria-label={`${title} gallery`}>
        {visibleItems.map((media, index) => (
          <figure key={media.src} className="project-gallery__item">
            <button
              type="button"
              className="project-gallery__preview"
              onClick={() => openAt(index)}
              aria-label={`Open ${title} screen ${index + 1}`}
            >
              <img src={media.src} alt={media.alt} loading="lazy" />
            </button>
          </figure>
        ))}

        {hiddenCount > 0 && items[firstHiddenIndex] && (
          <figure className="project-gallery__item project-gallery__item--more">
            <button
              type="button"
              className="project-gallery__preview project-gallery__preview--more"
              onClick={() => openAt(firstHiddenIndex)}
              aria-label={`Open full ${title} gallery (${items.length} screens)`}
            >
              <img src={items[firstHiddenIndex].src} alt="" aria-hidden="true" loading="lazy" />
              <span className="project-gallery__more-label">+{hiddenCount} more</span>
            </button>
          </figure>
        )}
      </div>

      {isOpen && items[activeIndex] && (
        <div
          className="project-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} screen ${activeIndex + 1} of ${items.length}`}
        >
          <div className="project-lightbox__backdrop" onClick={close} />
          <div className="project-lightbox__shell">
            <header className="project-lightbox__toolbar">
              <p className="project-lightbox__title">
                {title} · Screen {activeIndex + 1} of {items.length}
              </p>
              <div className="project-lightbox__controls">
                <button type="button" className="project-lightbox__button" onClick={goPrev}>
                  Prev
                </button>
                <button type="button" className="project-lightbox__button" onClick={goNext}>
                  Next
                </button>
                <button type="button" className="project-lightbox__button" onClick={close}>
                  Close
                </button>
              </div>
            </header>

            <figure className="project-lightbox__figure">
              <img
                src={items[activeIndex].src}
                alt={items[activeIndex].alt}
                className="project-lightbox__image"
                loading="lazy"
              />
            </figure>
          </div>
        </div>
      )}
    </>
  )
}
