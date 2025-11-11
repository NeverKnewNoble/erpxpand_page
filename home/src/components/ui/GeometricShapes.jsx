import { motion } from 'framer-motion'

export default function GeometricShapes({ mousePosition, isMobile, prefersReducedMotion }) {
  if (prefersReducedMotion) return null
  const isLowEnd = typeof navigator !== 'undefined' && navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4

  const shapes = [
    // Large shapes - Enhanced visibility
    {
      id: 'geo-1',
      className: 'absolute top-20 right-20 w-40 h-40 border-3 border-[#6e60fe]/50 rounded-lg backdrop-blur-sm shadow-lg',
      style: {
        x: mousePosition.x * 0.3,
        y: mousePosition.y * 0.3,
        rotate: mousePosition.normalizedX * 10,
        scale: 1 + Math.abs(mousePosition.normalizedY) * 0.05
      },
      animation: {
        rotate: [0, 180, 360],
        scale: [1, 1.15, 1],
        y: [0, -25, 0],
        opacity: [0.6, 0.9, 0.6]
      },
      transition: {
        duration: 10,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    {
      id: 'geo-2',
      className: 'absolute bottom-32 left-16 w-32 h-32 bg-gradient-to-br from-[#6e60fe]/40 to-[#6e60fe]/15 rounded-full backdrop-blur-sm shadow-lg',
      style: {
        x: mousePosition.x * -0.2,
        y: mousePosition.y * -0.2,
        rotate: mousePosition.normalizedY * 15,
        scale: 1 + Math.abs(mousePosition.normalizedX) * 0.08
      },
      animation: {
        scale: [1, 1.3, 1],
        opacity: [0.5, 0.8, 0.5],
        rotate: [0, 90, 180, 270, 360],
        x: [0, 15, 0]
      },
      transition: {
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    {
      id: 'geo-3',
      className: 'absolute top-1/3 left-1/4 w-28 h-28 border-3 border-[#6e60fe]/45 rounded-full backdrop-blur-sm shadow-lg',
      style: {
        x: mousePosition.x * 0.4,
        y: mousePosition.y * 0.4,
        rotate: mousePosition.normalizedX * -15,
        scale: 1 + Math.abs(mousePosition.normalizedY) * 0.1
      },
      animation: {
        scale: [1, 1.4, 1],
        opacity: [0.4, 0.7, 0.4],
        rotate: [0, -90, -180, -270, -360],
        y: [0, -20, 0]
      },
      transition: {
        duration: 12,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    // Additional medium shapes - More visible
    {
      id: 'geo-4',
      className: 'absolute top-1/4 right-1/3 w-36 h-36 border-2 border-[#6e60fe]/40 rounded-lg backdrop-blur-sm shadow-md',
      style: {
        x: mousePosition.x * -0.3,
        y: mousePosition.y * 0.2,
        rotate: mousePosition.normalizedY * 12,
        scale: 1 + Math.abs(mousePosition.normalizedX) * 0.06
      },
      animation: {
        rotate: [0, 120, 240, 360],
        scale: [1, 1.2, 1],
        y: [0, -15, 0],
        opacity: [0.4, 0.7, 0.4]
      },
      transition: {
        duration: 9,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    {
      id: 'geo-5',
      className: 'absolute bottom-1/4 right-1/5 w-30 h-30 bg-gradient-to-tr from-[#6e60fe]/35 to-transparent rounded-full backdrop-blur-sm shadow-md',
      style: {
        x: mousePosition.x * 0.25,
        y: mousePosition.y * -0.25,
        rotate: mousePosition.normalizedX * -8,
        scale: 1 + Math.abs(mousePosition.normalizedY) * 0.07
      },
      animation: {
        scale: [1, 1.3, 1],
        opacity: [0.3, 0.6, 0.3],
        rotate: [0, 180, 360],
        x: [0, 12, 0]
      },
      transition: {
        duration: 7,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    {
      id: 'geo-6',
      className: 'absolute top-2/3 left-1/5 w-34 h-34 border-2 border-[#6e60fe]/35 rounded-xl backdrop-blur-sm shadow-md',
      style: {
        x: mousePosition.x * 0.35,
        y: mousePosition.y * 0.35,
        rotate: mousePosition.normalizedX * 18,
        scale: 1 + Math.abs(mousePosition.normalizedY) * 0.08
      },
      animation: {
        rotate: [0, -120, -240, -360],
        scale: [1, 1.25, 1],
        y: [0, -22, 0],
        opacity: [0.4, 0.7, 0.4]
      },
      transition: {
        duration: 11,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    // Small floating shapes - Enhanced visibility
    {
      id: 'geo-7',
      className: 'absolute top-1/6 left-1/6 w-24 h-24 bg-gradient-to-br from-[#6e60fe]/25 to-transparent rounded-lg backdrop-blur-sm shadow-sm',
      style: {
        x: mousePosition.x * -0.15,
        y: mousePosition.y * -0.15,
        rotate: mousePosition.normalizedY * 6,
        scale: 1 + Math.abs(mousePosition.normalizedX) * 0.04
      },
      animation: {
        scale: [1, 1.15, 1],
        opacity: [0.3, 0.6, 0.3],
        rotate: [0, 90, 180, 270, 360],
        y: [0, -12, 0]
      },
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    {
      id: 'geo-8',
      className: 'absolute bottom-1/6 right-1/6 w-26 h-26 border-2 border-[#6e60fe]/30 rounded-full backdrop-blur-sm shadow-sm',
      style: {
        x: mousePosition.x * 0.2,
        y: mousePosition.y * 0.2,
        rotate: mousePosition.normalizedX * -10,
        scale: 1 + Math.abs(mousePosition.normalizedY) * 0.05
      },
      animation: {
        scale: [1, 1.2, 1],
        opacity: [0.3, 0.6, 0.3],
        rotate: [0, -180, -360],
        x: [0, -10, 0]
      },
      transition: {
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    {
      id: 'geo-9',
      className: 'absolute top-1/2 left-1/2 w-20 h-20 bg-gradient-to-tr from-[#6e60fe]/20 to-transparent rounded-lg backdrop-blur-sm shadow-sm',
      style: {
        x: mousePosition.x * 0.1,
        y: mousePosition.y * -0.1,
        rotate: mousePosition.normalizedY * 8,
        scale: 1 + Math.abs(mousePosition.normalizedX) * 0.03
      },
      animation: {
        scale: [1, 1.12, 1],
        opacity: [0.2, 0.5, 0.2],
        rotate: [0, 60, 120, 180, 240, 300, 360],
        y: [0, -8, 0]
      },
      transition: {
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    {
      id: 'geo-10',
      className: 'absolute top-3/4 right-1/4 w-28 h-28 border-2 border-[#6e60fe]/30 rounded-xl backdrop-blur-sm shadow-sm',
      style: {
        x: mousePosition.x * -0.25,
        y: mousePosition.y * 0.25,
        rotate: mousePosition.normalizedX * 14,
        scale: 1 + Math.abs(mousePosition.normalizedY) * 0.06
      },
      animation: {
        rotate: [0, 45, 90, 135, 180, 225, 270, 315, 360],
        scale: [1, 1.18, 1],
        y: [0, -15, 0],
        opacity: [0.3, 0.6, 0.3]
      },
      transition: {
        duration: 10,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    // Additional shapes for more coverage
    {
      id: 'geo-11',
      className: 'absolute top-1/5 right-1/6 w-22 h-22 bg-gradient-to-br from-[#6e60fe]/30 to-transparent rounded-full backdrop-blur-sm shadow-sm',
      style: {
        x: mousePosition.x * 0.18,
        y: mousePosition.y * -0.18,
        rotate: mousePosition.normalizedX * 7,
        scale: 1 + Math.abs(mousePosition.normalizedY) * 0.04
      },
      animation: {
        scale: [1, 1.1, 1],
        opacity: [0.25, 0.5, 0.25],
        rotate: [0, 45, 90, 135, 180, 225, 270, 315, 360],
        y: [0, -10, 0]
      },
      transition: {
        duration: 7,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    {
      id: 'geo-12',
      className: 'absolute bottom-1/5 left-1/3 w-24 h-24 border-2 border-[#6e60fe]/35 rounded-lg backdrop-blur-sm shadow-sm',
      style: {
        x: mousePosition.x * -0.22,
        y: mousePosition.y * 0.22,
        rotate: mousePosition.normalizedY * 9,
        scale: 1 + Math.abs(mousePosition.normalizedX) * 0.05
      },
      animation: {
        rotate: [0, -45, -90, -135, -180, -225, -270, -315, -360],
        scale: [1, 1.12, 1],
        y: [0, -12, 0],
        opacity: [0.3, 0.55, 0.3]
      },
      transition: {
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    {
      id: 'geo-13',
      className: 'absolute top-4/5 left-1/6 w-18 h-18 bg-gradient-to-tr from-[#6e60fe]/25 to-transparent rounded-xl backdrop-blur-sm shadow-sm',
      style: {
        x: mousePosition.x * 0.12,
        y: mousePosition.y * 0.12,
        rotate: mousePosition.normalizedX * -5,
        scale: 1 + Math.abs(mousePosition.normalizedY) * 0.03
      },
      animation: {
        scale: [1, 1.08, 1],
        opacity: [0.2, 0.45, 0.2],
        rotate: [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330, 360],
        y: [0, -6, 0]
      },
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    {
      id: 'geo-14',
      className: 'absolute top-1/8 right-1/8 w-26 h-26 border-2 border-[#6e60fe]/40 rounded-full backdrop-blur-sm shadow-sm',
      style: {
        x: mousePosition.x * -0.28,
        y: mousePosition.y * -0.28,
        rotate: mousePosition.normalizedY * 11,
        scale: 1 + Math.abs(mousePosition.normalizedX) * 0.06
      },
      animation: {
        scale: [1, 1.15, 1],
        opacity: [0.35, 0.6, 0.35],
        rotate: [0, 72, 144, 216, 288, 360],
        x: [0, 8, 0]
      },
      transition: {
        duration: 9,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    {
      id: 'geo-15',
      className: 'absolute bottom-1/8 left-1/8 w-20 h-20 bg-gradient-to-br from-[#6e60fe]/20 to-transparent rounded-lg backdrop-blur-sm shadow-sm',
      style: {
        x: mousePosition.x * 0.15,
        y: mousePosition.y * 0.15,
        rotate: mousePosition.normalizedX * 6,
        scale: 1 + Math.abs(mousePosition.normalizedY) * 0.04
      },
      animation: {
        scale: [1, 1.1, 1],
        opacity: [0.25, 0.5, 0.25],
        rotate: [0, -36, -72, -108, -144, -180, -216, -252, -288, -324, -360],
        y: [0, -8, 0]
      },
      transition: {
        duration: 7,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  ]

  return (
    <>
      {(isLowEnd ? shapes.slice(0, 8) : shapes).map((shape) => (
        <motion.div
          key={shape.id}
          className={shape.className}
          style={shape.style}
          whileInView={shape.animation}
          transition={shape.transition}
          viewport={{ once: false, amount: 0.2 }}
          whileHover={{
            scale: 1.4,
            opacity: 0.8,
            transition: { duration: 0.3 }
          }}
        />
      ))}
    </>
  )
}
