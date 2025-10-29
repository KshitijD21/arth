"use client";

import React from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { industries } from "@/data/industries";
import { staggerContainer, fadeInUp } from "@/styles/animations";

export default function Industries() {
  return (
    <section id="industries" className="py-20 lg:py-32 bg-[#F5F6FA] relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#181C20] mb-6">
            Industries We <span className="text-[#34D399]">Serve</span>
          </h2>
          <p className="text-lg text-[#6B7280]">
            Specialized compliance expertise across diverse sectors and
            regulatory landscapes.
          </p>
        </motion.div>

        {/* Industries Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6"
        >
          {industries.map((industry) => {
            // Dynamically get icon component
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const IconComponent =
              (Icons as any)[
                industry.icon
                  .split("-")
                  .map((word: string, i: number) =>
                    i === 0
                      ? word.charAt(0).toUpperCase() + word.slice(1)
                      : word.charAt(0).toUpperCase() + word.slice(1)
                  )
                  .join("")
              ] || Icons.Circle;

            return (
              <motion.div
                key={industry.id}
                variants={fadeInUp}
                whileHover={{ y: -8, scale: 1.05 }}
                className="flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group border-2 border-transparent hover:border-[#34D399]/30"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-16 h-16 rounded-full bg-[#34D399]/10 flex items-center justify-center mb-4 group-hover:bg-[#34D399]/20 transition-colors"
                >
                  <IconComponent className="w-8 h-8 text-[#34D399]" />
                </motion.div>
                <h3 className="text-sm font-semibold text-[#181C20] group-hover:text-[#34D399] transition-colors">
                  {industry.name}
                </h3>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
