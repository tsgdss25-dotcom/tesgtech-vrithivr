'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { icon: Facebook, href: 'https://www.facebook.com/Vrithimontessorischool/', label: 'Facebook' },
    { icon: Instagram, href: 'https://www.instagram.com/vrithi_montessori_school/', label: 'Instagram' },
    { icon: Youtube, href: 'https://www.youtube.com/channel/UCDJcj2W2Bz6SRjubTh4PTkQ?view_as=public', label: 'YouTube' },
  ];

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/admission', label: 'Admissions' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/contact', label: 'Contact Us' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-screen-xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* School Info */}
          <div className="space-y-4 md:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block">
              {/* Assuming a white version of the logo is available for dark backgrounds */}
              <Image src="/images/logo-white.png" alt="Vrithi Logo" width={120} height={50} className="h-12 w-auto" />
            </Link>
            <p className="text-gray-400 text-sm">
              Nurturing young minds with the Montessori philosophy to foster independence, creativity, and a lifelong love for learning.
            </p>
            <div className="flex space-x-4 pt-2">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-rose-400 transition-colors duration-300"
                >
                  <link.icon className="w-6 h-6" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-400 hover:text-white transition-colors duration-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-2 lg:col-span-2">
            <h3 className="text-lg font-semibold text-white mb-4">Contact Us</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 mt-1 flex-shrink-0 text-rose-400" />
                <span>No 2/451, Kamalam Salai, Manikandan Nagar, Nanmangalam, Chennai - 600129</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-rose-400" />
                <a href="tel:+917358388120" className="hover:text-white transition-colors duration-300">+91 73583 88120/73583 88124</a>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-rose-400" />
                <a href="mailto:vrithivr@gmail.com" className="hover:text-white transition-colors duration-300">vrithi@vrithivr.com/vrithivr@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Vrithi Montessori School. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
