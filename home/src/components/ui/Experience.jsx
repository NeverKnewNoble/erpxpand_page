import { motion as _motion } from 'framer-motion'

export default function Experience() {
  return (
    <section className="relative min-h-screen px-6 bg-[#6e60fe] flex items-center">
      <div className="max-w-9xl px-60 mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center text-white w-full h-full">
        {/* Left: Huge 10+ */}
        <div className="relative">
          <_motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="select-none"
          >
            <span className="inline-block pr-8 md:pr-12 leading-none font-extrabold tracking-tight text-white text-[180px] sm:text-[220px] md:text-[280px] lg:text-[360px] xl:text-[540px] ">
              12+
            </span>
          </_motion.div>
        </div>

        {/* Right: Copy */}
        <_motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h3 className="text-3xl md:text-4xl font-bold">12+ years of delivering measurable outcomes</h3>
          <p className="mt-4 text-white/85 text-lg leading-relaxed">
            For more than 12 years, we have helped organizations streamline operations, grow revenue,
            and gain visibility across finance, sales, HR, inventory and manufacturing. Our ERP is
            engineered for reliability, scalability and ease of use — backed by expert onboarding
            and support.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-6">
            <div>
              <div className="text-2xl font-semibold">200+</div>
              <div className="text-sm text-white/85">Enterprises served</div>
            </div>
            <div>
              <div className="text-2xl font-semibold">99.9%</div>
              <div className="text-sm text-white/85">Uptime SLA</div>
            </div>
          </div>
        </_motion.div>
      </div>
    </section>
  )
}


