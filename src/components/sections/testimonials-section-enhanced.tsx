'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Star } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    business: "Johnson's Bakery",
    image: "https://images.unsplash.com/photo-1494790108755-2616b625d38?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    content: "Our new website has doubled our online orders! The team understood exactly what our bakery needed and delivered beyond our expectations. Professional, responsive, and absolutely worth every penny.",
    results: "200% increase in online orders",
    tags: ["E-commerce", "Responsive Design"]
  },
  {
    id: 2,
    name: "Michael Chen", 
    business: "Chen Consulting",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    content: "As a consultant, my website is my business card. The design perfectly captures my professional brand, and SEO work has me ranking on first page of Google. Incredible ROI!",
    results: "First page Google ranking", 
    tags: ["SEO", "Professional Design"]
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    business: "Rodriguez Photography", 
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    content: "The portfolio website they built showcases my work beautifully. Clients love the easy booking system, and I've seen a significant increase in inquiries. Highly recommend for creative businesses!",
    results: "3x more client inquiries",
    tags: ["Portfolio", "Creative"]
  },
  {
    id: 4,
    name: "David Thompson",
    business: "Thompson Auto Repair",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    content: "I was skeptical about needing a website for my auto shop, but it's brought in so many new local customers. The online appointment booking alone has saved my staff hours every week.",
    results: "150% increase in new customers",
    tags: ["Local Business", "Booking System"]
  },
  {
    id: 5,
    name: "Lisa Anderson",
    business: "Anderson Fitness Studio",
    image: "https://images.unsplash.com/photo-1534528741775-5399a2cbb26?w=150&h=150&fit=crop&crop=face", 
    rating: 5,
    content: "Our fitness studio website looks amazing! Members love the class schedule integration, and new sign-ups have never been higher. The team really knows how to convert visitors into customers.",
    results: "80% increase in memberships",
    tags: ["Membership", "Class Schedule"]
  },
  {
    id: 6,
    name: "Robert Martinez",
    business: "Martinez Law Firm",
    image: "https://images.unsplash.com/photo-1506905925346-642803a398d0?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    content: "Professional, sophisticated, and exactly what our law firm needed. The website conveys trust and expertise, and we've seen a noticeable increase in qualified leads.",
    results: "2x more qualified leads",
    tags: ["Professional", "Trust Building"]
  }
]

export function TestimonialsSection() {
  return (
    <section className="py-24 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/5 pointer-events-none"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold mb-4 block">Success Stories</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-16 max-w-3xl mx-auto leading-relaxed">
            Don't just take our word for it. Here's what small business owners like you 
            have achieved with their new websites.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 max-w-4xl mx-auto"
        >
          {[
            { number: "500+", label: "Happy Clients" },
            { number: "98%", label: "Client Satisfaction" },
            { number: "24/7", label: "Support Available" },
            { number: "A+ Rating", label: "BBB Accredited" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center glass rounded-xl p-6 border border-primary/20"
            >
              <div className="text-3xl font-bold gradient-text">{stat.number}</div>
              <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              whileHover={{ 
                y: -10, 
                scale: 1.02,
                boxShadow: "0 40px 80px rgba(99, 102, 241, 0.3)",
                transition: { duration: 0.3, type: "spring", stiffness: 400 }
              }}
            >
              <Card className="h-full group">
                <CardHeader className="text-center">
                  <div className="flex justify-center mb-4">
                    <div className="relative">
                      <Avatar className="h-16 w-16 group-hover:scale-110 transition-transform">
                        <AvatarImage src={testimonial.image} alt={testimonial.name} />
                        <AvatarFallback className="gradient-bg text-white font-bold text-lg">
                          {testimonial.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      
                      {/* Floating elements */}
                      <motion.div
                        className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        animate={{
                          scale: [1, 1.2, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      />
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <CardTitle className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {testimonial.name}
                    </CardTitle>
                    <Badge variant="secondary" className="mb-4 group-hover:scale-110 transition-transform">
                      {testimonial.business}
                    </Badge>
                    
                    <div className="flex justify-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <p className="text-muted-foreground mb-6 leading-relaxed text-base">
                    {testimonial.content}
                  </p>
                  
                  <div className="mt-4 pt-4 border-t border-primary/10">
                    <div className="text-center">
                      <Badge variant="default" className="mb-2 gradient-bg text-white group-hover:scale-110 transition-transform">
                        {testimonial.results}
                      </Badge>
                    </div>
                    
                    <div className="flex flex-wrap justify-center gap-2 mt-3">
                      {testimonial.tags.map((tag, tagIndex) => (
                        <Badge key={tagIndex} variant="outline" className="group-hover:border-primary group-hover:scale-110 transition-all">
                          {tag}
                        </Badge>
                      ))}
                    </div>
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
