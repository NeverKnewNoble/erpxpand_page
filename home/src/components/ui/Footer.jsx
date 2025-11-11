import { motion as _motion } from 'framer-motion'

const columns = [
  {
    title: 'Applications',
    links: [
      { label: 'Accounting', href: '#' },
      { label: 'Customer Resource Management', href: '#' },
      { label: 'Education', href: '#' },
      { label: 'Healthcare', href: '#' },
      { label: 'Human Resource Management', href: '#' },
      { label: 'NGO', href: '#' },
      { label: 'Payroll', href: '#' },
      { label: 'Point of Sale', href: '#' }
    ]
  },
  {
    title: 'Help',
    links: [
      { label: 'FAQ', href: '#' },
      { label: 'Contact Us', href: '#' },
      { label: 'Chat with us', href: '#' },
      { label: 'Helpdesk', href: '#' },
      { label: 'Pricing', href: '#' }
    ]
  }
]

const linkBase =
  'text-white/70 hover:text-white transition-colors duration-200'

export default function Footer() {
  return (
    <footer className="relative mt-24 bg-black text-white">
      <div className="absolute inset-0" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {/* Columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-lg font-semibold text-white mb-6">
                {col.title}
              </h4>
              <ul className="space-y-5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a className={linkBase} href={l.href}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Company info */}
          <div className="lg:col-span-1 sm:col-span-2">
            <div className="h-full flex flex-col justify-between">
              <div />
              <div className="space-y-4 text-white/70 text-base leading-relaxed">
                <p className="text-white">© Carbonite Solutions Limited</p>
                <p className='text-white'>
                  1st Foor Noble and Noble Building, Behind Ghana International
                  Trade Fair Accra, Box N1207.
                </p>
                <p className='text-white'>Teshie Nungua Estate, Accra</p>
                <p className='text-white'>Phone: +233248288729</p>
                <p className='text-white'>Email: admin@carbonitesolutions.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}


