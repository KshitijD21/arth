"use client";

import React from "react";
import { motion } from "framer-motion";
import { Shield, Users, Target, Zap, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { staggerContainer, fadeInUp } from "@/styles/animations";

const features = [
  {
    icon: Shield,
    title: "Regulatory Excellence",
    description:
      "Deep expertise across multiple regulatory frameworks ensuring comprehensive compliance coverage.",
  },
  {
    icon: Users,
    title: "Expert Team",
    description:
      "Industry veterans with decades of combined experience in compliance and risk management.",
  },
  {
    icon: Target,
    title: "Tailored Solutions",
    description:
      "Customized compliance strategies designed specifically for your industry and business needs.",
  },
  {
    icon: Zap,
    title: "Rapid Implementation",
    description:
      "Efficient deployment of compliance frameworks without disrupting your business operations.",
  },
  {
    icon: Award,
    title: "Proven Track Record",
    description:
      "Successfully guided hundreds of organizations through complex regulatory landscapes.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#181C20] mb-6">
            Why Choose <span className="text-[#7030A0]">Arth Compliance</span>
          </h2>
          <p className="text-lg text-[#6B7280]">
            We combine deep regulatory expertise with innovative solutions to
            deliver compliance excellence that drives business success.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              whileHover={{
                y: -8,
                transition: { duration: 0.3 },
              }}
              className="h-full"
            >
              <Card className="h-full bg-white hover:shadow-xl transition-all duration-300 group border-2 border-transparent hover:border-[#7030A0]/20">
                <CardContent className="p-6 flex flex-col items-center text-center h-full">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="mb-4 p-4 bg-[#7030A0]/10 rounded-xl group-hover:bg-[#7030A0]/20 transition-colors"
                  >
                    <feature.icon className="w-8 h-8 text-[#7030A0]" />
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-[#181C20] mb-3">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[#6B7280] leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Animated border bottom */}
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.6 }}
                    className="mt-auto pt-4 w-full"
                  >
                    <div className="h-1 bg-gradient-to-r from-[#7030A0]/0 via-[#7030A0] to-[#7030A0]/0 rounded-full" />
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-20"
        >
          {[
            { value: "500+", label: "Clients Served" },
            { value: "15+", label: "Years Experience" },
            { value: "98%", label: "Success Rate" },
            { value: "24/7", label: "Support Available" },
          ].map((stat, index) => (
            <motion.div key={index} variants={fadeInUp} className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-[#7030A0] mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-[#6B7280] font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
