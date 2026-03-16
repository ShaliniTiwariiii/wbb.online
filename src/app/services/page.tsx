import { Section, Card, Badge } from "@/components/UI";
import { Code, ShoppingCart, BarChart3, Search, Layout, Database, Smartphone, Globe } from "lucide-react";

export default function Services() {
  const allServices = [
    { title: "Custom Web Development", icon: <Code />, desc: "High-performance websites built with Next.js, React, and modern tech stacks." },
    { title: "E-commerce Engineering", icon: <ShoppingCart />, desc: "Powerful online stores using Shopify, WooCommerce, or custom headless solutions." },
    { title: "SEO Strategy", icon: <Search />, desc: "Data-driven search engine optimization to rank you on the first page." },
    { title: "Digital Marketing", icon: <BarChart3 />, desc: "Growth-focused marketing campaigns across social media and search engines." },
    { title: "UI/UX Design", icon: <Layout />, desc: "User-centric design that converts visitors into loyal customers." },
    { title: "Backend Solutions", icon: <Database />, desc: "Scalable backend infrastructure and API integrations for complex needs." },
    { title: "Mobile Optimization", icon: <Smartphone />, desc: "Ensuring your digital presence is flawless on every device and screen size." },
    { title: "Strategic Consulting", icon: <Globe />, desc: "Expert guidance to navigate the digital landscape and scale your business." },
  ];

  return (
    <div className="pt-24">
      <Section>
        <div className="max-w-4xl">
          <Badge>Our Services</Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-8 leading-tight">
            Digital Solutions Built for <span className="text-blue-700">Growth</span>
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed max-w-2xl">
            We provide a full suite of digital services designed to establish your authority and drive measurable business results.
          </p>
        </div>
      </Section>

      <Section background="secondary">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {allServices.map((s, i) => (
            <Card key={i} className="group">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-6 text-blue-700 group-hover:bg-blue-700 group-hover:text-white transition-colors">
                {s.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">{s.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{s.desc}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <div className="bg-slate-900 rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 text-white">
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Scale with Confidence.</h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              Every project we undertake is backed by rigorous testing, data-driven strategy, and a commitment to your long-term success.
            </p>
            <ul className="space-y-4">
              {['Speed-first performance architecture', 'SEO-ready out of the box', 'Conversion-optimized user flows'].map((li, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center text-[10px] font-bold">✓</div>
                  {li}
                </li>
              ))}
            </ul>
          </div>
          <div className="md:w-1/2 relative">
             <div className="w-full h-[300px] bg-blue-700/20 blur-3xl absolute inset-0" />
             <div className="relative z-10 p-12 bg-slate-800 rounded-2xl border border-slate-700">
                <p className="text-5xl font-black text-blue-500 mb-2">99.9%</p>
                <p className="text-white font-bold mb-8">Uptime & Performance Satisfaction</p>
                <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden mb-8">
                  <div className="w-[99.9%] h-full bg-blue-500" />
                </div>
                <button className="w-full btn-primary">Start Your Project</button>
             </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
