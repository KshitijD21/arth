"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { fadeInUp, staggerContainer } from "@/styles/animations";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    alert("Thank you for your inquiry! We will get back to you soon.");
    setFormData({ name: "", email: "", company: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "info@arthcompliance.in",
      href: "mailto:info@arthcompliance.in",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 8369358917",
      href: "tel:+918369358917",
    },
    {
      icon: MapPin,
      label: "Address",
      value: "Mumbai, India",
      href: null,
    },
  ];

  return (
    <section
      id="contact"
      className="py-20 lg:py-32 bg-white relative overflow-hidden"
    >
      {/* Animated background elements */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-1/4 right-1/4 w-64 h-64 bg-[#7030A0]/5 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          rotate: [0, -90, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-[#7030A0]/5 rounded-full blur-3xl"
      />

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
            Get in <span className="text-[#7030A0]">Touch</span>
          </h2>
          <p className="text-lg text-gray-600">
            Ready to transform your compliance approach? Let&apos;s start the
            conversation.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info Cards */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="space-y-6"
          >
            <motion.div variants={fadeInUp}>
              <h3 className="text-2xl font-bold text-[#181C20] mb-6">
                Contact Information
              </h3>
              <p className="text-gray-600 mb-8">
                Reach out to us through any of these channels. We&apos;re here
                to help.
              </p>
            </motion.div>

            {contactInfo.map((info, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="bg-white border-gray-200 hover:border-[#7030A0]/40 hover:shadow-lg transition-all">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-[#7030A0]/10 rounded-lg flex items-center justify-center">
                        <info.icon className="w-6 h-6 text-[#7030A0]" />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm text-gray-500 mb-1">
                          {info.label}
                        </div>
                        {info.href ? (
                          <a
                            href={info.href}
                            className="text-[#181C20] font-medium hover:text-[#7030A0] transition-colors"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <div className="text-[#181C20] font-medium">
                            {info.value}
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}

            {/* Additional info */}
            <motion.div variants={fadeInUp} className="pt-8">
              <Card className="bg-[#7030A0]/5 border-[#7030A0]/20">
                <CardContent className="p-6">
                  <h4 className="text-[#181C20] font-bold mb-2">
                    Office Hours
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Monday - Friday: 9:00 AM - 6:00 PM IST
                  </p>
                  <p className="text-gray-600 text-sm">
                    Saturday: 10:00 AM - 2:00 PM IST
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <Card className="bg-white border-gray-200 shadow-lg">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name" className="text-[#181C20] mb-2 block">
                      Full Name *
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="John Doe"
                      className="bg-white border-gray-300 text-[#181C20] placeholder:text-gray-400 focus:border-[#7030A0] focus:ring-[#7030A0]"
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="email"
                      className="text-[#181C20] mb-2 block"
                    >
                      Email Address *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="john@company.com"
                      className="bg-white border-gray-300 text-[#181C20] placeholder:text-gray-400 focus:border-[#7030A0] focus:ring-[#7030A0]"
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="company"
                      className="text-[#181C20] mb-2 block"
                    >
                      Company Name
                    </Label>
                    <Input
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Your Company"
                      className="bg-white border-gray-300 text-[#181C20] placeholder:text-gray-400 focus:border-[#7030A0] focus:ring-[#7030A0]"
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="message"
                      className="text-[#181C20] mb-2 block"
                    >
                      Message *
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Tell us about your compliance needs..."
                      rows={5}
                      className="bg-white border-gray-300 text-[#181C20] placeholder:text-gray-400 focus:border-[#7030A0] focus:ring-[#7030A0]"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full group bg-[#7030A0] hover:bg-[#7030A0]/90"
                  >
                    Send Message
                    <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
