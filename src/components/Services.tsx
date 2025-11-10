"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { staggerContainer, fadeInUp } from "@/styles/animations";

export default function Services() {
  const [expandedService, setExpandedService] = useState<number | null>(null);

  return (
    <section
      id="services"
      className="py-20 lg:py-32 bg-white relative overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-[#7030A0]/5 blur-3xl rounded-full" />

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
            Our <span className="text-[#7030A0]">Services</span>
          </h2>
          <p className="text-lg text-[#6B7280]">
            Comprehensive compliance solutions tailored to your industry&apos;s
            unique challenges and regulatory requirements.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.id}
                variants={fadeInUp}
                whileHover={{ y: -4 }}
                className="h-full"
              >
                <Card className="h-full hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-[#7030A0]/30 group">
                  <CardHeader>
                    <div className="w-14 h-14 bg-[#7030A0]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#7030A0]/20 transition-colors">
                      <IconComponent className="w-7 h-7 text-[#7030A0]" />
                    </div>
                    <CardTitle className="text-xl mb-2">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-[#6B7280]">
                      {service.shortDescription}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {/* Expandable details */}
                    {expandedService === index && (
                      <motion.ul
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="space-y-2 mb-4"
                      >
                        {service.features.slice(0, 4).map((feature, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-sm text-[#6B7280]"
                          >
                            <ArrowRight className="w-4 h-4 text-[#7030A0] flex-shrink-0 mt-0.5" />
                            <span>{feature.text}</span>
                          </li>
                        ))}
                      </motion.ul>
                    )}

                    <Button
                      variant="link"
                      onClick={() =>
                        setExpandedService(
                          expandedService === index ? null : index
                        )
                      }
                      className="p-0 h-auto text-[#7030A0] hover:text-[#7030A0]/80"
                    >
                      {expandedService === index ? "Show Less" : "Learn More"}
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
