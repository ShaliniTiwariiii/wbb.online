"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Code, ShoppingCart, BarChart3, Star, Users, Briefcase, ChevronRight } from "lucide-react";
import { Section, Card, Badge } from "@/components/UI";

const services = [
  {
    title: "Website Development",
    description: "Custom, responsive websites built with modern technologies for maximum performance.",
    icon: <Code className="w-8 h-8 text-blue-600" />,
  },
  {
    title: "E-commerce Solutions",
    description: "Scale your sales with robust online stores and secure payment integrations.",
    icon: <ShoppingCart className="w-8 h-8 text-blue-600" />,
  },
  {
    title: "Digital Marketing",
    description: "Drive traffic and conversion with SEO, PPC, and social media strategies.",
    icon: <BarChart3 className="w-8 h-8 text-blue-600" />,
  },
];

const portfolio = [
  {
    title: "TechFlow Solutions",
    category: "Web Development",
    description: "A modern Saas platform landing page with dark mode and animations.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "EcoShop",
    category: "E-commerce",
    description: "An eco-friendly marketplace with integrated payment and inventory tracking.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80",
  },
];

const testimonials = [
  {
    name: "John Smith",
    company: "CEO, TechFlow",
    text: "WBB.online transformed our digital presence. Sales increased by 150% in just three months.",
    avatar: "https://i.pravatar.cc/150?u=john",
  },
  {
    name: "Sarah Evans",
    company: "Founder, EcoShop",
    text: "Professional, responsive, and technically brilliant. They are our go-to for all things digital.",
    avatar: "https://i.pravatar.cc/150?u=sarah",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-1/2 bg-blue-50/50 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 -z-10 w-1/3 h-1/3 bg-indigo-50/50 rounded-full blur-3xl -translate-x-1/4 translate-y-1/4" />

        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center md:text-left md:max-w-3xl"
          >
            <Badge>Digital excellence</Badge>
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight mb-6 tracking-tight">
              We Bring <span className="text-blue-700">Business</span> Online
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl">
              Elevate your brand with professional web development, high-conversion e-commerce solutions, and data-driven digital marketing strategies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link href="/contact" className="btn-primary flex items-center justify-center gap-2">
                Get a Free Consultation <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/portfolio" className="btn-outline flex items-center justify-center">
                View Our Work
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <Section background="secondary" id="services">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge>Our Expertise</Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Comprehensive Digital Solutions</h2>
          <p className="text-slate-600">We provide everything you need to succeed in the digital landscape, from initial concept to ongoing growth.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full">
                <div className="mb-6">{item.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">{item.description}</p>
                <Link href="/services" className="text-blue-700 font-bold inline-flex items-center gap-1 group">
                  Learn more <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Portfolio Preview */}
      <Section>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-2xl">
            <Badge>Recent Work</Badge>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Success Stories</h2>
            <p className="text-slate-600">Explore how we helped our clients achieve their business goals through innovative digital solutions.</p>
          </div>
          <Link href="/portfolio" className="hidden md:flex items-center gap-2 text-blue-700 font-bold">
            View All Work <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {portfolio.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative h-[300px] md:h-[400px] overflow-hidden rounded-2xl mb-6">
                <Image 
                  src={item.image} 
                  alt={item.title} 
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <span className="text-white font-bold px-4 py-2 bg-blue-600 rounded-lg">View Case Study</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-slate-500 font-medium mb-2">{item.category}</p>
              <p className="text-slate-600">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Testimonials */}
      <Section background="dark">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge>Testimonials</Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">What Our Clients Say</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((item, index) => (
            <Card key={index} className="bg-slate-800 border-slate-700 text-slate-300">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />)}
              </div>
              <p className="text-lg italic mb-8 leading-relaxed">"{item.text}"</p>
              <div className="flex items-center gap-4">
                <Image src={item.avatar} alt={item.name} width={48} height={48} className="w-12 h-12 rounded-full border-2 border-blue-500" />
                <div>
                  <h4 className="text-white font-bold">{item.name}</h4>
                  <p className="text-sm">{item.company}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <Section>
        <div className="bg-blue-700 rounded-3xl p-8 md:p-16 text-center relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-600 rounded-full blur-2xl" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-800 rounded-full blur-2xl" />
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to scale your business online?</h2>
            <p className="text-blue-100 mb-10 text-lg">
              Partner with WBB.online and turn your digital vision into reality. Let's build something amazing together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="bg-white text-blue-700 hover:bg-blue-50 px-8 py-4 rounded-xl font-bold transition-all transform hover:scale-105">
                Get Started Now
              </Link>
              <Link href="/services" className="border-2 border-blue-400 text-white hover:bg-blue-600/50 px-8 py-4 rounded-xl font-bold transition-all">
                Learn our Process
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
