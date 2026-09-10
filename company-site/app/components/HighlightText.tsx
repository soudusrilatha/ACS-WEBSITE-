"use client";

import { motion } from "framer-motion";
import React from "react";

interface HighlightTextProps {
  children: React.ReactNode;
  delay?: number;
}

export default function HighlightText({ children, delay = 0 }: HighlightTextProps) {
  return (
    <span className="relative inline-block px-1">
      {/* Animated Background */}
      <motion.span
        initial={{ width: 0 }}
        animate={{ width: "100%" }}
        transition={{
          duration: 0.6,
          ease: "easeInOut",
          delay,
        }}
        className="absolute left-0 bottom-1 h-[70%] bg-gradient-to-r from-neutral-200 to-rose-100/40  rounded-md z-0"
      />

      {/* Text */}
      <span className="relative z-10">{children}</span>
    </span>
  );
}