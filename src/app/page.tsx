'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Droplets, Home as HomeIcon, Zap, TrendingUp, CheckCircle, Star, ChevronRight, Menu, X, Leaf, Building2, Users, Award, Mail, Phone, MapPin } from 'lucide-react'
import { NoSSR } from '@/components/MotionWrapper'

// Smooth scroll functionality
const useSmoothScroll = () => {
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'solutions', 'impact', 'contact']
      const scrollPosition = window.scrollY + 200
      
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          const offsetTop = window.scrollY + rect.top
          const offsetBottom = offsetTop + rect.height
          
          if (scrollPosition >= offsetTop - 100 && scrollPosition < offsetBottom + 100) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      // Add visual feedback - highlight target section
      element.classList.add('ring-4', 'ring-emerald-400', 'ring-opacity-50')
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      
      // Remove highlight after scroll completes
      setTimeout(() => {
        element.classList.remove('ring-4', 'ring-emerald-400', 'ring-opacity-50')
      }, 2000)
    }
  }

  return { activeSection, scrollToSection }
}

const HeroSection = () => {
  return (
    <NoSSR>
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Enhanced animated background with real imagery */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
          <div className="absolute inset-0 bg-gradient-to-t from-primary-100/20 via-transparent to-secondary-100/20"></div>
          {/* Custom hero image background */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `url("/images/img (1).png")`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          />
          {/* Preload images for better performance */}
          <div className="hidden">
            <link rel="preload" as="image" href="/images/hydroponic-system.jpg" />
            <link rel="preload" as="image" href="/images/aquaponics-system.jpg" />
            <link rel="preload" as="image" href="/images/vertical-farming.jpg" />
            <link rel="preload" as="image" href="/images/nairobi-skyline.jpg" />
          </div>
        </div>

        {/* Urban farming background with Nairobi skyline and hydroponic systems */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Nairobi skyline silhouette at bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-neutral-900/20 to-transparent opacity-40">
            <div className="flex justify-around items-end h-full px-8">
              <div className="w-6 h-16 bg-neutral-800/60 rounded-t"></div>
              <div className="w-8 h-24 bg-neutral-800/60 rounded-t"></div>
              <div className="w-10 h-20 bg-neutral-800/60 rounded-t"></div>
              <div className="w-12 h-28 bg-neutral-800/60 rounded-t"></div>
              <div className="w-6 h-32 bg-neutral-800/60 rounded-t"></div>
              <div className="w-16 h-16 bg-neutral-800/60 rounded-t"></div>
              <div className="w-4 h-24 bg-neutral-800/60 rounded-t"></div>
            </div>
          </div>

          {/* Rooftop hydroponic systems */}
          <motion.div
            animate={{
              y: [0, -5, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-1/4 left-1/6 w-32 h-24 bg-white/10 backdrop-blur-sm rounded-2xl border border-emerald-200/30 p-3"
          >
            <div className="grid grid-cols-2 gap-2 h-full">
              <div className="bg-emerald-500/30 rounded"></div>
              <div className="bg-emerald-500/30 rounded"></div>
              <div className="bg-emerald-500/30 rounded"></div>
              <div className="bg-emerald-500/30 rounded"></div>
            </div>
          </motion.div>

          {/* Balcony vertical farm */}
          <motion.div
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            className="absolute top-1/3 right-1/5 w-24 h-32 bg-white/10 backdrop-blur-sm rounded-2xl border border-cyan-200/30 p-3"
          >
            <div className="grid grid-cols-1 gap-1 h-full">
              <div className="bg-cyan-500/30 rounded"></div>
              <div className="bg-cyan-500/30 rounded"></div>
              <div className="bg-cyan-500/30 rounded"></div>
              <div className="bg-cyan-500/30 rounded"></div>
              <div className="bg-cyan-500/30 rounded"></div>
            </div>
          </motion.div>

          {/* Floating growth particles */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-20 left-1/4 w-64 h-64 bg-emerald-400/20 rounded-full filter blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
            className="absolute bottom-32 right-1/4 w-80 h-80 bg-cyan-400/20 rounded-full filter blur-3xl"
          />
        </div>

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-30">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='grid' width='60' height='60' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 60 0 L 0 0 0 60' fill='none' stroke='rgba(16,185,129,0.05)' strokeWidth='1'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23grid)' /%3E%3C/svg%3E")`
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Enhanced typography with better hierarchy */}
            <div className="mb-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium mb-6"
              >
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                🌱 Revolutionizing Urban Agriculture
              </motion.div>

              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold font-display text-neutral-900 mb-8 leading-[1.1] tracking-tight">
                <span className="block mb-2">Grow Food</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-cyan-600 to-teal-600 bg-[length:200%_auto] animate-gradient">
                  Where You Live
                </span>
              </h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl sm:text-2xl text-neutral-600 mb-16 max-w-4xl mx-auto leading-relaxed font-light"
            >
              Smart farming systems built for modern
              <span className="font-semibold text-emerald-600"> urban spaces</span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            >
              <motion.button
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 20px 40px -15px rgba(16,185,129,0.3)"
                }}
                whileTap={{ scale: 0.98 }}
                className="group relative px-10 py-5 bg-gradient-to-r from-emerald-600 to-cyan-600 text-white font-semibold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 flex items-center justify-center gap-3 text-lg overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative flex items-center gap-3">
                  Start Growing
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </motion.button>

              <motion.button
                whileHover={{
                  scale: 1.02,
                  borderColor: "rgb(16,185,129)",
                  backgroundColor: "rgb(240,253,244)"
                }}
                whileTap={{ scale: 0.98 }}
                className="px-10 py-5 bg-white text-emerald-600 font-semibold rounded-2xl shadow-lg hover:shadow-xl border-2 border-emerald-100 transition-all duration-500 flex items-center gap-3 text-lg"
              >
                View Solutions
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        {/* Enhanced floating particles with CSS-based animations */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute top-20 left-10 w-3 h-3 bg-emerald-500 rounded-full"
            animate={{
              y: [0, -80, 0],
              x: [0, 40, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute top-32 right-20 w-2.5 h-2.5 bg-cyan-500 rounded-full"
            animate={{
              y: [0, -120, 0],
              x: [0, -30, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
          />
          <motion.div
            className="absolute bottom-40 left-1/4 w-3.5 h-3.5 bg-teal-500 rounded-full"
            animate={{
              y: [0, -60, 0],
              x: [0, 50, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          />
          <motion.div
            className="absolute top-1/3 right-1/3 w-2 h-2 bg-emerald-400 rounded-full"
            animate={{
              y: [0, -100, 0],
              x: [0, -40, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.5,
            }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-4 h-4 bg-cyan-400 rounded-full"
            animate={{
              y: [0, -70, 0],
              x: [0, 60, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2,
            }}
          />
          <motion.div
            className="absolute top-1/2 left-1/3 w-2.5 h-2.5 bg-teal-400 rounded-full"
            animate={{
              y: [0, -90, 0],
              x: [0, -50, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2.5,
            }}
          />
          <motion.div
            className="absolute top-20 right-1/4 w-3 h-3 bg-emerald-300 rounded-full"
            animate={{
              y: [0, -110, 0],
              x: [0, 45, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 4.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 3,
            }}
          />
          <motion.div
            className="absolute bottom-32 left-20 w-3.5 h-3.5 bg-cyan-300 rounded-full"
            animate={{
              y: [0, -80, 0],
              x: [0, -35, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3.8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 3.5,
            }}
          />
        </div>
      </section>
    </NoSSR>
  )
}

const VisualShowcase = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section id="solutions" className="py-24 bg-gradient-to-br from-white via-emerald-50/20 to-cyan-50/20 relative overflow-hidden">
      {/* Modern background pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-1/4 w-64 h-64 bg-emerald-100/20 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-20 right-1/4 w-48 h-48 bg-cyan-100/20 rounded-full filter blur-3xl"></div>
        <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-teal-100/20 rounded-full filter blur-2xl"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 text-emerald-700 rounded-full text-sm font-bold mb-12 border border-emerald-200/50 backdrop-blur-sm"
          >
            <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
            🌱 Revolutionary Growing Systems
          </motion.div>

          <h2 className="text-6xl sm:text-7xl font-bold font-display text-neutral-900 mb-8 leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-cyan-600 to-teal-600">
              Next-Generation Urban Farming
            </span>
          </h2>
          <p className="text-2xl text-neutral-600 max-w-3xl mx-auto leading-relaxed font-light mb-20">
            Transform urban spaces into productive ecosystems with our
            <span className="font-semibold text-emerald-600"> cutting-edge hydroponic technology</span>
          </p>
        </motion.div>

        {/* Main content layout */}
        <div className="space-y-16">
          {/* Image showcase layout */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
          >
            {/* Main featured image */}
            <div className="relative order-2 lg:order-1">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="relative rounded-3xl overflow-hidden shadow-2xl"
              >
                <div className="aspect-[4/3] bg-gradient-to-br from-emerald-100 to-cyan-100 relative">
                  <img
                    src="/images/img (2).png"
                    alt="Modern urban farming system"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%2310b981'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-family='sans-serif' font-size='20'%3EUrban Farm System%3C/text%3E%3C/svg%3E";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
                {/* Floating badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  className="absolute -top-4 -right-4 bg-emerald-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg"
                >
                  🌱 95% Efficient
                </motion.div>
              </motion.div>
            </div>

            {/* Supporting images grid */}
            <div className="space-y-6 order-1 lg:order-2">
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="grid grid-cols-2 gap-4"
              >
                <div className="relative rounded-2xl overflow-hidden shadow-lg">
                  <div className="aspect-square bg-gradient-to-br from-cyan-100 to-teal-100">
                    <img
                      src="/images/img (3).png"
                      alt="Hydroponic growing system"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'%3E%3Crect width='200' height='200' fill='%2306b6d4'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-family='sans-serif' font-size='14'%3EHydroponics%3C/text%3E%3C/svg%3E";
                      }}
                    />
                  </div>
                </div>
                <div className="relative rounded-2xl overflow-hidden shadow-lg">
                  <div className="aspect-square bg-gradient-to-br from-emerald-100 to-green-100">
                    <img
                      src="/images/img (4).png"
                      alt="Vertical farming setup"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'%3E%3Crect width='200' height='200' fill='%2310b981'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-family='sans-serif' font-size='14'%3EVertical Farm%3C/text%3E%3C/svg%3E";
                      }}
                    />
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.9 }}
                className="relative rounded-2xl overflow-hidden shadow-lg"
              >
                <div className="aspect-[16/9] bg-gradient-to-br from-teal-100 to-emerald-100">
                  <img
                    src="/images/img (5).png"
                    alt="Smart farming control system"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='180' viewBox='0 0 320 180'%3E%3Crect width='320' height='180' fill='%2314b8a6'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-family='sans-serif' font-size='16'%3ESmart Control%3C/text%3E%3C/svg%3E";
                    }}
                  />
                </div>
                {/* Overlay text */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                  <p className="text-white font-semibold text-sm">AI-Powered Monitoring</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Feature cards grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Smart Water Conservation */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              whileHover={{ scale: 1.02, y: -4 }}
              className="bg-white/95 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-emerald-100/30 hover:shadow-2xl hover:border-emerald-200/50 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Droplets className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl font-bold text-neutral-900 mb-2">80% Less Water</h3>
                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">Advanced hydroponic systems use up to 80% less water than traditional farming while delivering superior nutrient delivery directly to plant roots.</p>
                </div>
              </div>
            </motion.div>

            {/* Urban Space Optimization */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 1 }}
              whileHover={{ scale: 1.02, y: -4 }}
              className="bg-white/95 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-cyan-100/30 hover:shadow-2xl hover:border-cyan-200/50 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <HomeIcon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl font-bold text-neutral-900 mb-2">Grow Anywhere</h3>
                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">Transform any urban space into a productive growing environment with our modular vertical farming systems designed for maximum efficiency.</p>
                </div>
              </div>
            </motion.div>

            {/* Year-Round Harvest */}
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.2 }}
              whileHover={{ scale: 1.02, y: -4 }}
              className="bg-white/95 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-teal-100/30 hover:shadow-2xl hover:border-teal-200/50 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Zap className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl font-bold text-neutral-900 mb-2">Year-Round Harvest</h3>
                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">Our integrated aquaponics systems create sustainable ecosystems that enable continuous harvesting throughout the year regardless of seasonal limitations.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

const ValueProposition = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const values = [
    {
      icon: <HomeIcon className="w-8 h-8" />,
      title: "Grow Food Anywhere",
      description: "Transform any urban space into a productive food source",
      color: "emerald",
      features: ["Balconies", "Rooftops", "Small compounds"]
    },
    {
      icon: <Droplets className="w-8 h-8" />,
      title: "Save Water",
      description: "Use up to 80-90% less water than traditional farming",
      color: "cyan",
      features: ["80-90% less water", "Closed-loop systems", "Efficient recycling"]
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Increase Yield",
      description: "Higher yields per square meter with vertical farming",
      color: "emerald",
      features: ["Vertical stacking", "Continuous harvest", "Optimized space"]
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Build Income",
      description: "Create sustainable income streams from urban farming",
      color: "cyan",
      features: ["Quick ROI", "Multiple harvests", "Market demand"]
    }
  ]

  return (
    <section id="impact" className="py-24 bg-gradient-to-br from-white via-emerald-50/20 to-cyan-50/20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-emerald-100/20 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-cyan-100/20 rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-24"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-100 to-cyan-100 text-emerald-800 rounded-full text-sm font-semibold mb-8 border border-emerald-200/50"
          >
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            🌟 Core Advantages
          </motion.div>

          <h2 className="text-5xl sm:text-6xl font-bold font-display text-neutral-900 mb-8 leading-tight">
            Why Choose
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-cyan-600 to-teal-600">
              Citifarm
            </span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-4xl mx-auto leading-relaxed font-light">
            Leading the future of sustainable urban agriculture with
            <span className="font-semibold text-emerald-600"> cutting-edge technology</span>
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{
                y: -12,
                scale: 1.02,
                boxShadow: "0 25px 50px -12px rgba(16,185,129,0.25)"
              }}
              className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer relative overflow-hidden border border-emerald-100/50"
            >
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-50 to-cyan-50 rounded-full filter blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Icon with enhanced design */}
              <motion.div
                whileHover={{
                  scale: 1.1,
                  rotate: [0, 5, -5, 0],
                  transition: { duration: 0.5 }
                }}
                className={`w-20 h-20 rounded-2xl bg-gradient-to-br from-${value.color}-500 to-${value.color}-600 flex items-center justify-center text-white mb-6 relative shadow-lg`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-2xl"></div>
                <div className="relative z-10">
                  {value.icon}
                </div>
              </motion.div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-neutral-900 mb-4 group-hover:text-emerald-600 transition-colors">
                  {value.title}
                </h3>
                <p className="text-neutral-600 leading-relaxed mb-6 text-sm">
                  {value.description}
                </p>

                {/* Features list */}
                <div className="space-y-2">
                  {value.features.map((feature, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-2 text-xs text-neutral-500"
                    >
                      <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></div>
                      <span>{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Hover overlay effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

const HowItWorks = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const steps = [
    {
      number: "01",
      title: "Install Your System",
      description: "Quick installation in any urban space",
      icon: <Building2 className="w-6 h-6" />,
      duration: "Quick setup",
      tools: ["Easy assembly", "Minimal tools", "Space flexible"]
    },
    {
      number: "02",
      title: "Plant and Monitor",
      description: "Plant your seeds and let the system handle the rest",
      icon: <Leaf className="w-6 h-6" />,
      duration: "Simple care",
      tools: ["Beginner-friendly", "Low maintenance", "Water efficient"]
    },
    {
      number: "03",
      title: "Harvest Continuously",
      description: "Enjoy fresh produce year-round from your urban farm",
      icon: <Award className="w-6 h-6" />,
      duration: "Year-round",
      tools: ["Multiple harvests", "Fresh produce", "Sustainable income"]
    }
  ]

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-white via-emerald-50/20 to-cyan-50/20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-0 w-96 h-96 bg-emerald-100/10 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/3 right-0 w-80 h-80 bg-cyan-100/10 rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-24"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-100 to-cyan-100 text-emerald-800 rounded-full text-sm font-semibold mb-8 border border-emerald-200/50"
          >
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            📋 Simple Process
          </motion.div>

          <h2 className="text-5xl sm:text-6xl font-bold font-display text-neutral-900 mb-8 leading-tight">
            How It
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-cyan-600 to-teal-600">
              Works
            </span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-4xl mx-auto leading-relaxed font-light">
            Three simple steps to fresh, sustainable food with
            <span className="font-semibold text-emerald-600"> minimal effort</span>
          </p>
        </motion.div>

        {/* Enhanced steps with connecting line */}
        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-200 via-cyan-200 to-emerald-200 transform -translate-y-1/2"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{
                  y: -8,
                  scale: 1.02
                }}
                className="group text-center relative"
              >
                {/* Enhanced step card */}
                <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-emerald-100/50 relative overflow-hidden">
                  {/* Background decoration */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-emerald-50 to-cyan-50 rounded-full filter blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  {/* Step number with enhanced design */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.2 + 0.5 }}
                    className="relative mb-8"
                  >
                    <div className="w-24 h-24 mx-auto bg-gradient-to-br from-emerald-500 via-cyan-500 to-teal-500 rounded-2xl flex items-center justify-center text-white shadow-lg relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-2xl"></div>
                      <div className="relative z-10">
                        {step.icon}
                      </div>
                    </div>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.2 + 0.8 }}
                      className="absolute -top-3 -right-3 w-10 h-10 bg-neutral-900 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-lg border-2 border-white"
                    >
                      {step.number}
                    </motion.div>
                  </motion.div>

                  {/* Content */}
                  <div className="relative z-10">
                    <motion.h3
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.2 + 0.6 }}
                      className="text-2xl font-bold text-neutral-900 mb-4 group-hover:text-emerald-600 transition-colors"
                    >
                      {step.title}
                    </motion.h3>

                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.2 + 0.7 }}
                      className="text-neutral-600 leading-relaxed mb-6"
                    >
                      {step.description}
                    </motion.p>

                    {/* Duration badge */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.2 + 0.8 }}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold mb-6"
                    >
                      <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                      {step.duration}
                    </motion.div>

                    {/* Features list */}
                    <div className="space-y-3">
                      {step.tools.map((tool, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          whileHover={{ x: 5 }}
                          className="flex items-center gap-2 text-sm text-neutral-500"
                        >
                          <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></div>
                          <span>{tool}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-3xl"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const AboutSection = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-white via-emerald-50/20 to-cyan-50/20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-emerald-100/10 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-cyan-100/10 rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Founder Story */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-emerald-100 to-cyan-100 text-emerald-800 rounded-full text-sm font-semibold mb-8 border border-emerald-200/50"
            >
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span>🌱 Our Story</span>
            </motion.div>

            <h2 className="text-5xl sm:text-6xl font-bold font-display text-neutral-900 mb-8 leading-tight">
              Founded by
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-cyan-600 to-teal-600">
                Linda Kathambi
              </span>
            </h2>

            <div className="space-y-6 text-lg text-neutral-600 leading-relaxed max-w-3xl">
              <p>
                <span className="font-semibold text-emerald-600">Citifarm Systems</span> is a Nairobi-based agritech company founded by <span className="font-semibold">Linda Kathambi</span>, focused on reshaping how urban communities grow food.
              </p>
              <p>
                With a background in urban planning and GIS, Linda saw a critical gap: cities are growing, land is shrinking, and food systems are fragile.
              </p>
              <p>
                <span className="font-semibold text-emerald-600">Citifarm was built to solve that.</span>
              </p>
              <blockquote className="border-l-4 border-emerald-200 pl-6 py-4 my-8 bg-emerald-50/30 rounded-2xl">
                <p className="text-xl text-emerald-700 font-medium italic">
                  "Cities shouldn't depend on distant farms to feed themselves."
                </p>
                <footer className="text-sm text-emerald-600 mt-4">
                  — Linda Kathambi, Founder
                </footer>
              </blockquote>
            </div>
          </motion.div>

          {/* Company Vision */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white rounded-3xl p-8 shadow-xl border border-emerald-100/50"
          >
            <h3 className="text-2xl font-bold text-neutral-900 mb-6 text-emerald-600">
              Our Vision
            </h3>
            <p className="text-neutral-600 leading-relaxed mb-6">
              At its core, Citifarm tackles the pressure cities face—limited land, rising food costs, and unreliable supply chains. By combining smart farming techniques with simple, accessible designs, the company gives individuals and communities more control over their food production.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
                <span className="font-semibold text-neutral-900">Self-Sufficiency</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
                <span className="font-semibold text-neutral-900">Sustainable Living</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
                <span className="font-semibold text-neutral-900">Income Opportunities</span>
              </div>
            </div>
            <p className="text-lg text-emerald-600 font-semibold">
              The result is a practical shift toward urban food independence.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

const ProductsPreview = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const products = [
    {
      title: "Hydroponic Systems",
      description: "Soil-less farming with nutrient-rich water for clean, controlled growth",
      image: "/images/hydroponic-system.jpg",
      features: ["No soil required", "Nutrient-rich water", "Clean environment"],
      price: "From KES 25,000",
      badge: "Most Popular"
    },
    {
      title: "Aquaponics Systems",
      description: "Combines fish farming with plant growth in a circular ecosystem",
      image: "/images/aquaponics-system.jpg",
      features: ["Fish + plants", "Natural fertilization", "Circular ecosystem"],
      price: "From KES 45,000",
      badge: "Best Value"
    },
    {
      title: "Vertical Farming",
      description: "Stackable systems for maximum yield in minimal urban space",
      image: "/images/vertical-farming.jpg",
      features: ["Stackable design", "Space efficient", "High density"],
      price: "From KES 35,000",
      badge: "Space Saver"
    }
  ]

  return (
    <section id="products" className="py-20 bg-gradient-to-b from-white via-emerald-50/30 to-cyan-50/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-emerald-100/10 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-cyan-100/10 rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-24"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-100 to-cyan-100 text-emerald-800 rounded-full text-sm font-semibold mb-8 border border-emerald-200/50"
          >
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            🏗 Complete Solutions
          </motion.div>

          <h2 className="text-5xl sm:text-6xl font-bold font-display text-neutral-900 mb-8 leading-tight">
            Our
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-cyan-600 to-teal-600">
              Solutions
            </span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-4xl mx-auto leading-relaxed font-light">
            Tailored systems for every scale and space with
            <span className="font-semibold text-emerald-600"> proven results</span>
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{
                y: -12,
                scale: 1.02,
                boxShadow: "0 30px 60px -15px rgba(16,185,129,0.25)"
              }}
              className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer overflow-hidden border border-emerald-100/50"
            >
              {/* Badge */}
              {product.badge && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.15 + 0.8 }}
                  className={`absolute top-4 right-4 px-3 py-1 text-xs font-bold rounded-full z-20 ${product.badge === 'Most Popular' ? 'bg-emerald-500 text-white' :
                      product.badge === 'Best Value' ? 'bg-cyan-500 text-white' :
                        'bg-purple-500 text-white'
                    }`}
                >
                  {product.badge}
                </motion.div>
              )}

              {/* Background decoration */}
              <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-emerald-50 to-cyan-50 rounded-full filter blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Product image area with real images */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.15 + 0.3 }}
                className="relative aspect-square overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-50 via-white to-cyan-50"
              >
                {/* Main product image */}
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                  }}
                />

                {/* Gradient overlay for better text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Floating badge */}
                {product.badge && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.15 + 0.8 }}
                    className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-emerald-700 shadow-lg"
                  >
                    {product.badge}
                  </motion.div>
                )}

                {/* Category icon overlay */}
                <div className="absolute bottom-4 left-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg">
                  {product.title === "Hydroponic Systems" && <Building2 className="w-6 h-6 text-emerald-600" />}
                  {product.title === "Aquaponics Systems" && <Droplets className="w-6 h-6 text-blue-600" />}
                  {product.title === "Vertical Farming" && <Zap className="w-6 h-6 text-purple-600" />}
                </div>
              </motion.div>

              {/* Content */}
              <div className="p-8 relative z-10">
                <motion.h3
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.15 + 0.5 }}
                  className="text-2xl font-bold text-neutral-900 mb-4 group-hover:text-emerald-600 transition-colors"
                >
                  {product.title}
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.15 + 0.6 }}
                  className="text-neutral-600 leading-relaxed mb-6"
                >
                  {product.description}
                </motion.p>

                {/* Features */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.15 + 0.7 }}
                  className="space-y-3 mb-6"
                >
                  {product.features.map((feature, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-2 text-sm text-neutral-500"
                    >
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      <span>{feature}</span>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Price */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.15 + 0.8 }}
                  className="flex items-center justify-between mb-6"
                >
                  <span className="text-2xl font-bold text-neutral-900">{product.price}</span>
                </motion.div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 10px 25px -5px rgba(16,185,129,0.3)"
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full group/btn relative px-6 py-4 bg-gradient-to-r from-emerald-600 to-cyan-600 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 flex items-center justify-center gap-3 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-cyan-500 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative flex items-center gap-3">
                    Learn More
                    <ChevronRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform duration-300" />
                  </span>
                </motion.button>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-3xl"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

const ImageGallery = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const galleryImages = [
    {
      src: "/images/hydroponic-system.jpg",
      alt: "Hydroponic farming system with nutrient-rich water",
      title: "Hydroponic Excellence",
      description: "Soil-less farming for maximum efficiency"
    },
    {
      src: "/images/aquaponics-system.jpg",
      alt: "Aquaponics system with fish and plants",
      title: "Aquaponics Innovation",
      description: "Circular ecosystem for sustainable growth"
    },
    {
      src: "/images/vertical-farming.jpg",
      alt: "Vertical farming system in urban setting",
      title: "Vertical Farming",
      description: "Maximizing space in urban environments"
    },
    {
      src: "/images/nairobi-skyline.jpg",
      alt: "Nairobi urban farming landscape",
      title: "Urban Agriculture",
      description: "Transforming cities into food producers"
    }
  ]

  return (
    <section id="gallery" className="py-10 bg-gradient-to-b from-white via-emerald-50/10 to-cyan-50/10 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-emerald-100/10 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-100/10 rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-emerald-100 to-cyan-100 text-emerald-800 rounded-full text-sm font-semibold mb-8 border border-emerald-200/50"
          >
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span>Visual Showcase</span>
          </motion.div>

          <h2 className="text-4xl sm:text-5xl font-bold font-display text-neutral-900 mb-6 leading-tight">
            See Our
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-cyan-600 to-teal-600">
              Systems in Action
            </span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed font-light">
            Real installations and successful urban farming projects across Nairobi
          </p>
        </motion.div>

        {/* Creative Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{
                duration: 0.6,
                delay: index * 0.15 + 0.3,
                ease: [0.16, 1, 0.3, 1]
              }}
              whileHover={{
                scale: 1.05,
                y: -8,
                transition: { duration: 0.3 }
              }}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                  }}
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-white font-bold text-lg mb-1">{image.title}</h3>
                  <p className="text-white/90 text-sm">{image.description}</p>
                </div>
              </div>

              {/* Hover Effects */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center">
                  <ChevronRight className="w-4 h-4 text-emerald-600" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{
              scale: 1.05,
              boxShadow: "0 10px 25px -5px rgba(16,185,129,0.3)"
            }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-cyan-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-500 flex items-center gap-3 mx-auto"
          >
            View Full Portfolio
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

const Testimonials = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const testimonials = [
    {
      name: "Grace Mwangi",
      role: "Young Entrepreneur",
      content: "Citifarm's hydroponic system helped me start my own urban farming business. I now supply fresh vegetables to my neighborhood and created a sustainable income stream.",
      rating: 5,
      location: "Nairobi, Kenya",
      image: "GM"
    },
    {
      name: "David Ochieng",
      role: "Restaurant Owner",
      content: "The aquaponics system provides our restaurant with ultra-fresh ingredients. Our customers love the difference in taste and we've reduced our supply chain costs significantly.",
      rating: 5,
      location: "Nairobi, Kenya",
      image: "DO"
    },
    {
      name: "Miriam Njoroge",
      role: "School Director",
      content: "We installed Citifarm systems in our school. It's teaching students valuable skills about sustainable agriculture and providing fresh produce for our lunch program.",
      rating: 5,
      location: "Kisumu, Kenya",
      image: "MN"
    }
  ]

  return (
    <section id="testimonials" className="py-16 bg-gradient-to-b from-white via-emerald-50/20 to-cyan-50/20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-emerald-100/10 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-cyan-100/10 rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-24"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-100 to-cyan-100 text-emerald-800 rounded-full text-sm font-semibold mb-8 border border-emerald-200/50"
          >
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            💬 Customer Stories
          </motion.div>

          <h2 className="text-5xl sm:text-6xl font-bold font-display text-neutral-900 mb-8 leading-tight">
            Success
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-cyan-600 to-teal-600">
              Stories
            </span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-4xl mx-auto leading-relaxed font-light">
            Hear from our community of urban farmers who are
            <span className="font-semibold text-emerald-600"> transforming their spaces</span>
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{
                y: -8,
                scale: 1.02,
                boxShadow: "0 25px 50px -12px rgba(16,185,129,0.2)"
              }}
              className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 relative overflow-hidden border border-emerald-100/50"
            >
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-50 to-cyan-50 rounded-full filter blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Avatar and rating */}
              <div className="flex items-start gap-4 mb-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.15 + 0.3 }}
                  className="relative"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
                    <div className="relative z-10">
                      {testimonial.image}
                    </div>
                  </div>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.15 + 0.5 }}
                    className="absolute -bottom-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg border-2 border-white"
                  >
                    <Star className="w-4 h-4 text-white fill-current" />
                  </motion.div>
                </motion.div>

                <div className="flex-1">
                  <div className="flex mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: index * 0.15 + 0.6 + i * 0.1 }}
                      >
                        <Star className="w-5 h-5 text-yellow-400 fill-current" />
                      </motion.div>
                    ))}
                  </div>

                  <motion.h3
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.15 + 0.8 }}
                    className="font-bold text-neutral-900 text-lg group-hover:text-emerald-600 transition-colors"
                  >
                    {testimonial.name}
                  </motion.h3>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.15 + 0.9 }}
                    className="text-emerald-600 text-sm font-medium mb-2"
                  >
                    {testimonial.role}
                  </motion.p>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.15 + 1 }}
                    className="text-neutral-500 text-xs"
                  >
                    📍 {testimonial.location}
                  </motion.p>
                </div>
              </div>

              {/* Testimonial content */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.15 + 1.1 }}
                className="relative"
              >
                <blockquote className="text-neutral-700 leading-relaxed text-lg mb-6 italic">
                  &ldquo;{testimonial.content}&rdquo;
                </blockquote>

                {/* Quote marks decoration */}
                <div className="absolute top-0 left-0 text-emerald-200 text-6xl font-serif leading-none opacity-30">
                  "
                </div>
                <div className="absolute bottom-0 right-0 text-emerald-200 text-6xl font-serif leading-none opacity-30 rotate-180">
                  "
                </div>
              </motion.div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-3xl"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

const CTASection = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section id="contact" className="py-32 bg-gradient-to-br from-emerald-600 via-cyan-600 to-teal-600 relative overflow-hidden">
      {/* Enhanced background with animated elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 2, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 left-20 w-64 h-64 bg-white/10 rounded-full filter blur-2xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            rotate: [0, -2, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute bottom-20 right-20 w-48 h-48 bg-white/10 rounded-full filter blur-2xl"
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-10"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-white/20 backdrop-blur-md rounded-full text-sm font-semibold text-white border border-white/30"
          >
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            🚀 Ready to Transform Your Space?
          </motion.div>

          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold font-display text-white mb-8 leading-tight">
            Start Your Urban Farm
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-emerald-100">
              Today
            </span>
          </h2>

          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed font-light">
            Join the urban farming revolution and transform your space into a
            <span className="font-semibold text-white">sustainable food source</span>
          </p>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 25px 50px -12px rgba(255,255,255,0.4)",
              backgroundColor: "rgb(255,255,255)"
            }}
            whileTap={{ scale: 0.98 }}
            className="group relative px-12 py-5 bg-white text-emerald-600 font-bold rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 flex items-center justify-center gap-4 text-lg overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 to-emerald-100/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <span className="relative flex items-center gap-3">
              Start Growing
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
            </span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-b from-neutral-900 via-neutral-900 to-black text-white py-24 relative overflow-hidden">
      {/* Enhanced background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-teal-500/5 rounded-full filter blur-2xl animate-pulse"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-16">
          {/* Enhanced Brand section */}
          <div className="col-span-1 lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileHover={{ y: -5 }}
              className="flex flex-col items-center gap-6 mb-8"
            >
              <motion.div
                whileHover={{
                  scale: 1.05,
                  rotate: [0, 5, -5, 0]
                }}
                className="flex items-center gap-4"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 via-cyan-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-2xl relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
                  <motion.div
                    animate={{
                      y: [0, -3, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <Leaf className="w-8 h-8 text-white relative z-10" />
                  </motion.div>
                </div>
                <div className="flex flex-col lg:flex-row items-center gap-8">
                  <div className="relative order-2 lg:order-1">
                    <img
                      src="/images/img (6).png"
                      alt="Citifarm urban farming solution"
                      className="w-40 h-40 lg:w-32 lg:h-32 rounded-2xl object-cover shadow-xl"
                      onError={(e) => {
                        e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128' viewBox='0 0 128 128'%3E%3Crect width='128' height='128' fill='%2310b981'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-family='sans-serif' font-size='14'%3ECitifarm%3C/text%3E%3C/svg%3E";
                      }}
                    />
                  </div>
                  <div className="flex flex-col text-center lg:text-left">
                    <motion.span
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                      className="text-4xl font-bold font-display bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-500 bg-clip-text text-transparent"
                    >
                      Citifarm
                    </motion.span>
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.8, delay: 0.5 }}
                      className="text-neutral-300 leading-relaxed max-w-lg"
                    >
                      Transforming urban spaces into sustainable food ecosystems with
                      <span className="text-white font-semibold">smart, efficient farming solutions</span> that nourish communities and protect our planet.
                    </motion.p>
                  </div>
                </div>
              </motion.div>

              {/* Enhanced Social Media */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="flex gap-4 justify-center"
              >
                <motion.a
                  whileHover={{
                    scale: 1.1,
                    y: -3
                  }}
                  whileTap={{ scale: 0.95 }}
                  href="https://twitter.com"
                  className="group w-14 h-14 bg-neutral-800/50 backdrop-blur-sm rounded-2xl flex items-center justify-center hover:bg-emerald-600 transition-all duration-300 shadow-lg hover:shadow-emerald-500/25"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
                  <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                    <div className="w-3 h-3 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-full"></div>
                  </div>
                </motion.a>

                <motion.a
                  whileHover={{
                    scale: 1.1,
                    y: -3
                  }}
                  whileTap={{ scale: 0.95 }}
                  href="https://linkedin.com"
                  className="group w-14 h-14 bg-neutral-800/50 backdrop-blur-sm rounded-2xl flex items-center justify-center hover:bg-cyan-600 transition-all duration-300 shadow-lg hover:shadow-cyan-500/25"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
                  <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                    <div className="w-3 h-3 bg-gradient-to-br from-cyan-500 to-emerald-500 rounded-full"></div>
                  </div>
                </motion.a>

                <motion.a
                  whileHover={{
                    scale: 1.1,
                    y: -3
                  }}
                  whileTap={{ scale: 0.95 }}
                  href="https://instagram.com"
                  className="group w-14 h-14 bg-neutral-800/50 backdrop-blur-sm rounded-2xl flex items-center justify-center hover:bg-purple-600 transition-all duration-300 shadow-lg hover:shadow-purple-500/25"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
                  <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                    <div className="w-3 h-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full"></div>
                  </div>
                </motion.a>
              </motion.div>
            </motion.div>
          </div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="font-bold text-xl mb-6 text-white"
            >
              Quick Links
            </motion.h3>
            <ul className="space-y-4">
              {['About Us', 'Solutions', 'Impact', 'Contact'].map((link, index) => (
                <motion.li
                  key={link}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                  whileHover={{ x: 8 }}
                >
                  <motion.a
                    href="#"
                    className="text-neutral-300 hover:text-white transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <div className="w-2 h-2 bg-emerald-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <span>{link}</span>
                    <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-x-0 group-hover:translate-x-1" />
                  </motion.a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Enhanced Contact section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="font-bold text-xl mb-6 text-white"
            >
              Get in Touch
            </motion.h3>
            <ul className="space-y-4 text-neutral-300">
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                whileHover={{ x: 8 }}
              >
                <motion.a
                  href="mailto:info@citifarm.co.ke"
                  whileHover={{ color: "rgb(16,185,129)" }}
                  className="flex items-center gap-3 hover:text-white transition-colors duration-300 group"
                >
                  <div className="w-6 h-6 bg-emerald-500/20 rounded-full flex items-center justify-center">
                    <Mail className="w-4 h-4 text-emerald-400" />
                  </div>
                  <span>info@citifarm.co.ke</span>
                </motion.a>
              </motion.li>

              <motion.li
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                whileHover={{ x: 8 }}
              >
                <motion.a
                  href="tel:+254700123456"
                  whileHover={{ color: "rgb(16,185,129)" }}
                  className="flex items-center gap-3 hover:text-white transition-colors duration-300 group"
                >
                  <div className="w-6 h-6 bg-emerald-500/20 rounded-full flex items-center justify-center">
                    <Phone className="w-4 h-4 text-emerald-400" />
                  </div>
                  <span>+254 700 123 456</span>
                </motion.a>
              </motion.li>

              <motion.li
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                whileHover={{ x: 8 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-emerald-500/20 rounded-full flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-emerald-400" />
                  </div>
                  <span>Nairobi, Kenya</span>
                </div>
              </motion.li>
            </ul>
          </motion.div>
        </div>

        {/* Enhanced Copyright section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="border-t border-neutral-800/50 mt-16 pt-12 text-center"
        >
          <div className="space-y-4">
            <p className="text-neutral-400">
              &copy; {currentYear} Citifarm. All rights reserved.
            </p>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="flex items-center justify-center gap-2"
            >
              <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
              <span className="text-neutral-500 text-sm">Made with 🌱 by Citifarm Team</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.4 }}
              className="flex items-center justify-center gap-4 mt-4"
            >
              <div className="flex items-center gap-2 text-neutral-500 text-sm">
                <span>Transforming urban agriculture</span>
                <div className="w-1 h-1 bg-emerald-400 rounded-full"></div>
                <span>one city at a time</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default function Home() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const { activeSection, scrollToSection } = useSmoothScroll()

  // Scroll progress effect
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = (scrollTop / docHeight) * 100
      setScrollProgress(progress)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 w-full h-1 bg-neutral-200 z-50">
        <div 
          className="h-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-emerald-500 transition-all duration-300"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
      
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 w-full bg-white/95 backdrop-blur-xl z-50 shadow-lg border-b border-neutral-100/50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Enhanced Logo */}
            <motion.div
              className="flex items-center gap-3 group cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('hero')}
            >
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-emerald-500/25 transition-all duration-300">
                  <Leaf className="w-6 h-6 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold font-display text-neutral-900 group-hover:text-emerald-600 transition-colors">Citifarm</span>
                <span className="text-xs text-neutral-500 font-medium">Urban Agriculture</span>
              </div>
            </motion.div>

            {/* Enhanced Desktop Navigation */}
            <div className="hidden md:flex items-center gap-2">
              {[
                { href: "#about", label: "About", icon: Users },
                { href: "#solutions", label: "Solutions", icon: Building2 },
                { href: "#impact", label: "Impact", icon: TrendingUp },
                { href: "#contact", label: "Contact", icon: Award }
              ].map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  className={`relative px-4 py-3 text-neutral-600 hover:text-emerald-600 font-medium transition-all duration-300 group ${
                    activeSection === item.href.replace('#', '') ? 'text-emerald-600' : ''
                  }`}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -2 }}
                  onClick={() => scrollToSection(item.href.replace('#', ''))}
                >
                  <span className="flex items-center gap-2">
                    <item.icon className={`w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                      activeSection === item.href.replace('#', '') ? 'text-emerald-600' : ''
                    }`} />
                    {item.label}
                  </span>
                  <div className={`absolute bottom-0 left-0 w-full h-0.5 bg-emerald-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ${
                    activeSection === item.href.replace('#', '') ? 'scale-x-100' : ''
                  }`}></div>
                </motion.a>
              ))}

              {/* Enhanced CTA Button */}
              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 10px 25px -5px rgba(16,185,129,0.3)"
                }}
                whileTap={{ scale: 0.98 }}
                className="ml-4 px-6 py-3 bg-gradient-to-r from-emerald-600 to-cyan-600 text-white font-semibold rounded-full shadow-lg hover:shadow-emerald-500/25 transition-all duration-300 flex items-center gap-2"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>

            {/* Enhanced Mobile Menu Button */}
            <motion.button
              className="md:hidden p-3 rounded-xl hover:bg-neutral-100 transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="relative w-6 h-6">
                <motion.div
                  animate={isOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                  className="absolute w-6 h-0.5 bg-neutral-900"
                />
                <motion.div
                  animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                  className="absolute w-6 h-0.5 bg-neutral-900 top-2"
                />
                <motion.div
                  animate={isOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                  className="absolute w-6 h-0.5 bg-neutral-900 top-4"
                />
              </div>
            </motion.button>
          </div>
        </div>

        {/* Enhanced Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/95 backdrop-blur-xl border-t border-neutral-100/50"
          >
            <div className="px-6 py-6 space-y-2">
              {[
                { href: "#solutions", label: "Solutions", icon: Building2 },
                { href: "#about", label: "About", icon: Users },
                { href: "#impact", label: "Impact", icon: TrendingUp },
                { href: "#contact", label: "Contact", icon: Award }
              ].map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-3 px-4 py-3 text-neutral-600 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all duration-300 group"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 4 }}
                  onClick={() => scrollToSection(item.href.replace('#', ''))}
                >
                  <item.icon className="w-5 h-5 opacity-60 group-hover:opacity-100 transition-opacity" />
                  <span className="font-medium">{item.label}</span>
                  <ChevronRight className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.a>
              ))}

              {/* Mobile CTA Button */}
              <motion.button
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 10px 25px -5px rgba(16,185,129,0.3)"
                }}
                whileTap={{ scale: 0.98 }}
                className="w-full mt-4 px-6 py-4 bg-gradient-to-r from-emerald-600 to-cyan-600 text-white font-semibold rounded-full shadow-lg hover:shadow-emerald-500/25 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </motion.nav>

      {/* Main content */}
      <main className="pt-20">
        {/* Hero Section */}
        <HeroSection />

        {/* About Section */}
        <AboutSection />

        {/* Visual Showcase */}
        <VisualShowcase />
        <ValueProposition />
        <HowItWorks />
        <ProductsPreview />
        <ImageGallery />
        <Testimonials />
        <CTASection />
      </main>

      <Footer />
    </div>
  )
}
