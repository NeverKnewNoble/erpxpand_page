import { motion as _motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { AnimatedList } from '../magicui/animated-list'
import { cn } from '@/lib/utils'

export default function FAQ() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [openItems, setOpenItems] = useState(new Set())

  const faqData = [
    {
      id: 1,
      question: "How secure is my data?",
      answer: "We always use the Amazon Cloud Services which is the most secure and most reliable cloud service provider."
    },
    {
      id: 2,
      question: "Do you provide Implementation and setup?",
      answer: "Yes we provide implementation and setup in the initial stages of purchase."
    },
    {
      id: 3,
      question: "How long have you been in the tech space?",
      answer: "For more than 8 years we have been giving solutions to multiple cherished customers."
    },
    {
      id: 4,
      question: "What kind of support do you offer?",
      answer: "We provide 24/7 technical support, comprehensive documentation, and dedicated account managers for enterprise clients."
    },
    {
      id: 5,
      question: "Can I customize the ERP system?",
      answer: "Absolutely! Our ERP system is highly customizable to fit your specific business processes and requirements."
    },
    {
      id: 6,
      question: "What is the implementation timeline?",
      answer: "Implementation typically takes 2-6 weeks depending on your business size and complexity of requirements."
    }
  ]

  let notifications = [
    // Common concerns
    {
      name: 'Is my company data secure?',
      description: 'Security & compliance question',
      time: 'just now',
      icon: '🔒',
      color: '#6E60FE'
    },
    {
      name: 'Will it integrate with our tools?',
      description: 'APIs, accounting, CRM, POS',
      time: '1m ago',
      icon: '🔌',
      color: '#1E86FF'
    },
    {
      name: 'How hard is onboarding?',
      description: 'Migration, training, support',
      time: '2m ago',
      icon: '🧭',
      color: '#00C9A7'
    },
    {
      name: 'Will it scale as we grow?',
      description: 'Performance & scalability',
      time: '3m ago',
      icon: '📈',
      color: '#FFB800'
    },
    // Responses that praise how ERPXpand solves them
    {
      name: 'Bank‑grade encryption enabled',
      description: 'AES‑256 at rest, TLS 1.3 in transit',
      time: '4m ago',
      icon: '🔒',
      color: '#00C9A7'
    },
    {
      name: 'Connected to your stack',
      description: '40+ native apps and robust REST APIs',
      time: '5m ago',
      icon: '🔗',
      color: '#1E86FF'
    },
    {
      name: 'White‑glove onboarding',
      description: 'Data import + training in weeks, not months',
      time: '6m ago',
      icon: '🤝',
      color: '#FF3D71'
    },
    {
      name: 'Scales automatically',
      description: 'Cloud-native autoscaling to millions of records',
      time: '7m ago',
      icon: '☁️',
      color: '#8B5CF6'
    }
  ]

  notifications = Array.from({ length: 10 }, () => notifications).flat()

  const Notification = ({ name, description, icon, color, time }) => {
    return (
      <figure
        className={cn(
          'relative mx-auto min-h-fit w-full max-w-[520px] cursor-pointer overflow-hidden rounded-3xl p-6',
          'transition-all duration-200 ease-in-out hover:scale-[103%]',
          'bg-white [box-shadow:0_0_0_1px_rgba(0,0,0,.03),0_4px_10px_rgba(0,0,0,.06),0_20px_40px_rgba(0,0,0,.06)]',
          'transform-gpu'
        )}
      >
        <div className="flex flex-row items-center gap-4">
          <div
            className="flex size-14 items-center justify-center rounded-2xl"
            style={{ backgroundColor: color }}
          >
            <span className="text-2xl">{icon}</span>
          </div>
          <div className="flex flex-col overflow-hidden">
            <figcaption className="flex flex-row items-center whitespace-pre text-xl font-semibold ">
              <span className="text-base sm:text-xl">{name}</span>
              <span className="mx-1">·</span>
              <span className="text-sm text-gray-500">{time}</span>
            </figcaption>
            <p className="text-base font-normal text-gray-600">{description}</p>
          </div>
        </div>
      </figure>
    )
  }

  const toggleItem = (id) => {
    setOpenItems(prev => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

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

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <_motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Get answers to common questions about our ERP solution
          </p>
        </_motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Side - FAQ Accordion */}
          <_motion.div
            ref={ref}
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="space-y-4"
          >
            {faqData.map((item) => (
              <_motion.div
                key={item.id}
                variants={itemVariants}
                className="relative overflow-hidden rounded-2xl border border-gray-200/70 bg-white/70 backdrop-blur-sm shadow-sm hover:shadow-xl transition-all duration-300 will-change-transform"
                whileHover={{ y: -2, scale: 1.01 }}
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                viewport={{ once: false, amount: 0.25, margin: "-10% 0px" }}
              >
                {/* accent gradient bar */}
                <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-[#6e60fe] to-[#6e60fe]/30" />
                <button
                  className="w-full px-6 py-5 text-left flex items-center justify-between bg-transparent hover:bg-white/60 transition-colors duration-200 focus:outline-none focus-visible:outline-none"
                  onClick={(e) => { toggleItem(item.id); e.currentTarget.blur(); }}
                >
                  <span className="text-lg md:text-xl font-semibold text-gray-900 pr-4">
                    {item.question}
                  </span>
                  <_motion.div
                    animate={{ rotate: openItems.has(item.id) ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    {openItems.has(item.id) ? (
                      <ChevronUp className="w-5 h-5 text-[#6e60fe] flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
                    )}
                  </_motion.div>
                </button>

                <_motion.div
                  initial={false}
                  animate={{
                    height: openItems.has(item.id) ? "auto" : 0,
                    opacity: openItems.has(item.id) ? 1 : 0
                  }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-5 pt-0">
                    <p className="text-gray-600 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </_motion.div>
              </_motion.div>
            ))}
          </_motion.div>

          {/* Right Side - Animated Software Features */}
          <_motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:pl-8"
          >
            <div className="rounded-2xl p-2">
              <div className="relative flex h-[560px] w-full flex-col overflow-hidden p-3">
                <AnimatedList className="gap-6" delay={1000}>
                  {notifications.map((item, idx) => (
                    <Notification {...item} key={idx} />
                  ))}
                </AnimatedList>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-white"></div>
              </div>
            </div>
          </_motion.div>
        </div>
      </div>
    </section>
  )
}
