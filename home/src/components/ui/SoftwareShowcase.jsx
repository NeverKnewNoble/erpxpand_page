import { motion as _motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState, useMemo, useEffect } from 'react'
import { Safari } from "@/components/magicui/safari"
import chartOfAccountsImage from '../../assets/showcase/chartofaccounts.png'
import acc from '../../assets/showcase/acc.png'
import hr from '../../assets/showcase/hr.png'
import manu from '../../assets/showcase/manu.png'
import edu from '../../assets/showcase/edu.png'
import healthcare from '../../assets/showcase/health.png'

import {
  BarChart3,
  ArrowRight,
  Zap,
  Briefcase,
  GraduationCap,
  Building2,
  Activity,
  TrendingUp
} from 'lucide-react'

export default function SoftwareShowcase() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [selectedFeature, setSelectedFeature] = useState("Workspace")
  const [currentScreenshotIndex, setCurrentScreenshotIndex] = useState(0)

  // Lightweight data-URI SVG placeholders for demo images (unique colors/text per feature)
  const svgDataUri = (label, color) =>
    `data:image/svg+xml;utf8,${encodeURIComponent(
      `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800'>
        <defs>
          <linearGradient id='g' x1='0' x2='1'>
            <stop offset='0%' stop-color='${color}' stop-opacity='0.12' />
            <stop offset='100%' stop-color='${color}' stop-opacity='0.28' />
          </linearGradient>
        </defs>
        <rect width='1200' height='800' fill='white'/>
        <rect x='0' y='0' width='1200' height='800' fill='url(#g)'/>
        <g font-family='system-ui, -apple-system, Segoe UI, Roboto' text-anchor='middle'>
          <text x='600' y='400' font-size='72' fill='${color}' font-weight='700'>${label}</text>
        </g>
      </svg>`
    )}`

  // Multiple screenshots for each module (cycling through these every 15 seconds)
  const featureScreenshots = useMemo(() => ({
    "Workspace": [
      acc || svgDataUri("Workspace Dashboard", "#6e60fe"),
      svgDataUri("Workspace Analytics", "#6e60fe"),
      svgDataUri("Workspace Settings", "#6e60fe"),
      svgDataUri("Workspace Reports", "#6e60fe")
    ],
    "Chart Of Accounts": [
      chartOfAccountsImage,
      svgDataUri("Account Details", "#0ea5e9"),
      svgDataUri("Transactions", "#0ea5e9"),
      svgDataUri("Financial Reports", "#0ea5e9")
    ],
    "Education": [
      edu || svgDataUri("Student Dashboard", "#10b981"),
      svgDataUri("Course Management", "#10b981"),
      svgDataUri("Grades & Attendance", "#10b981"),
      svgDataUri("Academic Reports", "#10b981")
    ],
    "Manufacturing": [
      manu || svgDataUri("Production Dashboard", "#f59e0b"),
      svgDataUri("Work Orders", "#f59e0b"),
      svgDataUri("Inventory Management", "#f59e0b"),
      svgDataUri("Quality Control", "#f59e0b")
    ],
    "Healthcare": [
      healthcare || svgDataUri("Patient Dashboard", "#ef4444"),
      svgDataUri("Appointment Scheduling", "#ef4444"),
      svgDataUri("Medical Records", "#ef4444"),
      svgDataUri("Billing & Insurance", "#ef4444")
    ],
    "HR Dashboard": [
      hr || svgDataUri("HR Overview", "#8b5cf6"),
      svgDataUri("Employee Management", "#8b5cf6"),
      svgDataUri("Payroll Processing", "#8b5cf6"),
      svgDataUri("Performance Reviews", "#8b5cf6")
    ]
  }), [])

  // Auto-cycling effect for screenshots (every 15 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentScreenshotIndex((prevIndex) => {
        const screenshots = featureScreenshots[selectedFeature] || []
        return (prevIndex + 1) % screenshots.length
      })
    }, 15000) // 15 seconds

    return () => clearInterval(interval)
  }, [selectedFeature, featureScreenshots])

  // Reset screenshot index when feature changes
  const handleFeatureSelect = (featureTitle) => {
    setSelectedFeature(featureTitle)
    setCurrentScreenshotIndex(0)
  }

  const features = [
    {
      icon: Briefcase,
      title: "Workspace",
      description: "Streamlined workspace for enhanced productivity and collaboration"
    },
    {
      icon: BarChart3,
      title: "Chart Of Accounts",
      description: "Comprehensive financial management with detailed account structures"
    },
    {
      icon: GraduationCap,
      title: "Education",
      description: "Complete educational management system for institutions"
    },
    {
      icon: Building2,
      title: "Manufacturing",
      description: "Advanced production planning and manufacturing operations"
    },
    {
      icon: Activity,
      title: "Healthcare",
      description: "Comprehensive healthcare management and patient care systems"
    },
    {
      icon: TrendingUp,
      title: "HR Dashboard",
      description: "Real-time HR management features and analytics analytics"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  }


  return (
    <section className="relative py-20 px-6 bg-white min-h-screen">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-100">
        {/* Subtle Grid Pattern */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(rgba(110, 96, 254, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(110, 96, 254, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }}
        />

      </div>

      <div className="relative mx-auto">
        <_motion.div
          ref={ref}
          className="text-center mb-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <_motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#6e60fe]/10 rounded-full text-[#6e60fe] text-sm font-medium mb-8"
          >
            <Zap className="w-4 h-4" />
            Live Demo Available
            <ArrowRight className="w-3 h-3" />
          </_motion.div>

          <_motion.h2
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6"
            variants={itemVariants}
          >
            Dive Into The{" "}
            <span className="text-[#6e60fe]">New World</span>{" "}
            Of ERP
          </_motion.h2>

          <_motion.p
            className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-12"
            variants={itemVariants}
          >
            Experience the power of modern ERP software with our interactive demo.
            See how our platform can transform your business operations.
          </_motion.p>


        </_motion.div>





        {/* Centered Layout */}
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-center gap-8">
            {/* Vertical Scroll Wheel - Left Side */}
            <_motion.div
              ref={ref}
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="flex justify-center"
            >
              <div className="rounded-2xl p-2">
                <div className="relative flex h-[480px] w-[400px] flex-col overflow-hidden p-3">
                  <div className="max-h-full overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 pr-4 space-y-3">
                    {features.map((feature) => {
                      const Icon = feature.icon
                      return (
                        <_motion.div
                          key={feature.title}
                          variants={itemVariants}
                          className={`group relative mx-auto min-h-fit w-full max-w-[360px] cursor-pointer overflow-hidden rounded-3xl p-4 transition-all duration-200 ease-in-out hover:scale-[103%] transform-gpu focus:outline-none focus-visible:outline-none
                          ${selectedFeature === feature.title
                            ? 'bg-[#6e60fe]/10 [box-shadow:0_0_0_1px_rgba(110,96,254,.1),0_4px_10px_rgba(110,96,254,.15),0_20px_40px_rgba(110,96,254,.1)] scale-[1.02]'
                            : 'bg-white [box-shadow:0_0_0_1px_rgba(0,0,0,.03),0_4px_10px_rgba(0,0,0,.06),0_20px_40px_rgba(0,0,0,.06)] hover:shadow-xl'}
                          `}
                          role="button"
                          tabIndex={0}
                          aria-selected={selectedFeature === feature.title}
                          onClick={() => handleFeatureSelect(feature.title)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') handleFeatureSelect(feature.title)
                          }}
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          {/* Accent gradient bar for selected item */}
                          {selectedFeature === feature.title && (
                            <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-[#6e60fe] to-[#6e60fe]/30" />
                          )}

                          <div className="flex flex-row items-center gap-3">
                            <div
                              className={`flex size-12 items-center justify-center rounded-2xl transition-colors duration-300
                              ${selectedFeature === feature.title
                                ? 'bg-[#6e60fe] ring-1 ring-[#6e60fe]/50'
                                : 'bg-[#6e60fe]/10 group-hover:bg-[#6e60fe]/20'}`}
                            >
                              <Icon className="w-6 h-6 text-[#6e60fe]" />
                            </div>

                            <div className="flex flex-col overflow-hidden">
                              <figcaption className="flex flex-row items-center whitespace-pre text-lg font-semibold">
                                <span className="text-sm sm:text-base text-gray-900">{feature.title}</span>
                              </figcaption>
                              <p className="text-sm font-normal text-gray-600 leading-relaxed">
                                {feature.description}
                              </p>
                            </div>
                          </div>
                        </_motion.div>
                      )
                    })}
                  </div>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-white"></div>
                </div>
              </div>
            </_motion.div>

            {/* Safari Browser Component - Right Side */}
            <_motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex justify-center"
            >
              <div className="relative w-[500px] h-[400px]">
                <AnimatePresence mode="wait">
                  <_motion.div
                    key={`${selectedFeature}-${currentScreenshotIndex}`}
                    initial={{ opacity: 0, y: 8, scale: 0.995 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.995 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="w-full h-full"
                  >
                    <Safari
                      url="erpxpand.com"
                      imageSrc={featureScreenshots[selectedFeature]?.[currentScreenshotIndex] || chartOfAccountsImage}
                    />
                  </_motion.div>
                </AnimatePresence>

                {/* Screenshot indicator dots */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {featureScreenshots[selectedFeature]?.map((_, index) => (
                    <button
                      key={index}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        index === currentScreenshotIndex
                          ? 'bg-[#6e60fe] scale-125'
                          : 'bg-white/40 hover:bg-white/60'
                      }`}
                      onClick={() => setCurrentScreenshotIndex(index)}
                      aria-label={`Go to screenshot ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </_motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
