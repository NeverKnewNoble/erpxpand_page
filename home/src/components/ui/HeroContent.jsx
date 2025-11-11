import { motion } from 'framer-motion'
import { ArrowRight, Smile, ChevronDown } from 'lucide-react'

export default function HeroContent({ prefersReducedMotion }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.2,
        delayChildren: prefersReducedMotion ? 0 : 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: prefersReducedMotion ? 0.3 : 0.8, ease: "easeOut" }
    }
  }

  const titleVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: prefersReducedMotion ? 0.3 : 0.8, ease: "easeOut" }
    }
  }

  return (
    <motion.div
      className="relative z-20 flex items-center justify-center h-full px-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="text-center max-w-5xl mx-auto">
        {/* Main Title */}
        <motion.div variants={itemVariants}>
          <motion.h1
            className="text-8xl md:text-7xl lg:text-8xl xl:text-[200px] font-bold tracking-tight"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.span
              variants={titleVariants}
              className="text-white"
            >
              ERP
            </motion.span>
            <motion.span
              variants={titleVariants}
              className="text-gray-300"
            >
              Xpand
            </motion.span>
          </motion.h1>
        </motion.div>

        {/* Subtitle */}
        <motion.div
          variants={itemVariants}
          className="mt-8"
        >
          <motion.p
            className="text-xl md:text-2xl lg:text-3xl text-white/80 max-w-4xl mx-auto leading-relaxed font-light"
            variants={itemVariants}
          >
            Streamline your business operations with our{" "}
            <span className="font-semibold text-[#6e60fe]">
              enterprise-grade ERP solution
            </span>{" "}
            designed for modern businesses
          </motion.p>
        </motion.div>

        {/* Professional Feature Pills */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-4 mt-12"
        >
          {["Enterprise Ready", "Cloud Native", "Real-time Analytics", "Scalable Architecture"].map((tag, index) => (
            <motion.span
              key={tag}
              variants={itemVariants}
              className="px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium text-white border border-white/20 shadow-sm hover:shadow-md transition-all duration-300"
              whileHover={prefersReducedMotion ? {} : {
                scale: 1.02,
                y: -1,
                backgroundColor: "rgba(110, 96, 254, 0.2)"
              }}
              whileTap={{ scale: 0.98 }}
            >
              {tag}
            </motion.span>
          ))}
        </motion.div>

        {/* Professional CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-16"
        >
          <motion.button
            className="group relative px-10 py-4 bg-[#6e60fe] text-white rounded-lg text-lg font-semibold shadow-lg overflow-hidden will-change-transform focus:outline-none focus:ring-2 focus:ring-[#6e60fe] focus:ring-offset-2"
            style={{
              transform: 'translateZ(0)',
              backfaceVisibility: 'hidden'
            }}
            whileHover={prefersReducedMotion ? {} : {
              scale: 1.02,
              y: -2
            }}
            whileTap={{ scale: 0.98 }}
            variants={itemVariants}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#6e60fe] to-[#5a4fcf] opacity-0 group-hover:opacity-100 transition-opacity duration-200 ease-out" />
            <span className="relative z-10 flex items-center gap-2">
              Get Started
              <ArrowRight className="w-5 h-5 transition-transform duration-200 ease-out group-hover:translate-x-1" />
            </span>
            <div className="absolute inset-0 rounded-lg shadow-[0_20px_40px_rgba(110,96,254,0.3)] opacity-0 group-hover:opacity-100 transition-opacity duration-200 ease-out -z-10" />
          </motion.button>

          <motion.button
            className="group px-10 py-4 bg-transparent text-white rounded-lg text-lg font-semibold border-2 border-white/30 hover:border-[#6e60fe] hover:bg-[#6e60fe]/10 transition-all duration-200 ease-out will-change-transform focus:outline-none focus:ring-2 focus:ring-[#6e60fe] focus:ring-offset-2"
            style={{
              transform: 'translateZ(0)',
              backfaceVisibility: 'hidden'
            }}
            whileHover={prefersReducedMotion ? {} : {
              scale: 1.02,
              y: -2
            }}
            whileTap={{ scale: 0.98 }}
            variants={itemVariants}
          >
            <span className="flex items-center gap-2">
              <Smile className="w-5 h-5" />
              Live Demo
            </span>
          </motion.button>
        </motion.div>

        {/* Professional Stats */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-12 mt-20 text-center"
        >
          {[
            { number: "200+", label: "Enterprises" },
            { number: "99.9%", label: "Uptime" },
            { number: "24/7", label: "Support" },
            { number: "10+", label: "Years Experience" }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              className="flex flex-col items-center"
            >
              <div className="text-3xl font-bold text-[#6e60fe]">{stat.number}</div>
              <div className="text-sm text-white/60 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          variants={itemVariants}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="flex flex-col items-center text-white/60 animate-bounce">
            <span className="text-xs font-medium mb-2 tracking-wider uppercase">Scroll</span>
            <ChevronDown className="w-5 h-5" />
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
