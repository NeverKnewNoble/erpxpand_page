import { motion as _motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import LogoLoop from './logo_loop.jsx'
import nobleAndNobleLogo from '../../assets/noble_and_noble.jpg'
import besstWestern from '../../assets/best-western.webp'
import Senchi from '../../assets/royal senchi.png'
import Pelican from '../../assets/the-pelican.png'
import Zaine from '../../assets/Zaina_Lodge.png'
import rgl from '../../assets/RGL.png'
import reis from '../../assets/reis.png'
import mari from '../../assets/mari.png'

const imageLogos = [
  { src: nobleAndNobleLogo, alt: "Noble & Noble", href: "https://thenobleandnoble.com" },
  { src: Senchi, alt: "The Royal Senchi", href: "" },
  { src: Pelican, alt: "", href: "" },
  { src: besstWestern, alt: "", href: "" },
  { src: Zaine, alt: "", href: "" },
  { src: rgl, alt: "", href: "" },
  { src: reis, alt: "", href: "" },
  { src: mari, alt: "", href: "" },
];

export default function CustomerDisplay() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="relative py-24 px-6 bg-gradient-to-br from-white via-white to-white">

      <div className="relative z-10 mx-auto">
        <_motion.div
          ref={ref}
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* Badge */}
          <_motion.div
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#6e60fe]/10 rounded-full text-[#6e60fe] text-sm font-medium mb-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="w-2 h-2 bg-[#6e60fe] rounded-full animate-pulse" />
            Trusted by Industry Leaders
            <div className="w-2 h-2 bg-[#6e60fe] rounded-full animate-pulse" />
          </_motion.div>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-8 leading-tight">
            Join Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6e60fe] to-[#3b82f6]">
              Elite Group
            </span>{" "}
            of Customers
          </h2>

          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Over 500+ companies worldwide trust ERPXpand to streamline their operations and drive growth.
          </p>
        </_motion.div>

        <_motion.div
          className="relative w-full bg-gradient-to-br from-white via-white to-white backdrop-blur-sm rounded-2xl p-10"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
        >
          {/* Gradient overlays for fade effect */}
          <div className="absolute left-0 top-0 bottom-0 w-40 bg-gradient-to-r from-white/80 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-40 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          <LogoLoop
            logos={imageLogos}
            speed={100}
            direction="left"
            logoHeight={180}
            logoWidth={270}
            gap={120}
            pauseOnHover
            scaleOnHover
            fadeOut
            fadeOutColor="#ffffff"
            ariaLabel="Customer logos"
          />
        </_motion.div>

      </div>
    </section>
  )
}
