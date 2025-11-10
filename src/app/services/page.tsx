"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { services } from "@/data/services";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { staggerContainer, fadeInUp } from "@/styles/animations";

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Page Header */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 bg-gradient-to-b from-[#7030A0]/5 to-transparent">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl mx-auto text-center"
          >
            {/* Breadcrumb */}
            <motion.div variants={fadeInUp} className="mb-6">
              <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                <Link
                  href="/"
                  className="hover:text-[#7030A0] transition-colors"
                >
                  Home
                </Link>
                <span>/</span>
                <span className="text-[#7030A0]">Services</span>
              </div>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={fadeInUp}
              className="text-4xl lg:text-5xl font-bold mb-6"
            >
              Our <span className="text-[#7030A0]">Services</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              variants={fadeInUp}
              className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto"
            >
              Comprehensive compliance solutions tailored to your
              industry&apos;s unique challenges and regulatory requirements.
            </motion.p>

            {/* Decorative element */}
            <motion.div
              variants={fadeInUp}
              className="mt-8 flex justify-center"
            >
              <div className="w-20 h-1 bg-[#7030A0] rounded-full" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Sections */}
      {services.map((service, index) => {
        const IconComponent = service.icon;
        const isEven = index % 2 === 0;

        return (
          <section
            key={service.id}
            id={service.id}
            className={cn(
              "py-16 lg:py-24 scroll-mt-20",
              isEven ? "bg-white" : "bg-gray-50"
            )}
          >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
              >
                {/* Icon + Title Row */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#7030A0] to-[#7030A0]/70 flex items-center justify-center flex-shrink-0">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h2 className="text-3xl lg:text-4xl font-bold text-[#181C20]">
                      {service.title}
                    </h2>
                    <div className="w-20 h-1 bg-[#7030A0] rounded-full mt-2" />
                  </div>
                </div>

                {/* Description */}
                <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                  {service.fullDescription}
                </p>

                {/* Features Grid */}
                <div className="grid md:grid-cols-2 gap-4">
                  {service.features.map((feature, featureIndex) => (
                    <motion.div
                      key={featureIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: featureIndex * 0.05 }}
                      className="flex items-start gap-3 p-4 rounded-lg bg-white border border-gray-200 hover:border-[#7030A0]/30 hover:shadow-md transition-all group"
                    >
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#7030A0]/10 flex items-center justify-center group-hover:bg-[#7030A0]/20 transition-colors">
                        <Check className="w-4 h-4 text-[#7030A0]" />
                      </div>
                      <p className="text-gray-700 font-medium flex-1">
                        {feature.text}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Decorative elements */}
            {index % 3 === 0 && (
              <div className="absolute right-0 top-1/4 w-64 h-64 bg-[#7030A0]/5 rounded-full blur-3xl -z-10" />
            )}
          </section>
        );
      })}

      <Footer />
    </div>
  );
}

// Helper function for className concatenation
function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
