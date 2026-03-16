import { Section, Card, Badge } from "@/components/UI";
import { Calendar, User, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Blog() {
  const posts = [
    { title: "Why Next.js is the best for SEO in 2026", date: "Mar 10, 2026", author: "WBB Team", excerpt: "Discover how Next.js empowers modern websites with lightning-fast speeds and search engine authority.", img: "https://images.unsplash.com/photo-1484417823062-09756181f9f2?auto=format&fit=crop&w=800&q=80" },
    { title: "Scaling your E-commerce Business", date: "Mar 05, 2026", author: "Digital Expert", excerpt: "Key strategies for moving from 100 to 10,000 monthly active users on your online store.", img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80" },
    { title: "Digital Marketing Trends for 2026", date: "Feb 28, 2026", author: "Marketing Head", excerpt: "What you need to know about AI-driven marketing and user privacy in the current digital landscape.", img: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80" },
    { title: "The Power of High-Performance UI", date: "Feb 15, 2026", author: "Design Lead", excerpt: "How subtle micro-animations and fast loading times can increase your conversion rate by 30%.", img: "https://images.unsplash.com/photo-1541462608141-ad511a7ee5f1?auto=format&fit=crop&w=800&q=80" },
  ];

  return (
    <div className="pt-24">
      <Section>
        <div className="max-w-4xl">
          <Badge>Resource Hub</Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-8 leading-tight">
            Insights on the <span className="text-blue-700">Digital</span> Frontier
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Stay updated with the latest trends, strategies, and technical guides to help your business win online.
          </p>
        </div>
      </Section>

      <Section background="secondary">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {posts.map((p, i) => (
            <Card key={i} className="overflow-hidden p-0 border-none group">
              <div className="relative h-64 overflow-hidden">
                <Image src={p.img} alt={p.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-8">
                <div className="flex items-center gap-4 text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {p.date}</span>
                  <span className="flex items-center gap-1"><User className="w-3 h-3" /> {p.author}</span>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-700 transition-colors">{p.title}</h3>
                <p className="text-slate-600 mb-8 leading-relaxed">{p.excerpt}</p>
                <Link href="#" className="font-bold text-blue-700 inline-flex items-center gap-2 group/link">
                  Read Full Article <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-center text-white">
           <h2 className="text-3xl font-bold mb-6">Never miss an update.</h2>
           <p className="text-slate-400 mb-10 max-w-xl mx-auto">Subscribe to our newsletter and get the latest digital growth strategies delivered to your inbox.</p>
           <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input type="email" placeholder="Email address" className="flex-1 p-4 rounded-xl bg-slate-800 border border-slate-700 outline-none focus:border-blue-500 transition-all" />
              <button className="btn-primary">Subscribe</button>
           </div>
        </div>
      </Section>
    </div>
  );
}
