import { Facebook, Instagram, Twitter, Youtube, Globe } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-6 opacity-80">
            <Logo className="scale-90 origin-left" />
          </div>
          <div className="flex gap-6 mb-8">
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Youtube className="w-5 h-5" /></a>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm text-gray-500">
          <ul className="space-y-3">
            <li><a href="#" className="hover:underline decoration-gray-500">Audio Description</a></li>
            <li><a href="#" className="hover:underline decoration-gray-500">Investor Relations</a></li>
            <li><a href="#" className="hover:underline decoration-gray-500">Legal Notices</a></li>
          </ul>
          <ul className="space-y-3">
            <li><a href="#" className="hover:underline decoration-gray-500">Help Center</a></li>
            <li><a href="#" className="hover:underline decoration-gray-500">Jobs</a></li>
            <li><a href="#" className="hover:underline decoration-gray-500">Cookie Preferences</a></li>
          </ul>
          <ul className="space-y-3">
            <li><a href="#" className="hover:underline decoration-gray-500">Gift Cards</a></li>
            <li><a href="#" className="hover:underline decoration-gray-500">Terms of Use</a></li>
            <li><a href="#" className="hover:underline decoration-gray-500">Corporate Information</a></li>
          </ul>
          <ul className="space-y-3">
            <li><a href="#" className="hover:underline decoration-gray-500">Media Center</a></li>
            <li><a href="#" className="hover:underline decoration-gray-500">Privacy</a></li>
            <li><a href="#" className="hover:underline decoration-gray-500">Contact Us</a></li>
          </ul>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <button className="border border-gray-600 text-gray-400 hover:text-white hover:border-white px-4 py-2 text-sm transition-colors inline-flex items-center gap-2 rounded">
            <Globe className="w-4 h-4" />
            English
          </button>
          <p className="text-gray-600 text-xs">© 2026 Tandem TV, Inc.</p>
        </div>
      </div>
    </footer>
  );
}
