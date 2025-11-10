"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { Button } from "@/components/ui/button";

interface ServicesMegamenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ServicesMegamenu({
  isOpen,
  onClose,
}: ServicesMegamenuProps) {
  const router = useRouter();

  const handleServiceClick = (serviceId: string) => {
    // Navigate to services page with hash
    router.push(`/services#${serviceId}`);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop for mobile */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden"
          />

          {/* Megamenu */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 right-0 top-full mt-0 z-50"
          >
            <div className="bg-white border-t-2 border-[#7030A0]/20 shadow-2xl">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                <div className="grid md:grid-cols-[40%_60%] gap-8 py-8">
                  {/* Left Column */}
                  <div className="relative">
                    {/* Decorative gradient circle */}
                    <div className="absolute -top-4 -left-4 w-32 h-32 bg-[#7030A0]/10 rounded-full blur-3xl -z-10" />

                    <div className="space-y-4">
                      <div>
                        <h3 className="text-2xl lg:text-3xl font-bold text-[#181C20]">
                          Our Services
                        </h3>
                        <p className="text-gray-600 mt-2">
                          Comprehensive compliance solutions for your business
                        </p>
                      </div>

                      <Button
                        onClick={() => {
                          router.push("/services");
                          onClose();
                        }}
                        className="mt-6 bg-[#7030A0] hover:bg-[#7030A0]/90 text-white group"
                      >
                        View All Services
                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </div>

                  {/* Right Column - Services List */}
                  <div className="space-y-2">
                    {services.map((service, index) => {
                      const IconComponent = service.icon;
                      return (
                        <motion.button
                          key={service.id}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          onClick={() => handleServiceClick(service.id)}
                          className="w-full text-left p-4 rounded-lg hover:bg-gray-50 transition-colors border-l-2 border-transparent hover:border-[#7030A0] group"
                        >
                          <div className="flex items-start gap-4">
                            {/* Icon */}
                            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#7030A0]/10 flex items-center justify-center group-hover:bg-[#7030A0]/20 transition-colors">
                              <IconComponent className="w-6 h-6 text-[#7030A0]" />
                            </div>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold text-[#181C20] group-hover:text-[#7030A0] transition-colors">
                                {service.title}
                              </h4>
                              <p className="text-sm text-gray-600 mt-1 line-clamp-1">
                                {service.shortDescription}
                              </p>
                            </div>

                            {/* Arrow indicator */}
                            <ArrowRight className="flex-shrink-0 w-5 h-5 text-gray-400 group-hover:text-[#7030A0] group-hover:translate-x-1 transition-all" />
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
