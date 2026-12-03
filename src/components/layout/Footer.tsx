import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { PERSONAL_CONFIG } from '../../data/config';
import { useProfile } from '../../context/ProfileContext';

export const Footer: React.FC = () => {
  const { openEditModal, content } = useProfile();
  const emailHref = content.email.startsWith('mailto:') 
    ? content.email 
    : `mailto:${content.email}`;

  return (
    <footer className="border-t border-[#E6E1DA] bg-[#EFECE5]/70 pt-14 pb-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#E6E1DA]">
          
          {/* Brand & Positioning */}
          <div className="md:col-span-6 space-y-3">
            <div className="inline-flex items-center gap-2.5">
              <button
                type="button"
                onClick={openEditModal}
                className="w-9 h-9 rounded-xl bg-[#F7F5F2] border border-[#E6E1DA] hover:border-[#B84A24] flex items-center justify-center shadow-xs overflow-hidden transition-all cursor-pointer focus:outline-none"
                aria-label="RK"
              >
                <img src="/rk-logo.jpg" alt="RK Logo" className="w-full h-full object-cover" />
              </button>
              <Link to="/" className="font-bold text-lg tracking-tight text-[#181816] hover:text-[#B84A24] transition-colors">
                {content.name}
              </Link>
            </div>
            <p className="text-xs font-semibold text-[#B84A24]">
              {content.role} · {PERSONAL_CONFIG.positioning}
            </p>
            <p className="text-sm text-[#524D49] max-w-md leading-relaxed font-normal">
              {content.supportingCopy}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-2.5">
            <h4 className="text-xs uppercase tracking-wider text-slate-400 font-bold">
              Navigation
            </h4>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600">
              <li>
                <Link to="/" className="hover:text-[#B84A24] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#B84A24] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/work" className="hover:text-[#B84A24] transition-colors">
                  Projects & Case Studies
                </Link>
              </li>
              <li>
                <Link to="/journey" className="hover:text-[#B84A24] transition-colors">
                  Journey
                </Link>
              </li>
              <li>
                <Link to="/resume" className="hover:text-[#B84A24] transition-colors">
                  Resume
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#B84A24] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect Links */}
          <div className="md:col-span-3 space-y-2.5">
            <h4 className="text-xs uppercase tracking-wider text-slate-400 font-bold">
              Connect
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
              <li>
                <a
                  href={PERSONAL_CONFIG.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#B84A24] transition-colors group"
                >
                  <Github className="w-4 h-4 text-slate-500 group-hover:text-[#B84A24]" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a
                  href={PERSONAL_CONFIG.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#B84A24] transition-colors group"
                >
                  <Linkedin className="w-4 h-4 text-slate-500 group-hover:text-[#B84A24]" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a
                  href={emailHref}
                  className="inline-flex items-center gap-2 hover:text-[#B84A24] transition-colors group"
                >
                  <Mail className="w-4 h-4 text-slate-500 group-hover:text-[#B84A24]" />
                  <span>Email</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© 2026 {PERSONAL_CONFIG.name}. All rights reserved.</p>
          <p className="text-slate-400 font-medium">
            AI × Product × Software
          </p>
        </div>
      </div>
    </footer>
  );
};
