"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Generate network nodes - using useState to ensure stable random values
  const [nodes] = React.useState(() =>
    Array.from({ length: 25 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 3,
      duration: 15 + Math.random() * 15,
      driftX: Math.random() * 20 - 10,
      driftY: Math.random() * 20 - 10,
    }))
  );

  // Generate dots grid
  const [dotsGrid] = React.useState(() =>
    Array.from({ length: 200 }, (_, i) => ({
      id: i,
      x: (i % 20) * 5,
      y: Math.floor(i / 20) * 10,
      shouldPulse: Math.random() > 0.95,
      delay: Math.random() * 10,
      duration: 2 + Math.random() * 3,
    }))
  );

  // Generate gradient blobs
  const [blobs] = React.useState(() =>
    Array.from({ length: 5 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      scale: 0.8 + Math.random() * 0.7,
      duration: 20 + Math.random() * 15,
      delay: Math.random() * 5,
      moveX: Math.random() * 30 - 15,
      moveY: Math.random() * 30 - 15,
    }))
  );

  // Generate connections between nearby nodes
  const connections = React.useMemo(() => {
    const lines: Array<{ from: (typeof nodes)[0]; to: (typeof nodes)[0] }> = [];
    nodes.forEach((node, i) => {
      nodes.slice(i + 1).forEach((otherNode) => {
        const distance = Math.sqrt(
          Math.pow(node.x - otherNode.x, 2) + Math.pow(node.y - otherNode.y, 2)
        );
        if (distance < 25) {
          lines.push({ from: node, to: otherNode });
        }
      });
    });
    return lines;
  }, [nodes]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] overflow-hidden"
    >
      {/* Multi-layered Animated Background System */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Layer 1: Soft Animated Gradient Blobs */}
        {blobs.map((blob) => (
          <motion.div
            key={`blob-${blob.id}`}
            className="absolute rounded-full blur-3xl"
            style={{
              left: `${blob.x}%`,
              top: `${blob.y}%`,
              width: `${40 + blob.scale * 20}%`,
              height: `${40 + blob.scale * 20}%`,
              background:
                blob.id % 3 === 0
                  ? "radial-gradient(circle, rgba(52, 211, 153, 0.08) 0%, rgba(16, 185, 129, 0.04) 50%, transparent 100%)"
                  : blob.id % 3 === 1
                  ? "radial-gradient(circle, rgba(59, 130, 246, 0.06) 0%, rgba(37, 99, 235, 0.03) 50%, transparent 100%)"
                  : "radial-gradient(circle, rgba(52, 211, 153, 0.05) 0%, rgba(6, 182, 212, 0.02) 50%, transparent 100%)",
            }}
            animate={{
              x: [0, blob.moveX, -blob.moveX / 2, 0],
              y: [0, blob.moveY, -blob.moveY / 2, 0],
              scale: [1, 1.1, 0.95, 1],
              opacity: [0.6, 1, 0.8, 0.6],
            }}
            transition={{
              duration: blob.duration,
              repeat: Infinity,
              delay: blob.delay,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Layer 2: Abstract Minimal Dots Grid */}
        <motion.div
          className="absolute inset-0"
          animate={{
            rotate: [0, 0.5, -0.5, 0],
          }}
          transition={{
            duration: 60,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {dotsGrid.map((dot) => (
            <motion.div
              key={`dot-${dot.id}`}
              className="absolute w-0.5 h-0.5 rounded-full bg-[#34D399]"
              style={{
                left: `${dot.x}%`,
                top: `${dot.y}%`,
                opacity: 0.03,
              }}
              animate={
                dot.shouldPulse
                  ? {
                      opacity: [0.03, 0.15, 0.03],
                      scale: [1, 2, 1],
                    }
                  : {}
              }
              transition={
                dot.shouldPulse
                  ? {
                      duration: dot.duration,
                      repeat: Infinity,
                      delay: dot.delay,
                      ease: "easeInOut",
                    }
                  : {}
              }
            />
          ))}
        </motion.div>

        {/* Layer 3: Geometric Line Network */}
        <svg
          className="absolute inset-0 w-full h-full"
          style={{ opacity: 0.06 }}
        >
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#34D399" stopOpacity="0" />
              <stop offset="50%" stopColor="#34D399" stopOpacity="1" />
              <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
            </linearGradient>
            <linearGradient
              id="lineGradient2"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#10B981" stopOpacity="0" />
              <stop offset="50%" stopColor="#34D399" stopOpacity="1" />
              <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Animated connection lines between nodes */}
          {connections.map((connection, i) => (
            <motion.line
              key={`connection-${i}`}
              x1={`${connection.from.x}%`}
              y1={`${connection.from.y}%`}
              x2={`${connection.to.x}%`}
              y2={`${connection.to.y}%`}
              stroke="url(#lineGradient)"
              strokeWidth="1"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: [0, 1, 0],
                opacity: [0, 0.8, 0],
              }}
              transition={{
                duration: 25 + (i % 10) * 2,
                repeat: Infinity,
                delay: i * 0.4,
                ease: "easeInOut",
              }}
            />
          ))}

          {/* Diagonal flowing lines */}
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.line
              key={`diagonal-${i}`}
              x1={`${i * 20}%`}
              y1="0%"
              x2={`${i * 20 + 30}%`}
              y2="100%"
              stroke="url(#lineGradient2)"
              strokeWidth="0.5"
              opacity="0.04"
              animate={{
                x1: [
                  `${i * 20 - 10}%`,
                  `${i * 20}%`,
                  `${i * 20 + 10}%`,
                  `${i * 20}%`,
                ],
                x2: [
                  `${i * 20 + 20}%`,
                  `${i * 20 + 30}%`,
                  `${i * 20 + 40}%`,
                  `${i * 20 + 30}%`,
                ],
              }}
              transition={{
                duration: 30,
                repeat: Infinity,
                delay: i * 1.5,
                ease: "easeInOut",
              }}
            />
          ))}
        </svg>

        {/* Layer 4: Network Nodes with Pulse */}
        {nodes.map((node) => (
          <motion.div
            key={`node-${node.id}`}
            className="absolute w-1.5 h-1.5 rounded-full bg-[#34D399]"
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
              filter: "blur(0.5px)",
            }}
            animate={{
              opacity: [0.02, 0.08, 0.02],
              scale: [1, 1.8, 1],
              x: [0, node.driftX, 0],
              y: [0, node.driftY, 0],
            }}
            transition={{
              duration: node.duration,
              repeat: Infinity,
              delay: node.delay,
              ease: "easeInOut",
            }}
          >
            {/* Expanding ring pulse */}
            <motion.div
              className="absolute inset-0 rounded-full border border-[#34D399]/30"
              animate={{
                scale: [1, 3, 1],
                opacity: [0.1, 0, 0.1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: node.delay,
                ease: "easeOut",
              }}
            />
          </motion.div>
        ))}

        {/* Subtle ambient glow overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-[#34D399]/[0.02] via-transparent to-[#3B82F6]/[0.02]"
          animate={{
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-20">
        <div className="flex flex-col items-center justify-center text-center max-w-5xl mx-auto">
          {/* Centered Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.15,
                },
              },
            }}
            className="text-white space-y-8"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              className="flex justify-center"
            >
              <span className="px-4 py-2 bg-[#34D399]/20 text-[#34D399] rounded-full text-sm font-medium border border-[#34D399]/30">
                Trusted Compliance Partner
              </span>
            </motion.div>

            <motion.h1
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight"
            >
              Navigate Compliance with{" "}
              <span className="text-[#34D399] relative inline-block">
                Confidence
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 0.8, duration: 0.8 }}
                  className="absolute bottom-2 left-0 h-1 bg-[#34D399]/50 blur-sm"
                />
              </span>
            </motion.h1>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto"
            >
              Expert compliance consulting solutions tailored for modern
              businesses. We transform regulatory complexity into strategic
              advantage.
            </motion.p>

            {/* Key Points */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4"
            >
              {[
                "Comprehensive Regulatory Expertise",
                "Strategic Compliance Framework",
                "Industry-Leading Solutions",
              ].map((point, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#34D399] flex-shrink-0" />
                  <span className="text-gray-300 text-sm sm:text-base">
                    {point}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              className="flex flex-col sm:flex-row gap-4 pt-6 justify-center"
            >
              <Button
                size="lg"
                onClick={() => scrollToSection("#contact")}
                className="group"
              >
                Get Started
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection("#services")}
                className="bg-transparent"
              >
                Explore Services
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="w-6 h-10 border-2 border-[#34D399]/50 rounded-full flex items-start justify-center p-2"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-1.5 h-1.5 bg-[#34D399] rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
