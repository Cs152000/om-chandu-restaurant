import React from 'react';
import { UtensilsCrossed } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-950 text-stone-400 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-stone-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-stone-950">
              <UtensilsCrossed className="w-5 h-5" />
            </div>
            <div>
              <span className="font-display text-xl font-bold text-white block">
                OM CHANDU Restaurant
              </span>
              <span className="text-xs text-stone-400">
                Crafted with Tradition &amp; Love
              </span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <a href="#home" className="hover:text-amber-400 transition-colors">Home</a>
            <a href="#menu" className="hover:text-amber-400 transition-colors">Menu</a>
            <a href="#reviews" className="hover:text-amber-400 transition-colors">Reviews</a>
            <a href="#contact" className="hover:text-amber-400 transition-colors">Contact &amp; Feedback</a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© {currentYear} OM CHANDU Restaurant. All Rights Reserved.</p>
          <p>Designed for Authentic Dining &amp; Seamless Online Ordering</p>
        </div>
      </div>
    </footer>
  );
}
