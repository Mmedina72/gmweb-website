'use client'

import Link from 'next/link'
import { Github, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Footer() {
  return (
    <footer className="bg-card border-t border-primary/10">
      <div className="container mx-auto px-4 py-8 sm:py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-12">
          <div>
            <h3 className="gradient-text text-xl sm:text-2xl font-bold mb-3 sm:mb-4">WebCraft</h3>
            <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6 leading-relaxed">
              Transforming small businesses with professional web design that drives growth, 
              builds credibility, and delivers measurable results.
            </p>
            <div className="flex space-x-3">
              <Link href="https://github.com" className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-200 hover:scale-110">
                <Github className="h-4 w-4" />
              </Link>
              <Link href="https://twitter.com" className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-200 hover:scale-110">
                <Twitter className="h-4 w-4" />
              </Link>
              <Link href="https://linkedin.com" className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-200 hover:scale-110">
                <Linkedin className="h-4 w-4" />
              </Link>
              <Link href="https://instagram.com" className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-200 hover:scale-110">
                <Instagram className="h-4 w-4" />
              </Link>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-6 text-foreground">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="#services" className="text-muted-foreground hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="#testimonials" className="text-muted-foreground hover:text-primary transition-colors">
                  Success Stories
                </Link>
              </li>
              <li>
                <Link href="#pricing" className="text-muted-foreground hover:text-primary transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-muted-foreground hover:text-primary transition-colors">
                  Blog
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-6 text-foreground">Services</h4>
            <ul className="space-y-3">
              <li className="text-muted-foreground">Custom Web Design</li>
              <li className="text-muted-foreground">E-commerce Solutions</li>
              <li className="text-muted-foreground">SEO Optimization</li>
              <li className="text-muted-foreground">Website Maintenance</li>
              <li className="text-muted-foreground">Brand Development</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-6 text-foreground">Get In Touch</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-muted-foreground">
                <Phone className="h-4 w-4 text-primary flex-shrink-0" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3 text-muted-foreground">
                <Mail className="h-4 w-4 text-primary flex-shrink-0" />
                <span>hello@webcraft.com</span>
              </div>
              <div className="flex items-start space-x-3 text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                <span>123 Business Ave<br />Suite 100<br />New York, NY 10001</span>
              </div>
            </div>
            
            <Button className="gradient-bg w-full mt-6 hover:opacity-90 transition-all duration-200">
              Get Free Quote
            </Button>
          </div>
        </div>
        
        <div className="border-t border-primary/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-muted-foreground text-sm">
              &copy; 2026 WebCraft. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-muted-foreground hover:text-primary transition-colors">
                Terms of Service
              </Link>
              <Link href="/refund" className="text-muted-foreground hover:text-primary transition-colors">
                Refund Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}