import Link from "next/link";
import Image from "next/image";
import { Globe, Github, Twitter, Linkedin, Facebook, Mail, Phone, MapPin, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand Info */}
        <div className="space-y-6">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.png" alt="WBB.online Logo" width={180} height={45} className="h-12 w-auto brightness-0 invert" />
          </Link>
          <p className="text-slate-400 leading-relaxed">
            We Bring Business Online. we specialize in creating high-performance digital solutions that drive growth and establishes your brand's authority.
          </p>
          <div className="flex gap-4">
            <a href="https://www.instagram.com/wbb.online/" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-800 rounded-full hover:bg-blue-600 hover:text-white transition-all">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/company/wbb-online/" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-800 rounded-full hover:bg-blue-600 hover:text-white transition-all">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="https://www.facebook.com/profile.php?id=61580656718095" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-800 rounded-full hover:bg-blue-600 hover:text-white transition-all">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-bold mb-6">Quick Links</h3>
          <ul className="space-y-4">
            <li><Link href="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
            <li><Link href="/services" className="hover:text-blue-400 transition-colors">Services</Link></li>
            <li><Link href="/portfolio" className="hover:text-blue-400 transition-colors">Portfolio</Link></li>
            <li><Link href="/blog" className="hover:text-blue-400 transition-colors">Blog</Link></li>
            <li><Link href="/contact" className="hover:text-blue-400 transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-bold mb-6">Our Services</h3>
          <ul className="space-y-4">
            <li><Link href="/services" className="hover:text-blue-400 transition-colors">Website Development</Link></li>
            <li><Link href="/services" className="hover:text-blue-400 transition-colors">E-commerce Solutions</Link></li>
            <li><Link href="/services" className="hover:text-blue-400 transition-colors">Digital Marketing</Link></li>
            <li><Link href="/services" className="hover:text-blue-400 transition-colors">SEO Optimization</Link></li>
            <li><Link href="/services" className="hover:text-blue-400 transition-colors">Brand Identity</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-bold mb-6">Contact Us</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-blue-500 shrink-0" />
              <span>wbbonline07@gmail.com</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-blue-500 shrink-0" />
              <span>+91 89606 96450</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-blue-500 shrink-0" />
              <span>Lucknow, Uttar Pradesh, India</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
        <p>© {new Date().getFullYear()} WBB.online. All rights reserved.</p>
      </div>
    </footer>
  );
}
