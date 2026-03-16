import { Section, Card, Badge } from "@/components/UI";
import { ArrowRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Portfolio() {
  const categories = ["All", "Web Dev", "E-commerce", "Marketing"];
  
  const works = [
    { title: "TechFlow Landing", cat: "Web Dev", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80" },
    { title: "EcoShop Marketplace", cat: "E-commerce", img: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80" },
    { title: "SaaS Dashboard", cat: "Web Dev", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80" },
    { title: "Global Brand SEO", cat: "Marketing", img: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=800&q=80" },
    { title: "Luxe Fashion Store", cat: "E-commerce", img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80" },
    { title: "FitLife App Website", cat: "Web Dev", img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80" },
  ];

  return (
    <div className="pt-24">
      <Section>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge>Portfolio</Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-8">Our Proven <span className="text-blue-700">Results</span></h1>
          <p className="text-xl text-slate-600">A showcase of the digital transformations we've led for businesses across various industries.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(c => (
            <button key={c} className="px-6 py-2 rounded-full border border-slate-200 text-slate-600 font-bold hover:bg-blue-700 hover:text-white hover:border-blue-700 transition-all">
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {works.map((w, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6">
                <Image src={w.img} alt={w.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-blue-700/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white p-6 text-center">
                   <h3 className="text-xl font-bold mb-2">{w.title}</h3>
                   <p className="text-sm text-blue-100 mb-6">{w.cat}</p>
                   <div className="flex gap-4">
                     <button className="p-3 bg-white text-blue-700 rounded-full hover:scale-110 transition-transform">
                       <ExternalLink className="w-5 h-5" />
                     </button>
                   </div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-1">{w.title}</h3>
              <p className="text-slate-500 font-medium">{w.cat}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section background="secondary">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-100 text-center max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Want to see your project here?</h2>
          <p className="text-slate-600 mb-10 text-lg">Every great success story starts with a single conversation. Let's talk about your digital goals today.</p>
          <Link href="/contact" className="btn-primary inline-flex items-center gap-2 px-10">
            Tell us about your project <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </Section>
    </div>
  );
}
