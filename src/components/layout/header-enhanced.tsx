'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from '@/components/ui/sheet'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'
import { Menu, X, Phone } from 'lucide-react'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { href: '#services', label: 'Services' },
    { href: '#testimonials', label: 'Results' },
    { href: '#pricing', label: 'Pricing' },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: isScrolled ? 0 : 0 }}
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isScrolled ? 'glass border-b border-primary/10' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link href="/" className="font-bold text-2xl gradient-text">
              WebCraft
            </Link>
          </motion.div>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              >
                <Link 
                  href={item.href} 
                  className="text-foreground hover:text-primary transition-colors font-medium"
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}
          </nav>
          
          {/* Phone Number - Desktop */}
          <div className="hidden md:flex items-center space-x-2 text-muted-foreground mr-4">
            <Phone className="h-4 w-4 text-primary" />
            <span className="text-sm">(555) 123-4567</span>
          </div>
          
          {/* CTA Button - Desktop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="hidden md:block"
          >
            <Button variant="gradient" className="group">
              Get Free Quote
              <motion.span
                className="inline-block"
                whileHover={{ x: 2 }}
                transition={{ duration: 0.2 }}
              >
                →
              </motion.span>
            </Button>
          </motion.div>
          
          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <Button 
              variant="ghost" 
              size="icon" 
              className="relative z-50"
              aria-label="Toggle menu"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <motion.div
                animate={{ rotate: isMenuOpen ? 90 : 0 }}
                transition={{ duration: 0.2 }}
              >
                {isMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </motion.div>
            </Button>
          </div>
          
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetContent 
              side="right" 
              className="glass border-l border-primary/20 w-full sm:w-80 p-0 overflow-y-auto"
            >
              <div className="flex flex-col h-full">
                <SheetHeader className="px-6 pt-6 pb-4 border-b border-primary/10 flex flex-row items-center justify-between">
                  <div>
                    <SheetTitle className="text-2xl font-bold gradient-text">Menu</SheetTitle>
                    <SheetDescription className="text-muted-foreground">
                      Navigate to any section
                    </SheetDescription>
                  </div>
                  <SheetClose asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <X className="h-5 w-5" />
                    </Button>
                  </SheetClose>
                </SheetHeader>
                
                <nav className="flex-1 px-6 py-6">
                  <div className="flex flex-col space-y-2">
                    {navItems.map((item, index) => (
                      <motion.div
                        key={item.href}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                      >
                        <Link
                          href={item.href}
                          className="block px-4 py-3 rounded-lg text-foreground hover:text-primary hover:bg-primary/10 transition-all font-medium text-base"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {item.label}
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </nav>
                
                <div className="px-6 pb-6 pt-4 border-t border-primary/10 space-y-4">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.2 }}
                    className="flex items-center justify-center space-x-2 text-muted-foreground bg-primary/5 rounded-lg p-3"
                  >
                    <Phone className="h-4 w-4 text-primary" />
                    <a 
                      href="tel:+15551234567" 
                      className="text-sm font-medium hover:text-primary transition-colors"
                    >
                      (555) 123-4567
                    </a>
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.25 }}
                  >
                    <Button 
                      variant="gradient" 
                      className="w-full text-base py-6"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Get Free Quote
                    </Button>
                  </motion.div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  )
}
