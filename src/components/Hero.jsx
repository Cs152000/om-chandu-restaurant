import React from 'react';
import { ArrowRight, Clock, Award, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative bg-stone-950 text-white overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80"
          alt="OM CHANDU Restaurant Dining Ambience"
          className="w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/85 to-stone-950/40" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold tracking-wider uppercase mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            Culinary Heritage &amp; Modern Hospitality
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.12] mb-6">
            Welcome to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
              OM CHANDU Restaurant
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-stone-300 leading-relaxed mb-8">
            Savor handcrafted royal Indian delicacies, smoky tandoori platters, and aromatic dum biryanis prepared fresh with heirloom spices.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-12">
            <a
              href="#menu"
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold px-7 py-3.5 rounded-full transition-all shadow-lg shadow-amber-500/25"
            >
              Explore Menu &amp; Order
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold px-7 py-3.5 rounded-full transition-all"
            >
              Book / Contact Us
            </a>
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-8 border-t border-stone-800/80">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-white">Open Daily</p>
                <p className="text-xs text-stone-400">11:30 AM – 11:30 PM</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Award className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-white">100% Fresh</p>
                <p className="text-xs text-stone-400">Separate Veg &amp; Non-Veg Prep</p>
              </div>
            </div>
            <div className="col-span-2 sm:col-span-1 flex items-start gap-3">
              <span className="text-amber-400 font-bold text-lg leading-none">4.9★</span>
              <div>
                <p className="text-sm font-semibold text-white">Loved by Diners</p>
                <p className="text-xs text-stone-400">2,500+ Happy Guests</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
