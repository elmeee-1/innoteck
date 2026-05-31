// Role: App entry point that loads styles, starts the gallery engine, and wires the intro animation.
import '@/styles/gallery-base.css'
import '@/styles/gallery-canvas.css'
import '@/styles/intro.css'
import { initIntro } from '@/app/intro'
import { startGallery } from '@/gallery/Experience/main'

const galleryEngine = startGallery()
initIntro({ galleryScroll: galleryEngine.scroll })
