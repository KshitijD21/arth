"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FileCheck,
  Scale,
  ShieldCheck,
  TrendingUp,
  Users2,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { staggerContainer, fadeInUp } from "@/styles/animations";

const services = [
  {
    icon: FileCheck,
    title: "Regulatory Compliance",
    description:
      "Comprehensive compliance management across all applicable regulations and standards.",
    details: [
      "Regulatory gap analysis",
      "Policy development and implementation",
      "Ongoing compliance monitoring",
      "Regulatory reporting assistance",
    ],
  },
  {
    icon: Scale,
    title: "Risk Assessment",
    description:
      "Identify, evaluate, and mitigate compliance risks before they impact your business.",
    details: [
      "Enterprise risk assessment",
      "Control effectiveness testing",
      "Risk mitigation strategies",
      "Continuous risk monitoring",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Audit & Assurance",
    description:
      "Independent audits ensuring your compliance programs meet the highest standards.",
    details: [
      "Internal compliance audits",
      "Third-party audit support",
      "Audit remediation planning",
      "Quality assurance reviews",
    ],
  },
  {
    icon: TrendingUp,
    title: "Strategic Advisory",
    description:
      "Strategic guidance to align compliance with business objectives and growth.",
    details: [
      "Compliance strategy development",
      "Board and executive consulting",
      "M&A compliance due diligence",
      "Regulatory change management",
    ],
  },
  {
    icon: Users2,
    title: "Training & Development",
    description:
      "Empowering your team with compliance knowledge and best practices.",
    details: [
      "Custom training programs",
      "Workshops and seminars",
      "E-learning modules",
      "Compliance certification support",
    ],
  },
  {
    icon: BookOpen,
    title: "Documentation & Reporting",
    description:
      "Comprehensive documentation to demonstrate compliance and facilitate audits.",
    details: [
      "Compliance documentation",
      "Regulatory filing assistance",
      "Management reporting",
      "Dashboard and metrics",
    ],
  },
];

export default function Services() {
  const [expandedService, setExpandedService] = useState<number | null>(null);

  return (
    <section
      id="services"
      className="py-20 lg:py-32 bg-white relative overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-[#34D399]/5 blur-3xl rounded-full" />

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
            Our <span className="text-[#34D399]">Services</span>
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
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              whileHover={{ y: -4 }}
              className="h-full"
            >
              <Card className="h-full hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-[#34D399]/30 group">
                <CardHeader>
                  <div className="w-14 h-14 bg-[#34D399]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#34D399]/20 transition-colors">
                    <service.icon className="w-7 h-7 text-[#34D399]" />
                  </div>
                  <CardTitle className="text-xl mb-2">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-[#6B7280]">
                    {service.description}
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
                      {service.details.map((detail, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-sm text-[#6B7280]"
                        >
                          <ArrowRight className="w-4 h-4 text-[#34D399] flex-shrink-0 mt-0.5" />
                          <span>{detail}</span>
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
                    className="p-0 h-auto text-[#34D399] hover:text-[#10B981]"
                  >
                    {expandedService === index ? "Show Less" : "Learn More"}
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
