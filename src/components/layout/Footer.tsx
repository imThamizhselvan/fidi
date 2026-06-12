import { Link } from 'react-router-dom'
import { navLinks } from '@/constants/navigation'
import { services } from '@/constants/services'
import { contactInfo, socialLinks } from '@/constants/company'
import { Linkedin, Github, Twitter, Facebook, Instagram, Youtube, Dribbble, BookOpen } from 'lucide-react'
import logoSvg from '@/assets/logo.svg'

const socialIcons: Record<string, React.ReactNode> = {
  LinkedIn: <Linkedin size={20} />,
  Facebook: <Facebook size={20} />,
  Instagram: <Instagram size={20} />,
  Twitter: <Twitter size={20} />,
  YouTube: <Youtube size={20} />,
  GitHub: <Github size={20} />,
  Medium: <BookOpen size={20} />,
  Dribbble: <Dribbble size={20} />,
}

export function Footer() {
  return (
    <footer className="relative border-t border-white/5">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-blue to-transparent" />

      <div className="w-full max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <Link to="/" className="inline-block">
              <img src={logoSvg} alt="Fidisys" className="h-8" />
            </Link>
            <p className="mt-4 text-gray-400 text-sm leading-relaxed">
              Transforming businesses with intelligent AI solutions. From strategy to deployment, we help you harness the power of artificial intelligence.
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-6">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.name}
                  className="text-gray-500 hover:text-accent-blue transition-colors"
                >
                  {socialIcons[link.name]}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.title}>
                  <span className="text-gray-400 text-sm">{service.title}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <a href={`mailto:${contactInfo.email}`} className="hover:text-white transition-colors">
                  {contactInfo.email}
                </a>
              </li>
              <li>{contactInfo.phone}</li>
              {contactInfo.addresses.map((addr) => (
                <li key={addr}>{addr}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Fidisys Technologies. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
