'use client'

import { useRef, useEffect, useCallback } from 'react'
import { useMousePosition } from '@/hooks/useMousePosition'

interface Node {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  opacity: number
  pulsePhase: number
}

interface Connection {
  a: number
  b: number
  opacity: number
}

export default function NeuralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const nodesRef = useRef<Node[]>([])
  const connectionsRef = useRef<Connection[]>([])
  const animRef = useRef<number | undefined>(undefined)
  const timeRef = useRef(0)
  const mouse = useMousePosition()
  const mouseRef = useRef({ x: -1000, y: -1000 })

  useEffect(() => {
    mouseRef.current = { x: mouse.x, y: mouse.y }
  }, [mouse.x, mouse.y])

  const initNodes = useCallback((width: number, height: number) => {
    const count = Math.floor((width * height) / 14000)
    const nodes: Node[] = []
    for (let i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.3,
        pulsePhase: Math.random() * Math.PI * 2,
      })
    }
    nodesRef.current = nodes
  }, [])

  const buildConnections = useCallback(() => {
    const nodes = nodesRef.current
    const maxDist = 160
    const conns: Connection[] = []
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x
        const dy = nodes[i].y - nodes[j].y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < maxDist) {
          conns.push({ a: i, b: j, opacity: 1 - dist / maxDist })
        }
      }
    }
    connectionsRef.current = conns
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = canvas.offsetWidth
    let height = canvas.offsetHeight
    canvas.width = width
    canvas.height = height

    initNodes(width, height)

    const animate = () => {
      if (!canvas || !ctx) return
      timeRef.current += 0.008

      ctx.clearRect(0, 0, width, height)

      const nodes = nodesRef.current
      const mx = mouseRef.current.x
      const my = mouseRef.current.y

      nodes.forEach((node, i) => {
        node.x += node.vx
        node.y += node.vy

        if (node.x < 0 || node.x > width) node.vx *= -1
        if (node.y < 0 || node.y > height) node.vy *= -1

        node.x = Math.max(0, Math.min(width, node.x))
        node.y = Math.max(0, Math.min(height, node.y))

        const dx = mx - node.x
        const dy = my - node.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 200) {
          const force = (1 - dist / 200) * 0.015
          node.vx -= dx * force * 0.001
          node.vy -= dy * force * 0.001
        }

        const pulse = Math.sin(timeRef.current + node.pulsePhase) * 0.5 + 0.5
        const alpha = node.opacity * (0.6 + pulse * 0.4)
        const r = node.radius * (0.8 + pulse * 0.3)

        ctx.beginPath()
        ctx.arc(node.x, node.y, r, 0, Math.PI * 2)

        const distToMouse = Math.sqrt(dx * dx + dy * dy)
        const mouseInfluence = Math.max(0, 1 - distToMouse / 250)

        const grad = ctx.createRadialGradient(
          node.x, node.y, 0,
          node.x, node.y, r * 3
        )
        const baseColor = mouseInfluence > 0.3
          ? `rgba(242, 221, 176, ${alpha + mouseInfluence * 0.4})`
          : `rgba(201, 168, 118, ${alpha})`
        grad.addColorStop(0, baseColor)
        grad.addColorStop(1, 'transparent')

        ctx.fillStyle = grad
        ctx.fill()
      })

      buildConnections()
      const conns = connectionsRef.current

      conns.forEach(({ a, b, opacity }) => {
        const na = nodes[a]
        const nb = nodes[b]

        const dax = mx - na.x
        const day = my - na.y
        const dbx = mx - nb.x
        const dby = my - nb.y
        const da = Math.sqrt(dax * dax + day * day)
        const db = Math.sqrt(dbx * dbx + dby * dby)
        const mouseBoost = Math.max(0, 1 - Math.min(da, db) / 220) * 0.4

        const pulse = Math.sin(timeRef.current * 1.5 + (na.pulsePhase + nb.pulsePhase) / 2)
        const alpha = opacity * (0.08 + pulse * 0.04 + mouseBoost)

        ctx.beginPath()
        ctx.moveTo(na.x, na.y)
        ctx.lineTo(nb.x, nb.y)
        ctx.strokeStyle = `rgba(201, 168, 118, ${alpha})`
        ctx.lineWidth = 0.5
        ctx.stroke()
      })

      animRef.current = requestAnimationFrame(animate)
    }

    animRef.current = requestAnimationFrame(animate)

    const onResize = () => {
      width = canvas.offsetWidth
      height = canvas.offsetHeight
      canvas.width = width
      canvas.height = height
      initNodes(width, height)
    }

    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      if (animRef.current) cancelAnimationFrame(animRef.current)
    }
  }, [initNodes, buildConnections])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 0.7 }}
      aria-hidden="true"
    />
  )
}
