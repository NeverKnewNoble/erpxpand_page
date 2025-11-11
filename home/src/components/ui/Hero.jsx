import { motion as _motion, useScroll, useTransform } from 'framer-motion'
import useMousePosition from '../../hooks/useMousePosition'
import useReducedMotion from '../../hooks/useReducedMotion'
import FloatingIcons from './FloatingIcons'
import GeometricShapes from './GeometricShapes'
import HeroContent from './HeroContent'

export default function Hero() {
  const { mousePosition, isMobile } = useMousePosition()
  const prefersReducedMotion = useReducedMotion()
  const { scrollY } = useScroll()

  // Simplified scroll effects
  const y = useTransform(scrollY, [0, 300], [0, -20])
  const opacity = useTransform(scrollY, [0, 300], [1, 0.95])

  return (
    <_motion.div
      className="relative w-full h-screen overflow-hidden bg-black"
      style={{ y, opacity }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Dark Professional Background with Abstract Shapes */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-800">
        {/* Abstract flowing shapes */}
        <_motion.div
          className="absolute inset-0"
          animate={prefersReducedMotion ? {} : {
            background: [
              'radial-gradient(circle at 20% 30%, rgba(110, 96, 254, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 30% 20%, rgba(110, 96, 254, 0.2) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(59, 130, 246, 0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 30%, rgba(110, 96, 254, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)'
            ]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}
        />

        {/* Floating geometric elements */}
        {!prefersReducedMotion && (
          <>
            {/* Large floating shapes */}
            {Array.from({ length: 3 }, (_, i) => (
              <_motion.div
                key={`shape-${i}`}
                className="absolute rounded-full bg-gradient-to-r from-[#6e60fe]/20 to-[#3b82f6]/20 backdrop-blur-sm"
                style={{
                  width: `${120 + i * 40}px`,
                  height: `${120 + i * 40}px`,
                  left: `${20 + i * 30}%`,
                  top: `${10 + i * 20}%`,
                  x: mousePosition.x * (0.05 + i * 0.02),
                  y: mousePosition.y * (0.03 + i * 0.01),
                }}
                animate={{
                  y: [0, -40, 0],
                  x: [0, 20, 0],
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.6, 0.3]
                }}
                transition={{
                  duration: 12 + i * 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 1.5
                }}
              />
            ))}

            {/* Medium floating elements */}
            {Array.from({ length: 5 }, (_, i) => (
              <_motion.div
                key={`element-${i}`}
                className="absolute rounded-lg bg-gradient-to-r from-[#6e60fe]/15 to-[#3b82f6]/15 backdrop-blur-sm"
                style={{
                  width: `${60 + i * 20}px`,
                  height: `${60 + i * 20}px`,
                  left: `${10 + i * 15}%`,
                  top: `${20 + i * 15}%`,
                  x: mousePosition.x * (0.03 + i * 0.01),
                  y: mousePosition.y * (0.02 + i * 0.005),
                }}
                animate={{
                  y: [0, -30, 0],
                  x: [0, 15, 0],
                  rotate: [0, 180, 360],
                  opacity: [0.2, 0.5, 0.2]
                }}
                transition={{
                  duration: 10 + i * 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 1
                }}
              />
            ))}
          </>
        )}
      </div>

      {/* Hero Content */}
      <HeroContent prefersReducedMotion={prefersReducedMotion} />
    </_motion.div>
  )
}
