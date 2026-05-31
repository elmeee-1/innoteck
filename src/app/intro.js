// Role: Controls the first-screen scroll reveal and lets users scroll back from the gallery to the home image.
const INTRO_COMPLETE_PROGRESS = 0.995
const WHEEL_STEP = 0.0018
const TOUCH_STEP_MULTIPLIER = 2.4
const GALLERY_START_TOLERANCE = 3

const clamp = (value, min = 0, max = 1) => Math.min(Math.max(value, min), max)

function getIntroElements() {
  return {
    intro: document.querySelector('.intro'),
    image: document.querySelector('.intro__image'),
    shade: document.querySelector('.intro__shade'),
    copy: document.querySelector('.intro__copy'),
    startBar: document.querySelector('.intro__scrollbar--start span'),
    endBar: document.querySelector('.intro__scrollbar--end span'),
  }
}

function hasIntroElements(elements) {
  return Object.values(elements).every(Boolean)
}

function renderIntro(elements, progress) {
  const eased = 1 - Math.pow(1 - progress, 3)
  const circle = 16 + eased * 124
  const imageScale = 1 + eased * 2.75
  const imageOpacity = clamp(1 - eased * 1.08)
  const copyOpacity = clamp(1 - eased * 1.8)

  elements.intro.style.setProperty('--intro-circle', `${circle}vmax`)
  elements.image.style.transform = `scale(${imageScale})`
  elements.image.style.opacity = imageOpacity
  elements.shade.style.opacity = clamp(0.42 - eased * 0.42)
  elements.copy.style.opacity = copyOpacity
  elements.copy.style.transform = `translate3d(0, ${eased * -28}px, 0)`
  elements.startBar.style.transform = `scaleY(${clamp(progress)})`
  elements.endBar.style.transform = `scaleY(${clamp(progress)})`
  elements.intro.classList.toggle('intro--complete', progress >= INTRO_COMPLETE_PROGRESS)
}

function isGalleryAtStart(galleryScroll) {
  if (!galleryScroll) return true

  return (
    galleryScroll.scrollTarget <= GALLERY_START_TOLERANCE &&
    galleryScroll.scrollCurrent <= GALLERY_START_TOLERANCE
  )
}

function bindIntroScroll(elements, options = {}) {
  const { galleryScroll = null } = options
  let progress = 0
  let touchY = 0

  function shouldLetGalleryHandle(delta) {
    if (progress < 1) return false
    if (delta >= 0) return true

    return !isGalleryAtStart(galleryScroll)
  }

  function updateProgress(delta) {
    progress = clamp(progress + delta * WHEEL_STEP)
    renderIntro(elements, progress)
  }

  function onWheel(event) {
    if (shouldLetGalleryHandle(event.deltaY)) return

    updateProgress(event.deltaY)
    event.preventDefault()
    event.stopImmediatePropagation()
  }

  function onTouchStart(event) {
    touchY = event.touches[0]?.clientY ?? 0
  }

  function onTouchMove(event) {
    const currentY = event.touches[0]?.clientY ?? touchY
    const delta = touchY - currentY
    touchY = currentY

    if (shouldLetGalleryHandle(delta)) return

    updateProgress(delta * TOUCH_STEP_MULTIPLIER)
    event.preventDefault()
    event.stopImmediatePropagation()
  }

  window.addEventListener('wheel', onWheel, { capture: true, passive: false })
  window.addEventListener('touchstart', onTouchStart, { capture: true, passive: true })
  window.addEventListener('touchmove', onTouchMove, { capture: true, passive: false })
  renderIntro(elements, progress)
}

function initIntro(options = {}) {
  const elements = getIntroElements()
  if (!hasIntroElements(elements)) return

  bindIntroScroll(elements, options)
}

export { initIntro }
