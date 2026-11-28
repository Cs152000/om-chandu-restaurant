import React, { useState } from 'react';
import { ShoppingBag, UtensilsCrossed, Menu, X, ShieldCheck, LogOut } from 'lucide-react';

export default function Navbar({ cartCount, onOpenCart, isAdmin, onOpenAdminLogin, onLogoutAdmin }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Menu', href: '#menu' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact & Feedback', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-stone-950/95 backdrop-blur-md text-white border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
            <UtensilsCrossed className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="font-display text-xl sm:text-2xl font-bold tracking-wide text-white block leading-none">
              OM CHANDU
            </span>
            <span className="text-[11px] uppercase tracking-[0.25em] text-amber-400 font-semibold">
              Restaurant {isAdmin && '• ADMIN'}
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-stone-300 hover:text-amber-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          {isAdmin ? (
            <button
              onClick={onLogoutAdmin}
              className="inline-flex items-center gap-1.5 bg-rose-600/20 hover:bg-rose-600/30 border border-rose-500/40 text-rose-300 text-xs font-semibold px-3.5 py-2 rounded-full transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout Admin</span>
            </button>
          ) : (
            <button
              onClick={onOpenAdminLogin}
              className="inline-flex items-center gap-1.5 bg-stone-800 hover:bg-stone-700 border border-stone-700 text-stone-200 text-xs font-semibold px-3.5 py-2 rounded-full transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Admin</span>
            </button>
          )}

          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-stone-950 font-semibold px-4 py-2 rounded-full transition-all shadow-md cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="text-sm hidden sm:inline">Cart</span>
            <span className="bg-stone-950 text-amber-400 text-xs font-bold px-2 py-0.5 rounded-full">
              {cartCount}
            </span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-stone-300 hover:bg-stone-800"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-stone-900 border-b border-stone-800 px-4 pt-2 pb-5 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-base font-medium text-stone-200 hover:bg-stone-800 hover:text-amber-400"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}