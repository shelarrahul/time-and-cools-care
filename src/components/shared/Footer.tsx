import { Wind, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-blue-600 p-2 rounded-xl">
                <Wind className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-bold text-white text-sm">Time and Cools Care</div>
                <div className="text-xs text-blue-400">AC Repair & AMC Services</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Professional AC repair, installation, and Annual Maintenance Contract services across India. Trusted by 10,000+ customers.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="bg-green-600 hover:bg-green-700 p-2 rounded-lg transition-colors">
                <MessageCircle className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[['home','Home'],['services','Services'],['amc-plans','AMC Plans'],['book-service','Book Service'],['about','About Us'],['contact','Contact']].map(([page, label]) => (
                <li key={page}>
                  <button onClick={() => onNavigate(page)} className="text-gray-400 hover:text-blue-400 text-sm transition-colors">{label}</button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white mb-4">Our Services</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>AC Installation</li>
              <li>AC Repair & Servicing</li>
              <li>Gas Refill (Recharge)</li>
              <li>AC Deep Cleaning</li>
              <li>PCB Board Repair</li>
              <li>AMC Plans (3M/6M/1Y)</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-sm text-gray-300">+91 98765 43210</div>
                  <div className="text-xs text-gray-500">Mon–Sat 8AM–8PM</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-300">support@timeandcools.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-300">Mumbai, Maharashtra, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm text-center">© 2025 Time and Cools Care. All rights reserved.</p>
          <div className="flex gap-4 text-sm text-gray-500">
            <span>Privacy Policy</span>
            <span>•</span>
            <span>Terms of Service</span>
            <span>•</span>
            <span>Refund Policy</span>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/919876543210?text=Hi, I need AC service."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl z-50 transition-all hover:scale-110"
        title="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </footer>
  );
}
