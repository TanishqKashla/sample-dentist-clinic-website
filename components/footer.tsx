'use client'

import Link from 'next/link'
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    Quick: [
      { name: 'Home', href: '#home' },
      { name: 'Services', href: '#services' },
      { name: 'Gallery', href: '#gallery' },
      { name: 'Contact', href: '#contact' },
    ],
    Company: [
      { name: 'About Us', href: '#about' },
      { name: 'Testimonials', href: '#testimonials' },
      { name: 'Careers', href: '#' },
      { name: 'Blog', href: '#' },
    ],
    Info: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms & Conditions', href: '#' },
      { name: 'FAQ', href: '#' },
      { name: 'Contact Us', href: '#contact' },
    ],
  }

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Instagram, href: '#', label: 'Instagram' },
  ]

  return (
    <footer className="bg-foreground text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-full" />
              <span className="text-xl font-bold">SmileCare</span>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed">
              Premium dental care for healthier, more beautiful smiles.
            </p>
            <div className="flex gap-3 mt-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-white/10 hover:bg-primary rounded-lg flex items-center justify-center transition-colors"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold mb-4 text-white">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-white/70 hover:text-white transition-colors text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <p className="text-white/70 text-sm mb-1">Phone</p>
              <a href="tel:(555)123-4567" className="font-medium hover:text-primary transition-colors">
                (555) 123-4567
              </a>
            </div>
            <div>
              <p className="text-white/70 text-sm mb-1">Email</p>
              <a href="mailto:hello@smilecare.com" className="font-medium hover:text-primary transition-colors">
                hello@smilecare.com
              </a>
            </div>
            <div>
              <p className="text-white/70 text-sm mb-1">Address</p>
              <p className="font-medium">
                123 Wellness Street, Medical Plaza, NY 10001
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-white/70 text-sm">
            © {currentYear} SmileCare Dental Clinic. All rights reserved.
          </p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="text-white/70 hover:text-white text-sm transition-colors">
              Privacy
            </a>
            <span className="text-white/20">•</span>
            <a href="#" className="text-white/70 hover:text-white text-sm transition-colors">
              Terms
            </a>
            <span className="text-white/20">•</span>
            <a href="#" className="text-white/70 hover:text-white text-sm transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
