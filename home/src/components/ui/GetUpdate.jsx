import { useState } from 'react'
import { motion as _motion } from 'framer-motion'

export default function GetUpdate() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
    // TODO: wire to your backend/newsletter service
    setTimeout(() => setSubmitted(false), 2500)
  }

  return (
    <section className="relative px-6 py-28 md:py-36 min-h-[520px] bg-white">

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <_motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Stay up to date
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              Get updates on all of our events and be the first to get notified when we launch something cool.
            </p>
          </_motion.div>

          {/* Right side - Form */}
          <_motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
          >
            <div className="text-center mb-8">
              <p className="text-gray-900 text-lg mb-6">Sign up to our newsletter ↓</p>

              <_motion.form
                onSubmit={onSubmit}
                className="flex gap-2 max-w-md mx-auto"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
              >
                <_motion.input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="flex-1 border-2 rounded-2xl px-5 py-4 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/60"
                  whileFocus={{ scale: 1.01 }}
                />
                <_motion.button
                  type="submit"
                  disabled={submitted}
                  className="rounded-2xl px-6 py-4 bg-[#6e60fe] text-white font-medium hover:bg-[#5a4fd4] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {submitted ? 'Thanks!' : 'Subscribe >'}
                </_motion.button>
              </_motion.form>
            </div>
          </_motion.div>
        </div>
      </div>
    </section>
  )
}


