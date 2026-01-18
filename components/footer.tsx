'use client';
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <footer className="text-gray-600 body-font">
      <div className="container px-5 py-24 mx-auto">
        <div className="flex flex-wrap md:text-left text-center -mb-10 -mx-4">
          {/* Brand Section */}
          <div className="lg:w-1/4 md:w-1/2 w-full px-4 mb-10">
            <Link href={'/'} className="flex title-font font-medium items-center md:justify-start justify-center text-gray-900 mb-4">
              <Image src={'/logo.png'} alt="Jaivik" width={50} height={50} className="rounded-full" />
              <span className="ml-3 text-xl">Citizen Jaivik</span>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed">
              One Stop solution for all vegetables needs. Fresh, organic, and delivered to your doorstep.
            </p>
          </div>

          {/* Vegetables Section */}
          <div className="lg:w-1/4 md:w-1/2 w-full px-4 mb-10">
            <h2 className="title-font font-medium text-gray-900 tracking-widest text-sm mb-3 uppercase">
              Vegetables
            </h2>
            <nav className="list-none space-y-2">
              <li>
                <Link href={'/Products'} className="text-gray-600 hover:text-green-600 transition-colors">
                  All Vegetables
                </Link>
              </li>
              <li>
                <Link href={'/Products'} className="text-gray-600 hover:text-green-600 transition-colors">
                  Fresh Arrivals
                </Link>
              </li>
              <li>
                <Link href={'/Products'} className="text-gray-600 hover:text-green-600 transition-colors">
                  Featured Products
                </Link>
              </li>
              <li>
                <Link href={'/Products'} className="text-gray-600 hover:text-green-600 transition-colors">
                  Seasonal Vegetables
                </Link>
              </li>
            </nav>
          </div>

          {/* Quick Links Section */}
          <div className="lg:w-1/4 md:w-1/2 w-full px-4 mb-10">
            <h2 className="title-font font-medium text-gray-900 tracking-widest text-sm mb-3 uppercase">
              Quick Links
            </h2>
            <nav className="list-none space-y-2">
              <li>
                <Link href={'/about'} className="text-gray-600 hover:text-green-600 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href={'/blog'} className="text-gray-600 hover:text-green-600 transition-colors">
                  Blogs
                </Link>
              </li>
              <li>
                <Link href={'/contact'} className="text-gray-600 hover:text-green-600 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href={'/Privacy'} className="text-gray-600 hover:text-green-600 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href={'/dashbord'} className="text-gray-600 hover:text-green-600 transition-colors">
                  Dashboard
                </Link>
              </li>
            </nav>
          </div>

          {/* Contact & Address Section */}
          <div className="lg:w-1/4 md:w-1/2 w-full px-4 mb-10">
            <h2 className="title-font font-medium text-gray-900 tracking-widest text-sm mb-3 uppercase">
              Contact & Address
            </h2>
            <div className="text-gray-600 space-y-3">
              <div className="flex items-start md:justify-start justify-center">
                <svg className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <span className="text-sm leading-relaxed text-left">
                  H/o Shanti Devi Nivas <br/>Citizen Savings & Credit Cooperative Socity<br />
                  Patna, Bihar, India<br />
                  PIN: 800002
                </span>
              </div>
              <div className="flex items-center md:justify-start justify-center">
                <svg className="w-5 h-5 mr-2 flex-shrink-0" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
                <a href="mailto:Jaivik@citizenagriculture.in" className="text-sm hover:text-green-600 transition-colors">
                  Jaivik@citizenagriculture.in
                </a>
              </div>
              <div className="flex items-center md:justify-start justify-center">
                <svg className="w-5 h-5 mr-2 flex-shrink-0" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"></path>
                </svg>
                <a href="tel:+919876543210" className="text-sm hover:text-green-600 transition-colors">
                  +91 98765 43210
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-100 border-t border-gray-200">
        <div className="container mx-auto py-4 px-5 flex flex-wrap flex-col sm:flex-row items-center">
          <p className="text-gray-500 text-sm text-center sm:text-left">
            © 2026 Citizen Jaivik. All rights reserved.
            <br className="sm:hidden" />
            <span className="sm:ml-1">Powered by </span>
            <Link 
              href="https://www.citizencooperative.in" 
              rel="noopener noreferrer" 
              className="text-green-600 hover:text-green-700 font-medium" 
              target="_blank"
            >
              Citizen Cooperative
            </Link>
            <br className="sm:hidden" />
            <span className="sm:ml-1">Developed by </span>
            <Link 
              href="https://www.github.com/var6" 
              rel="noopener noreferrer" 
              className="text-green-600 hover:text-green-700 font-medium" 
              target="_blank"
            >
              @Rishabh Ranjan
            </Link>
          </p>
          
          {/* Social Media Links */}
         <span className="inline-flex sm:ml-auto sm:mt-0 mt-4 justify-center sm:justify-start gap-3">
  <Link href='https://www.facebook.com/Citizenagriculture' className="hover:opacity-80 transition-opacity">
    <svg fill="#1877F2" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-5 h-5" viewBox="0 0 24 24">
      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path>
    </svg>
  </Link>
  
  <Link href='https://x.com/citizenjaivik' className="hover:opacity-80 transition-opacity">
    <svg fill="#000000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-5 h-5" viewBox="0 0 24 24">
      <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path>
    </svg>
  </Link>
  
  <Link href='https://www.instagram.com/citizenjaivik' className="hover:opacity-80 transition-opacity">
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
      <defs>
        <linearGradient id="instagram-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" style={{stopColor: '#F58529'}} />
          <stop offset="25%" style={{stopColor: '#DD2A7B'}} />
          <stop offset="50%" style={{stopColor: '#8134AF'}} />
          <stop offset="100%" style={{stopColor: '#515BD4'}} />
        </linearGradient>
      </defs>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" stroke="url(#instagram-gradient)" strokeWidth="2" fill="none"/>
      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01" stroke="url(#instagram-gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </Link>
  
  <Link href='https://www.linkedin.com/in/citizenjaivik' className="hover:opacity-80 transition-opacity">
    <svg fill="#0A66C2" stroke="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0" className="w-5 h-5" viewBox="0 0 24 24">
      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"></path>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  </Link>
</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;