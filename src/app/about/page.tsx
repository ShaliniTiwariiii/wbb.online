import { Section, Card, Badge } from "@/components/UI";
import Image from "next/image";
import { Users, Target, Rocket, Heart } from "lucide-react";

export default function About() {
  const values = [
    { title: "Client Focus", desc: "Your success is our primary metric. We tailor every solution to your unique business needs.", icon: <Users className="w-6 h-6 text-blue-600" /> },
    { title: "Innovation", desc: "We stay ahead of the curve, using the latest technologies to give you a competitive edge.", icon: <Rocket className="w-6 h-6 text-blue-600" /> },
    { title: "Integrity", desc: "Transparent communication and honest advice are the foundations of our partnerships.", icon: <Target className="w-6 h-6 text-blue-600" /> },
    { title: "Passion", desc: "We love what we do, and that passion reflects in the quality and detail of our work.", icon: <Heart className="w-6 h-6 text-blue-600" /> },
  ];

  return (
    <div className="pt-24">
      <Section>
        <div className="max-w-4xl">
          <Badge>Our Story</Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-8 leading-tight">
            Empowering Businesses to <span className="text-blue-700">Thrive</span> in the Digital Era
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed mb-8">
            WBB.online was founded with a simple mission: to bridge the gap between businesses and the digital world. We believe that every company, regardless of size, deserves a premium online presence that works as hard as they do.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Based in Innovation Hub, our team of designers, developers, and strategists work collaboratively to transform your business goals into digital reality. We don't just build websites; we build growth engines.
          </p>
        </div>
      </Section>

      <Section background="secondary">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge>Our Values</Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">What Drives Us</h2>
          <p className="text-slate-600">Our core values guide every decision we make and every project we undertake.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v, i) => (
            <Card key={i} className="text-center">
              <div className="bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-6">
                {v.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{v.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{v.desc}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <Badge>Who We Are</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">Experienced, Approachable, and Technical.</h2>
            <p className="text-slate-600 mb-6 font-medium"> We're not just property agents, we're advisors, analysts, and on-ground experts who know the digital landscape inside out.</p>
            <p className="text-slate-600 leading-relaxed mb-8">
              Our team combines decades of experience with a data-backed approach to help you find the right digital strategy, the right technology, and the right results, every single time.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-4xl font-bold text-blue-700 mb-2">10+</p>
                <p className="text-slate-500 font-bold uppercase text-xs tracking-widest">Years Experience</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-blue-700 mb-2">250+</p>
                <p className="text-slate-500 font-bold uppercase text-xs tracking-widest">Projects Done</p>
              </div>
            </div>
          </div>
          <div className="relative">
             <div className="aspect-square bg-blue-100 rounded-3xl rotate-3 absolute inset-0" />
             <Image 
               src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" 
               alt="Team working" 
               width={800}
               height={800}
               className="relative z-10 rounded-3xl aspect-square object-cover -rotate-3 transition-transform hover:rotate-0 duration-500 shadow-2xl"
             />
          </div>
        </div>
      </Section>
    </div>
  );
}
