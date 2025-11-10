"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle2, Target, Users, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  fadeInUp,
  slideInLeft,
  slideInRight,
  staggerContainer,
} from "@/styles/animations";

export default function AboutUs() {
  return (
    <section
      id="about"
      className="py-20 lg:py-32 bg-white relative overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute top-1/4 right-0 w-1/3 h-1/3 bg-[#7030A0]/5 blur-3xl rounded-full" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Who We Are */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideInLeft}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#181C20] mb-6">
              Who <span className="text-[#7030A0]">We Are</span>
            </h2>
            <div className="space-y-4 text-lg text-[#6B7280]">
              <p>
                Arth Compliance Solutions is a leading compliance consulting
                firm dedicated to helping organizations navigate the complex
                world of regulatory requirements with confidence and clarity.
              </p>
              <p>
                With over 15 years of combined experience, our team of
                compliance experts brings deep industry knowledge and a proven
                track record of delivering tailored solutions that drive
                business success while ensuring regulatory adherence.
              </p>
              <p>
                We believe compliance is not just about meeting
                requirements—it&apos;s about creating sustainable value and
                competitive advantage for your organization.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 mt-8">
              {[
                { icon: Users, label: "Expert Team", value: "50+" },
                { icon: Target, label: "Industries", value: "12+" },
              ].map((stat, index) => (
                <Card key={index} className="border-[#7030A0]/20">
                  <CardContent className="p-6 flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#7030A0]/10 rounded-lg flex items-center justify-center">
                      <stat.icon className="w-6 h-6 text-[#7030A0]" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-[#181C20]">
                        {stat.value}
                      </div>
                      <div className="text-sm text-[#6B7280]">{stat.label}</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideInRight}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/blank.png"
                alt="About Arth Compliance team placeholder"
                width={600}
                height={400}
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#181C20]/50 to-transparent" />
            </div>
          </motion.div>
        </div>

        {/* Mission & Vision */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 gap-8 mb-24"
        >
          <motion.div variants={fadeInUp}>
            <Card className="h-full bg-gradient-to-br from-[#7030A0]/10 to-transparent border-[#7030A0]/30">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-[#7030A0] rounded-xl flex items-center justify-center mb-6">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#181C20] mb-4">
                  Our Mission
                </h3>
                <p className="text-[#6B7280] leading-relaxed">
                  To empower organizations with world-class compliance solutions
                  that transform regulatory challenges into opportunities for
                  growth, innovation, and sustainable success.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <Card className="h-full bg-gradient-to-br from-[#7030A0]/10 to-transparent border-[#7030A0]/30">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-[#7030A0] rounded-xl flex items-center justify-center mb-6">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#181C20] mb-4">
                  Our Vision
                </h3>
                <p className="text-[#6B7280] leading-relaxed">
                  To be the most trusted compliance partner globally, recognized
                  for excellence, innovation, and unwavering commitment to our
                  clients&apos; success and regulatory integrity.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Our Approach */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-[#181C20] mb-6">
            Our <span className="text-[#7030A0]">Approach</span>
          </h2>
          <p className="text-lg text-[#6B7280] max-w-3xl mx-auto">
            We follow a structured, proven methodology to deliver compliance
            excellence.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="relative"
        >
          {/* Timeline line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-[#7030A0]/20" />

          <div className="space-y-12">
            {[
              {
                step: "01",
                title: "Assess & Analyze",
                description:
                  "Comprehensive evaluation of your current compliance landscape, identifying gaps and opportunities.",
              },
              {
                step: "02",
                title: "Design & Plan",
                description:
                  "Develop customized compliance frameworks and strategic roadmaps aligned with your business objectives.",
              },
              {
                step: "03",
                title: "Implement & Execute",
                description:
                  "Deploy compliance solutions with minimal disruption, ensuring seamless integration with existing processes.",
              },
              {
                step: "04",
                title: "Monitor & Optimize",
                description:
                  "Continuous monitoring, reporting, and optimization to maintain compliance excellence and adapt to changes.",
              },
            ].map((phase, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="relative grid lg:grid-cols-2 gap-8 items-center"
              >
                {index % 2 === 0 ? (
                  <>
                    <Card className="lg:ml-auto w-full lg:max-w-md hover:shadow-xl transition-shadow border-[#7030A0]/20">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="text-5xl font-bold text-[#7030A0]/20">
                            {phase.step}
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-[#181C20] mb-2 flex items-center gap-2">
                              <CheckCircle2 className="w-5 h-5 text-[#7030A0]" />
                              {phase.title}
                            </h3>
                            <p className="text-[#6B7280]">
                              {phase.description}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    <div className="hidden lg:block" />
                  </>
                ) : (
                  <>
                    <div className="hidden lg:block" />
                    <Card className="w-full lg:max-w-md hover:shadow-xl transition-shadow border-[#7030A0]/20">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="text-5xl font-bold text-[#7030A0]/20">
                            {phase.step}
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-[#181C20] mb-2 flex items-center gap-2">
                              <CheckCircle2 className="w-5 h-5 text-[#7030A0]" />
                              {phase.title}
                            </h3>
                            <p className="text-[#6B7280]">
                              {phase.description}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </>
                )}

                {/* Timeline dot */}
                <div className="hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-[#7030A0] rounded-full border-4 border-white shadow-lg" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
