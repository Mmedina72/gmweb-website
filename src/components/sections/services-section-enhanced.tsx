'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Palette, 
  Code, 
  Rocket, 
  Search, 
  ShoppingCart, 
  Calendar,
  ArrowRight
} from 'lucide-react'

const services = [
  {
    icon: Palette,
    title: "Custom Web Design",
    description: "Unique, professional designs tailored to your brand that captivate and convert visitors into customers.",
    features: [
      "Brand-aligned design",
      "User experience focus", 
      "Mobile-first approach",
      "SEO-optimized structure"
    ],
    badge: "Most Popular"
  },
  {
    icon: Code,
    title: "Development & Coding", 
    description: "Clean, fast, and secure code built with modern technologies to ensure optimal performance.",
    features: [
      "React/Next.js",
      "TypeScript",
      "Progressive Web Apps",
      "Lightning-fast loading"
    ],
    badge: "Professional"
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Solutions",
    description: "Complete online stores with payment processing, inventory management, and customer analytics.",
    features: [
      "Stripe/PayPal integration",
      "Product catalog", 
      "Shopping cart",
      "Order management"
    ],
    badge: "Revenue Driver"
  },
  {
    icon: Search,
    title: "SEO Optimization", 
    description: "Get found on Google with our comprehensive SEO strategies and local search optimization.",
    features: [
      "Keyword research",
      "On-page SEO",
      "Google Analytics setup", 
      "Local business listings"
    ],
    badge: "Growth Focused"
  },
  {
    icon: Rocket,
    title: "Launch & Support", 
    description: "We handle everything from domain setup to ongoing maintenance and support.",
    features: [
      "Domain configuration",
      "Hosting setup",
      "Monthly maintenance",
      "24/7 support"
    ],
    badge: "Complete Solution"
  },
  {
    icon: Calendar,
    title: "Content Updates", 
    description: "Keep your website fresh with regular content updates and blog post management.",
    features: [
      "Content management",
      "Blog setup",
      "Image optimization",
      "Performance monitoring"
    ],
    badge: "Ongoing Support"
  },
  {
    icon: Palette,
    title: "Brand Development", 
    description: "Complete brand identity development including logo, colors, and style guidelines.",
    features: [
      "Logo design",
      "Color palette",
      "Typography guidelines",
      "Brand style guide"
    ],
    badge: "Creative"
  }
]

export function ServicesSection() {
  return (
    <section className="py-12 md:py-16 lg:py-24 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 md:mb-12 lg:mb-16 px-4"
        >
          <span className="text-primary font-semibold mb-4 block">Our Services</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 leading-tight">
            Everything Your Business Needs to <span className="gradient-text">Thrive Online</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-8 md:mb-12 lg:mb-16 max-w-4xl mx-auto leading-relaxed">
            From concept to launch and beyond, we provide comprehensive web solutions 
            designed specifically for small businesses like yours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ 
                y: -10, 
                scale: 1.02,
                boxShadow: "0 40px 80px rgba(99, 102, 241, 0.25)",
                transition: { duration: 0.3, type: "spring", stiffness: 400 }
              }}
            >
              <Card className="h-full group cursor-pointer">
                <CardHeader className="text-center">
                  <div className="relative mb-6">
                    <div className="w-20 h-20 mx-auto gradient-bg rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <service.icon className="h-10 w-10 text-white" />
                    </div>
                    {service.badge && (
                      <Badge variant="secondary" className="mb-4 group-hover:scale-110 transition-transform">
                        {service.badge}
                      </Badge>
                    )}
                    <CardTitle className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                      {service.title}
                    </CardTitle>
                  </div>
                  <CardDescription className="leading-relaxed text-base">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <ul className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <motion.li 
                        key={featureIndex}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 + featureIndex * 0.1 }}
                        className="flex items-start space-x-3"
                      >
                        <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                  
                  <div className="mt-6 pt-6 border-t border-primary/10">
                    <Button variant="outline" className="w-full group">
                      Learn More
                      <motion.span
                        className="inline-block"
                        whileHover={{ x: 2 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ArrowRight className="ml-2 h-4 w-4 inline-block" />
                      </motion.span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
