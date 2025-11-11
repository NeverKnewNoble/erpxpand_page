import { motion as _motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  Briefcase,
  Calculator,
  PieChart,
  Building2,
  DollarSign,
  Heart,
  Activity,
  ShoppingCart,
  GraduationCap,
  ArrowRight
} from 'lucide-react'

export default function Applications() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const applications = [
    {
      id: 1,
      title: "Human Resource",
      description: "Leave and Attendance Tracking, Expense Claims, Salary and Payroll, Recruitment, Performance and more.",
      icon: Briefcase,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-200"
    },
    {
      id: 2,
      title: "Accounting",
      description: "Manage accounts, transactions and taxes easily with ERPXpand.",
      icon: Calculator,
      color: "text-green-500",
      bgColor: "bg-green-500/10",
      borderColor: "border-green-200"
    },
    {
      id: 3,
      title: "CRM",
      description: "Tracking presales process from Lead capturing, tracking open Opportunities, to emails and calls.",
      icon: PieChart,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
      borderColor: "border-purple-200"
    },
    {
      id: 4,
      title: "Manufacturing",
      description: "Elevate production efficiency through streamlined work order management, precise material usage, capacity planning, and insightful analytics.",
      icon: Building2,
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
      borderColor: "border-orange-200"
    },
    {
      id: 5,
      title: "Payroll",
      description: "Simplify payroll with automated salary calculations, tax compliance, employee self-service, attendance tracking, and workforce management.",
      icon: DollarSign,
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
      borderColor: "border-emerald-200"
    },
    {
      id: 6,
      title: "NGO",
      description: "Empower non-profit organizations with donor management, grant tracking, fundraising support, and regulatory compliance.",
      icon: Heart,
      color: "text-pink-500",
      bgColor: "bg-pink-500/10",
      borderColor: "border-pink-200"
    },
    {
      id: 7,
      title: "Healthcare",
      description: "Revolutionize patient care with advanced record management, appointment scheduling, billing, inventory control, and healthcare excellence.",
      icon: Activity,
      color: "text-red-500",
      bgColor: "bg-red-500/10",
      borderColor: "border-red-200"
    },
    {
      id: 8,
      title: "POS",
      description: "Modernize retail operations with simplified transactions, real-time inventory management, versatile payment options, sales insights, and improved shopping experiences.",
      icon: ShoppingCart,
      color: "text-indigo-500",
      bgColor: "bg-indigo-500/10",
      borderColor: "border-indigo-200"
    },
    {
      id: 9,
      title: "Education",
      description: "Transform educational institutions with simplified course management, automated attendance, gradebook tools, and self-service options.",
      icon: GraduationCap,
      color: "text-amber-500",
      bgColor: "bg-amber-500/10",
      borderColor: "border-amber-200"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      scale: 0.9
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  const titleVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  }

  const subtitleVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: 0.2,
        ease: "easeOut"
      }
    }
  }

  return (
    <section className="relative py-20 px-6 bg-black">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-800">
        {/* Abstract flowing shapes */}
        <_motion.div
          className="absolute inset-0"
          animate={{
            background: [
              'radial-gradient(circle at 20% 30%, rgba(110, 96, 254, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(59, 130, 246, 0.08) 0%, transparent 50%)',
              'radial-gradient(circle at 30% 20%, rgba(110, 96, 254, 0.15) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(59, 130, 246, 0.12) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 30%, rgba(110, 96, 254, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(59, 130, 246, 0.08) 0%, transparent 50%)'
            ]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Subtle Grid Pattern */}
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
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header Section */}
        <_motion.div
          className="text-center mb-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <_motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
            variants={titleVariants}
          >
            Applications
          </_motion.h2>

          <_motion.p
            className="text-xl md:text-2xl text-white/80 max-w-4xl mx-auto leading-relaxed"
            variants={subtitleVariants}
          >
            A World-Class ERP Tailored to Your Unique Global Challenges.
          </_motion.p>
        </_motion.div>

        {/* Applications Grid */}
        <_motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {applications.map((app, index) => {
            const Icon = app.icon

            return (
              <_motion.div
                key={app.id}
                variants={cardVariants}
                className="group relative will-change-transform"
                initial={{ opacity: 0, y: 32, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.35, margin: "-10% 0px -10% 0px" }}
                transition={{ type: "spring", stiffness: 180, damping: 18, delay: index * 0.15 }}
              >
                <_motion.div
                    className={`
                      relative p-8 bg-white/10 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 transition-all duration-300 ease-out
                      hover:shadow-2xl cursor-pointer overflow-hidden h-full flex flex-col
                      hover:scale-105 hover:bg-white/20
                    `}
                    whileHover={{
                      y: -8,
                      transition: { duration: 0.3, ease: "easeOut" }
                    }}
                    style={{
                      transform: 'translateZ(0)', // Force hardware acceleration
                      backfaceVisibility: 'hidden'
                    }}
                  >
                  {/* Icon */}
                  <_motion.div
                    className={`relative z-10 w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className={`w-8 h-8 text-white`} />
                  </_motion.div>

                  {/* Content */}
                  <div className="relative z-10 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold text-white mb-4 group-hover:text-white/90 transition-colors duration-300">
                      {app.title}
                    </h3>

                    <p className="text-white/80 leading-relaxed mb-6 group-hover:text-white/90 transition-colors duration-300 flex-grow">
                      {app.description}
                    </p>

                    {/* Learn More Link */}
                    <div className="flex items-center text-sm font-medium text-white/60 group-hover:text-white/80 transition-colors duration-300 mt-auto">
                      <span>Learn more</span>
                      <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-200" />
                    </div>
                  </div>

                  {/* Decorative Elements */}
                  <div className="absolute top-4 right-4 w-2 h-2 bg-white/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 right-4 w-1 h-1 bg-white/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </_motion.div>
              </_motion.div>
            )
          })}
        </_motion.div>
      </div>
    </section>
  )
}
