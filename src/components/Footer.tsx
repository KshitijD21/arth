"use client";

import React from "react";
import { Mail, Phone, Linkedin, Twitter, Facebook } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { name: "About Us", href: "#about" },
      { name: "Services", href: "#services" },
      { name: "Industries", href: "#industries" },
      { name: "Clients", href: "#clients" },
    ],
    services: [
      { name: "Regulatory Compliance", href: "#services" },
      { name: "Risk Assessment", href: "#services" },
      { name: "Audit & Assurance", href: "#services" },
      { name: "Strategic Advisory", href: "#services" },
    ],
    legal: [
      { name: "Privacy Policy", href: "#" },
      { name: "Terms of Service", href: "#" },
      { name: "Cookie Policy", href: "#" },
      { name: "Disclaimer", href: "#" },
    ],
  };

  const socialLinks = [
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Facebook, href: "#", label: "Facebook" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#181C20] text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#34D399] to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-4">
              <span className="text-[#34D399]">Arth</span> Compliance
            </h3>
            <p className="text-gray-400 mb-6 max-w-md">
              Empowering organizations with world-class compliance solutions
              that transform regulatory challenges into opportunities for growth
              and success.
            </p>

            {/* Contact Quick Links */}
            <div className="space-y-3">
              <a
                href="mailto:info@arthcompliance.in"
                className="flex items-center gap-3 text-gray-400 hover:text-[#34D399] transition-colors group"
              >
                <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>info@arthcompliance.in</span>
              </a>
              <a
                href="tel:+918369358917"
                className="flex items-center gap-3 text-gray-400 hover:text-[#34D399] transition-colors group"
              >
                <Phone className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>+91 8369358917</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center hover:bg-[#34D399]/20 hover:text-[#34D399] transition-all"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-gray-400 hover:text-[#34D399] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Services</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-gray-400 hover:text-[#34D399] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Legal</h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-[#34D399] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/10 mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>© {currentYear} Arth Compliance Solutions. All rights reserved.</p>
          <p className="text-center md:text-right">
            Designed with excellence for regulatory compliance
          </p>
        </div>
      </div>

      {/* SEO Keywords - Visually Hidden */}
      <div className="sr-only" aria-hidden="true">
        compliance consulting, regulatory compliance, risk management,
        compliance solutions, audit services, compliance framework, regulatory
        advisory, business compliance, compliance experts, india compliance,
        mumbai compliance consultants, compliance training, regulatory
        requirements, compliance assessment, compliance audit, risk assessment,
        compliance strategy, regulatory expertise, compliance consulting
        services
      </div>
    </footer>
  );
}
