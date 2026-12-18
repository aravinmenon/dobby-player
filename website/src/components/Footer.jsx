import React from 'react';
import { Link } from 'react-router-dom';
import { Film, Sparkles, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0b0c0f] border-t border-zinc-900 mt-20 pt-12 pb-8 text-zinc-500 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h4 className="text-zinc-200 font-semibold mb-3 text-sm">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition">About StreamStar</a></li>
              <li><a href="#" className="hover:text-white transition">Careers</a></li>
              <li><a href="#" className="hover:text-white transition">Press Release</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-zinc-200 font-semibold mb-3 text-sm">View Free Content</h4>
            <ul className="space-y-2">
              <li><Link to="/movies" className="hover:text-white transition">Trending Movies</Link></li>
              <li><Link to="/series" className="hover:text-white transition">Original Series</Link></li>
              <li><Link to="/sports" className="hover:text-white transition">Live Sports Streams</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-zinc-200 font-semibold mb-3 text-sm">Help & Legal</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition">Terms of Use</a></li>
              <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-zinc-200 font-semibold mb-3 text-sm">Connect With Us</h4>
            <p className="text-zinc-400 mb-3 leading-relaxed">
              Experience non-stop movies, series, and live sports at zero cost.
            </p>
            <div className="flex space-x-3">
              <span className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-300">
                ★
              </span>
              <span className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-300">
                ▶
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-zinc-900 pt-6 flex flex-col md:flex-row items-center justify-between text-zinc-500">
          <p>© 2026 StreamStar OTT Platform. Built with React & Node.js MySQL backend.</p>
          <div className="flex items-center space-x-2 mt-4 md:mt-0 text-zinc-400">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
            <span>for seamless high-performance streaming</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
