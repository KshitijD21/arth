"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { clients } from "@/data/clients";
import { staggerContainer, fadeInUp } from "@/styles/animations";

export default function ClientsGrid() {
  return (
    <section
      id="clients"
      className="py-20 lg:py-32 bg-white relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-[#7030A0]/5 blur-3xl rounded-full" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#181C20] mb-6">
            Trusted by{" "}
            <span className="text-[#7030A0]">Leading Organizations</span>
          </h2>
          <p className="text-lg text-[#6B7280]">
            Join hundreds of companies that rely on Arth Compliance Solutions
            for their regulatory needs.
          </p>
        </motion.div>

        {/* Clients Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6"
        >
          {clients.map((client) => (
            <motion.div
              key={client.id}
              variants={fadeInUp}
              whileHover={{ scale: 1.05 }}
              className="aspect-square bg-[#F5F6FA] rounded-xl flex items-center justify-center p-6 hover:bg-white hover:shadow-lg transition-all duration-300 group border-2 border-transparent hover:border-[#7030A0]/20 relative overflow-hidden"
            >
              {/* Shimmer effect */}
              <motion.div
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />

              <div className="relative z-10">
                <Image
                  src={client.logo}
                  alt={`${client.name} logo placeholder`}
                  width={120}
                  height={80}
                  className="w-full h-auto object-contain opacity-60 group-hover:opacity-100 transition-opacity"
                />
                <p className="text-xs text-center mt-2 text-[#6B7280] group-hover:text-[#7030A0] transition-colors font-medium">
                  {client.name}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile horizontal scroll version */}
        <div className="mt-12 lg:hidden">
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
            {clients.map((client) => (
              <div
                key={`mobile-${client.id}`}
                className="flex-shrink-0 w-40 aspect-square bg-[#F5F6FA] rounded-xl flex items-center justify-center p-4 snap-center"
              >
                <Image
                  src={client.logo}
                  alt={`${client.name} logo placeholder`}
                  width={100}
                  height={60}
                  className="w-full h-auto object-contain opacity-60"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
