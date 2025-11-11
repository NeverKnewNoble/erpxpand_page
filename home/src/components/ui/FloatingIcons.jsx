import { motion } from 'framer-motion'
import { useMemo } from 'react'
import { Code, Database, Cloud, Cpu, Globe, Shield, Zap, Layers, GitBranch } from 'lucide-react'

export default function FloatingIcons({ mousePosition, isMobile, prefersReducedMotion }) {
  const icons = useMemo(() => {
    const iconData = [
      { Icon: Code, color: 'text-blue-500', bgColor: 'bg-blue-500/10', size: 'w-8 h-8' },
      { Icon: Database, color: 'text-green-500', bgColor: 'bg-green-500/10', size: 'w-10 h-10' },
      { Icon: Cloud, color: 'text-sky-500', bgColor: 'bg-sky-500/10', size: 'w-9 h-9' },
      { Icon: Cpu, color: 'text-purple-500', bgColor: 'bg-purple-500/10', size: 'w-8 h-8' },
      { Icon: Globe, color: 'text-indigo-500', bgColor: 'bg-indigo-500/10', size: 'w-9 h-9' },
      { Icon: Shield, color: 'text-emerald-500', bgColor: 'bg-emerald-500/10', size: 'w-8 h-8' },
      { Icon: Zap, color: 'text-yellow-500', bgColor: 'bg-yellow-500/10', size: 'w-7 h-7' },
      { Icon: Layers, color: 'text-pink-500', bgColor: 'bg-pink-500/10', size: 'w-8 h-8' },
      { Icon: GitBranch, color: 'text-orange-500', bgColor: 'bg-orange-500/10', size: 'w-9 h-9' }
    ]

    const isLowEnd = typeof navigator !== 'undefined' && navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4
    const count = isMobile ? 2 : isLowEnd ? 4 : 6
    const positions = [
      { left: '10%', top: '15%' },
      { left: '30%', top: '20%' },
      { left: '60%', top: '18%' },
      { left: '80%', top: '25%' },
      { left: '20%', top: '45%' },
      { left: '50%', top: '50%' },
      { left: '75%', top: '55%' },
      { left: '15%', top: '75%' },
      { left: '40%', top: '80%' },
      { left: '70%', top: '85%' }
    ]

    return Array.from({ length: count }, (_, i) => {
      const icon = iconData[i % iconData.length]
      const position = positions[i % positions.length]
      return {
        id: i,
        ...icon,
        ...position,
        delay: i * 0.2,
        duration: 8 + i * 0.5,
        rotation: i * 30,
        scale: 0.8 + (i % 2) * 0.2
      }
    })
  }, [isMobile])

  if (prefersReducedMotion) return null

  return (
    <>
      {icons.map((iconData) => {
        const { Icon, color, bgColor, size, id, left, top, delay, duration, rotation, scale } = iconData

        return (
          <motion.div
            key={id}
            className={`absolute ${bgColor} rounded-xl backdrop-blur-sm border border-white/20 shadow-lg flex items-center justify-center will-change-transform cursor-pointer z-0`}
            style={{
              left,
              top,
              width: '50px',
              height: '50px',
              x: mousePosition.x * (0.2 + id * 0.05),
              y: mousePosition.y * (0.15 + id * 0.03),
              rotate: rotation + mousePosition.normalizedX * (10 + id),
              scale: scale + Math.abs(mousePosition.normalizedY) * 0.05
            }}
            whileInView={{
              rotate: [rotation, rotation + 180, rotation],
              scale: [scale, scale * 1.1, scale],
              y: [0, -15, 0],
              opacity: [0.6, 0.9, 0.6]
            }}
            transition={{
              duration: duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: delay
            }}
            viewport={{ once: false, amount: 0.2 }}
            whileHover={{
              scale: scale * 1.3,
              rotate: rotation + 90,
              transition: { duration: 0.3 }
            }}
          >
            <Icon className={`${size} ${color} drop-shadow-sm`} />
          </motion.div>
        )
      })}
    </>
  )
}
