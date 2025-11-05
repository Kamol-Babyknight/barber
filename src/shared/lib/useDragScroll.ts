import React from 'react'

export type DragOptions = {
  allowRightButton?: boolean
  inertia?: boolean
  friction?: number
  maxInertiaMs?: number
  getSnapStep?: () => number | undefined
  momentumBoost?: number
  dragThresholdPx?: number
  enabled?: boolean
}

export function useDragScroll(ref: React.RefObject<HTMLDivElement>, opts: DragOptions = {}) {
  const {
    allowRightButton = true,
    inertia = true,
    friction = 0.992,
    maxInertiaMs = 2400,
    getSnapStep,
    momentumBoost = 1.15,
    dragThresholdPx = 6,
    enabled = true,
  } = opts

  React.useEffect(() => {
    const el = ref.current
    if (!el || !enabled) return

    let pointerDown = false
    let dragging = false
    let startX = 0
    let startScroll = 0
    let button: number | null = null

    let vx = 0
    let raf: number | null = null
    let inertiaStart = 0

    type Sample = { v: number; w: number }
    let samples: Sample[] = []

    let lastMoveX = 0
    let lastMoveT = 0

    const stopRaf = () => { if (raf) { cancelAnimationFrame(raf); raf = null } }

    const weightedVelocity = () => {
      if (!samples.length) return vx
      let num = 0, den = 0
      for (const s of samples) { num += s.v * s.w; den += s.w }
      return (den ? num / den : vx) * momentumBoost
    }

    const snapToNearest = () => {
      const step = getSnapStep?.()
      if (!step || step <= 0) return
      const idx = Math.round(el.scrollLeft / step)
      el.scrollTo({ left: idx * step, behavior: 'smooth' })
    }

    const cleanupDragUi = () => {
      el.classList.remove('dragging')
      ;(el.style as any).userSelect = ''
      ;(el.style as any).cursor = ''
    }

    const onPointerDown = (e: PointerEvent) => {
      if (!(e.button === 0 || (allowRightButton && e.button === 2))) return
      pointerDown = true
      dragging = false
      button = e.button
      startX = e.clientX
      startScroll = el.scrollLeft
      vx = 0
      samples = []
      stopRaf()
      lastMoveX = e.clientX
      lastMoveT = performance.now()
    }

    const beginDrag = (pointerId: number) => {
      dragging = true
      try { (el as any).setPointerCapture?.(pointerId) } catch {}
      el.classList.add('dragging')
      ;(el.style as any).userSelect = 'none'
      ;(el.style as any).cursor = 'grabbing'
    }

    const onPointerMove = (e: PointerEvent) => {
      if (!pointerDown) return
      const now = performance.now()

      const dxFromStart = e.clientX - startX
      if (!dragging && Math.abs(dxFromStart) >= dragThresholdPx) beginDrag(e.pointerId)
      if (!dragging) return

      const dx = e.clientX - startX
      el.scrollLeft = startScroll - dx

      const dt = Math.max(1, now - lastMoveT)
      const v = (e.clientX - lastMoveX) / dt
      const w = 1 + Math.min(8, (now - lastMoveT) / 8)
      samples.push({ v, w })
      if (samples.length > 6) samples.shift()

      vx = v
      lastMoveX = e.clientX
      lastMoveT = now

      e.preventDefault()
    }

    const finish = () => {
      stopRaf()
      snapToNearest()
      samples = []
      lastMoveT = 0
      lastMoveX = 0
      cleanupDragUi()
    }

    const onPointerUp = () => {
      if (!pointerDown) return
      pointerDown = false

      if (!dragging) { cleanupDragUi(); return }
      dragging = false

      if (!inertia) { finish(); return }

      vx = weightedVelocity()
      inertiaStart = performance.now()
      let prev = performance.now()
      const tick = () => {
        const now = performance.now()
        const dt = Math.min(32, now - prev)
        prev = now

        el.scrollLeft -= vx * dt
        vx *= friction

        const timeOver = (now - inertiaStart) > maxInertiaMs
        const slow = Math.abs(vx) < 0.0012
        if (slow || timeOver) { finish(); return }
        raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }

    const onPointerCancel = () => { pointerDown = false; dragging = false; finish() }
    const onContextMenu = (e: MouseEvent) => { if (dragging || (pointerDown && button === 2)) e.preventDefault() }

    el.addEventListener('pointerdown', onPointerDown, { passive: false })
    el.addEventListener('pointermove', onPointerMove, { passive: false })
    el.addEventListener('pointerup', onPointerUp, { passive: false })
    el.addEventListener('pointercancel', onPointerCancel, { passive: true })
    el.addEventListener('contextmenu', onContextMenu as any)
    el.addEventListener('dragstart', (ev) => ev.preventDefault())

    return () => {
      el.removeEventListener('pointerdown', onPointerDown as any)
      el.removeEventListener('pointermove', onPointerMove as any)
      el.removeEventListener('pointerup', onPointerUp as any)
      el.removeEventListener('pointercancel', onPointerCancel as any)
      el.removeEventListener('contextmenu', onContextMenu as any)
      el.removeEventListener('dragstart', (ev) => ev.preventDefault())
      stopRaf()
    }
  }, [ref, allowRightButton, inertia, friction, maxInertiaMs, getSnapStep, momentumBoost, dragThresholdPx, enabled])
}
