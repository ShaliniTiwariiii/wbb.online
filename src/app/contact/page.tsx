import { Section, Card, Badge } from "@/components/UI";
import { Mail, Phone, MapPin, Send, MessageSquare } from "lucide-react";

export default function Contact() {
  return (
    <div className="pt-24">
      <Section>
        <div className="max-w-4xl">
          <Badge>Contact Us</Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-8 leading-tight">
            Let's Start a <span className="text-blue-700">Conversation</span>
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Ready to take your business to the next level? Whether you have a specific project in mind or just want to learn more about how we can help, we're here to listen.
          </p>
        </div>
      </Section>

      <Section background="secondary">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info Column */}
          <div className="lg:col-span-1 space-y-8">
            <h2 className="text-2xl font-bold text-slate-900">Get in Touch</h2>
            <p className="text-slate-600">Reach out to us via any of these channels. We typically respond within 24 hours.</p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-100">
                  <Mail className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Email</p>
                  <p className="text-slate-900 font-medium">hello@wbb.online</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-100">
                  <Phone className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Phone</p>
                  <p className="text-slate-900 font-medium">+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-100">
                  <MapPin className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Office</p>
                  <p className="text-slate-900 font-medium">123 Digital Way, Innovation Hub, Tech City</p>
                </div>
              </div>
            </div>

            <div className="p-8 bg-blue-700 rounded-2xl text-white">
              <MessageSquare className="w-10 h-10 mb-6 opacity-50" />
              <h3 className="text-xl font-bold mb-4">Direct Support?</h3>
              <p className="text-blue-100 mb-6 text-sm">Need immediate assistance? Our support team is available Mon-Fri, 9am - 6pm EST.</p>
              <button className="w-full bg-white text-blue-700 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors">
                Live Chat Now
              </button>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-2">
            <Card className="p-8 md:p-12">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe"
                      className="w-full p-4 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="john@example.com"
                      className="w-full p-4 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Interested Service</label>
                  <select className="w-full p-4 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all appearance-none bg-white">
                    <option>Website Development</option>
                    <option>E-commerce Solutions</option>
                    <option>Digital Marketing</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Project Details</label>
                  <textarea 
                    rows={6}
                    placeholder="Tell us about your project goals..."
                    className="w-full p-4 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                  ></textarea>
                </div>

                <button className="btn-primary w-full py-5 flex items-center justify-center gap-2 text-lg">
                   Send Message <Send className="w-5 h-5" />
                </button>
              </form>
            </Card>
          </div>
        </div>
      </Section>
    </div>
  );
}
