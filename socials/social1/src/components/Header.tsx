import React, { useState } from 'react';
import { MenuIcon, XIcon } from 'lucide-react';
interface HeaderProps {
  scrolled: boolean;
}
export function Header({ scrolled }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <>
      <header
        className={`fixed top-0 w-full h-14 z-50 transition-all duration-150 border-b border-border-subtle flex items-center px-4 md:px-6
          ${scrolled ? 'bg-surface-secondary/80 backdrop-blur-md' : 'bg-surface-secondary'}
        `}>

        <div className="flex items-center justify-between w-full max-w-7xl mx-auto">
          {/* Logo */}
          <div className="flex items-baseline gap-2 cursor-pointer">
            <h1 className="font-heading font-bold text-xl text-txt-primary tracking-tight">
              NE<span className="text-accent">X</span>US
            </h1>
            <span className="text-txt-muted text-[10px] tracking-[0.2em] font-medium uppercase">
              Market
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <a
              href="#"
              className="text-sm font-subheading text-txt-secondary hover:text-txt-primary transition-colors">

              Login
            </a>
            <a
              href="#"
              className="text-sm font-subheading text-txt-secondary hover:text-txt-primary transition-colors">

              Contact
            </a>
            <div className="h-4 w-[1px] bg-border-subtle mx-2"></div>
            <button className="text-xs font-semibold text-accent border border-accent/30 hover:border-accent hover:bg-accent/10 px-4 py-1.5 rounded-sm transition-all duration-150">
              Sign Up
            </button>
            <button className="text-xs font-semibold bg-accent text-surface-primary hover:bg-accent-hover px-4 py-1.5 rounded-sm transition-all duration-150">
              Become a Supplier
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-txt-secondary hover:text-txt-primary"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>

            {mobileMenuOpen ? <XIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen &&
      <div className="fixed inset-0 top-14 z-40 bg-surface-primary border-t border-border-subtle animate-fade-in md:hidden flex flex-col p-4 gap-4">
          <a
          href="#"
          className="p-3 border-b border-border-subtle text-sm font-subheading text-txt-primary">

            Login
          </a>
          <a
          href="#"
          className="p-3 border-b border-border-subtle text-sm font-subheading text-txt-primary">

            Contact
          </a>
          <button className="mt-4 w-full text-sm font-semibold text-accent border border-accent/30 px-4 py-3 rounded-sm">
            Sign Up
          </button>
          <button className="w-full text-sm font-semibold bg-accent text-surface-primary px-4 py-3 rounded-sm">
            Become a Supplier
          </button>
        </div>
      }
    </>);

}