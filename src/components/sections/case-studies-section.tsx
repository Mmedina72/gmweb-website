'use client'

import { motion } from 'framer-motion'

const caseStudies = [
  {
    headline: "200% increase in online orders with Johnson's Bakery website",
    quote: "We chose WebCraft, and it transformed our small bakery. Online orders doubled, and customers love how easy it is to browse our menu and place orders.",
    company: "Johnson's Bakery",
    companyLogo: "JB",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&h=600&fit=crop",
    color: "from-pink-500/20 to-orange-500/20",
    borderColor: "border-pink-500/30",
    textColor: "text-pink-600 dark:text-pink-400"
  },
  {
    headline: "First page Google ranking for local auto repair shop",
    quote: "As a small business owner, I never thought I'd rank on Google. WebCraft's SEO work got us on the first page, and now we're getting calls from new customers every day.",
    company: "Thompson Auto Repair",
    companyLogo: "TA",
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&h=600&fit=crop",
    color: "from-yellow-500/20 to-amber-500/20",
    borderColor: "border-yellow-500/30",
    textColor: "text-yellow-600 dark:text-yellow-400"
  },
  {
    headline: "3x more client inquiries for photography business",
    quote: "The portfolio website they built showcases my work beautifully. Clients love the easy booking system, and I've seen a huge increase in inquiries. Perfect for a small creative business like mine.",
    company: "Rodriguez Photography",
    companyLogo: "RP",
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&h=600&fit=crop",
    color: "from-purple-500/20 to-indigo-500/20",
    borderColor: "border-purple-500/30",
    textColor: "text-purple-600 dark:text-purple-400"
  }
]

export function CaseStudiesSection() {
  return (
    <section className="py-12 md:py-16 lg:py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {caseStudies.map((study, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`relative rounded-2xl overflow-hidden border-2 ${study.borderColor} bg-gradient-to-br ${study.color} backdrop-blur-sm`}
            >
              {/* Background Image */}
              <div className="absolute inset-0 opacity-20">
                <img 
                  src={study.image} 
                  alt={study.company}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Content */}
              <div className="relative p-4 sm:p-6 md:p-8 min-h-[400px] sm:min-h-[450px] md:min-h-[500px] flex flex-col">
                <div className="flex-1">
                  <h3 className={`text-lg sm:text-xl md:text-2xl font-bold mb-4 md:mb-6 ${study.textColor} leading-tight`}>
                    {study.headline}
                  </h3>
                  
                  <div className="mb-4 md:mb-6 h-32 sm:h-40 md:h-48 rounded-xl overflow-hidden bg-background/50 backdrop-blur-sm border border-primary/10">
                    <img 
                      src={study.image} 
                      alt={study.company}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <p className="text-foreground text-sm sm:text-base md:text-lg leading-relaxed mb-4 md:mb-6 font-medium">
                    "{study.quote}"
                  </p>
                </div>
                
                <div className="mt-auto pt-4 md:pt-6 border-t border-primary/20">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br ${study.color} flex items-center justify-center font-bold text-base sm:text-lg ${study.textColor} border-2 ${study.borderColor} flex-shrink-0`}>
                      {study.companyLogo}
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-foreground text-sm sm:text-base truncate">{study.company}</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

