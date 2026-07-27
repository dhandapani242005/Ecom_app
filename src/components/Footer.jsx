import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const { dealerInfo } = useApp();

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-indigo-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12 text-left">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-accent text-white flex items-center justify-center font-bold text-xl shadow-lg shadow-primary/20">
                {dealerInfo.logo}
              </span>
              <span className="font-extrabold text-xl tracking-tight text-white uppercase">
                {dealerInfo.name}
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-semibold">
              We specialize in offering high-performance, certified pre-owned two-wheelers. Rigorous quality testing for your absolute peace of mind.
            </p>
            <div className="flex space-x-4 pt-2">
              {Object.entries(dealerInfo.socials).map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-slate-900 hover:bg-primary hover:text-white flex items-center justify-center transition-all duration-300 capitalize text-xs font-bold"
                >
                  {platform[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-extrabold text-xs mb-5 tracking-wider uppercase">Quick Navigation</h3>
            <ul className="space-y-3 text-xs font-bold">
              <li>
                <Link to="/" className="hover:text-primary transition-colors flex items-center">
                  Home <ArrowUpRight size={12} className="ml-1 opacity-50" />
                </Link>
              </li>
              <li>
                <Link to="/bikes" className="hover:text-primary transition-colors flex items-center">
                  Available Stock <ArrowUpRight size={12} className="ml-1 opacity-50" />
                </Link>
              </li>
              <li>
                <Link to="/compare" className="hover:text-primary transition-colors flex items-center">
                  Compare Specs <ArrowUpRight size={12} className="ml-1 opacity-50" />
                </Link>
              </li>
              <li>
                <Link to="/dealer-info" className="hover:text-primary transition-colors flex items-center">
                  Showroom Info <ArrowUpRight size={12} className="ml-1 opacity-50" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Showroom Working Hours */}
          <div>
            <h3 className="text-white font-extrabold text-xs mb-5 tracking-wider uppercase">Business Hours</h3>
            <ul className="space-y-3 text-xs font-semibold text-slate-400">
              {dealerInfo.workingHours.map((wh, idx) => (
                <li key={idx} className="flex justify-between border-b border-slate-900 pb-2">
                  <span>{wh.days}</span>
                  <span className="text-white font-extrabold">{wh.hours}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h3 className="text-white font-extrabold text-xs mb-5 tracking-wider uppercase">Contact Dealer</h3>
            <ul className="space-y-3.5 text-xs font-bold">
              <li className="flex items-start space-x-3">
                <MapPin className="text-primary mt-0.5 shrink-0" size={18} />
                <span className="text-slate-400 leading-tight font-semibold">{dealerInfo.address}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="text-primary shrink-0" size={18} />
                <a href={`tel:${dealerInfo.phone}`} className="hover:text-primary transition-colors font-extrabold text-white">
                  {dealerInfo.phone}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="text-primary shrink-0" size={18} />
                <a href={`mailto:${dealerInfo.email}`} className="hover:text-primary transition-colors text-slate-400 font-semibold">
                  {dealerInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="border-t border-slate-900 pt-8 mt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] text-slate-500 font-bold uppercase tracking-wider">
          <p>© {new Date().getFullYear()} {dealerInfo.name}. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0 items-center">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <span className="text-emerald-500 flex items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-2 animate-ping"></span>
              Firebase SDK Active
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
