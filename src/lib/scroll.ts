/** Shared, allocation-free scroll + pointer state read by the WebGL scene every frame. */
export const motionState = {
  scrollY: 0,
  scrollProgress: 0,
  velocity: 0,
  pointerX: 0, // -1..1
  pointerY: 0, // -1..1
}

if (typeof window !== 'undefined') {
  window.addEventListener(
    'pointermove',
    (e) => {
      motionState.pointerX = (e.clientX / window.innerWidth) * 2 - 1
      motionState.pointerY = -((e.clientY / window.innerHeight) * 2 - 1)
    },
    { passive: true },
  )
}

export const updateScroll = (y: number, velocity = 0) => {
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
  motionState.scrollY = y
  motionState.scrollProgress = y / max
  motionState.velocity = velocity
}
