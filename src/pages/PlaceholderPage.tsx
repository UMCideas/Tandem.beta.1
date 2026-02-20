import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Construction } from 'lucide-react';

export default function PlaceholderPage() {
  const { type } = useParams();
  const title = type ? type.charAt(0).toUpperCase() + type.slice(1).replace('-', ' ') : 'Page';

  return (
    <div className="min-h-screen bg-background-dark text-white font-sans flex flex-col">
      <Navbar />
      <main className="flex-grow flex flex-col items-center justify-center p-6 text-center">
        <div className="w-24 h-24 bg-surface-dark rounded-full flex items-center justify-center mb-6 border border-white/10 shadow-[0_0_30px_-10px_rgba(229,9,20,0.5)]">
          <Construction className="w-10 h-10 text-primary" />
        </div>
        <h1 className="text-4xl font-bold mb-4">{title}</h1>
        <p className="text-gray-400 max-w-md mb-8">
          This page is currently under development. Check back soon for the ultimate {title.toLowerCase()} experience.
        </p>
        <Link to="/">
          <button className="bg-primary hover:bg-primary-hover text-white px-8 py-3 rounded font-bold transition-all">
            Return Home
          </button>
        </Link>
      </main>
      <Footer />
    </div>
  );
}
