// Role: Finds the canvas and boots the gallery engine for the page.
import { Engine } from '@/gallery/Experience/Engine'

function startGallery() {
  const canvas = document.querySelector('.webgl')

  if (!(canvas instanceof HTMLCanvasElement)) {
    throw new Error('Missing .webgl canvas element in index.html')
  }

  const engine = new Engine(canvas)

  engine.init().catch((error) => {
    console.error('Engine initialization failed', error)
  })

  return engine
}

export { startGallery }
