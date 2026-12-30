"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";

export default function About() {
  const { ref } = useSectionInView("About");

  return (
    <motion.section
      ref={ref}
      className="mb-28 max-w-[45rem] text-left leading-8 sm:mb-40 scroll-mt-28"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175 }}
      id="about"
    >
      <div className="bg-gray-100 max-w-[42rem] border border-black/5 rounded-lg overflow-hidden sm:pr-8 
      relative  hover:bg-gray-200 transition sm:group-even:pl-8 dark:text-white dark:bg-white/10 dark:hover:bg-white/20 p-8" >
      <SectionHeading>About me</SectionHeading>
      <p className="mb-3">
        I am a Full-Stack Software Engineer and Information Technology graduate
        from the University of Moratuwa with Second Class Upper Division honours.
        I build client-facing web applications using ASP.NET Core, Next.js,
        TypeScript, and SQL Server. My experience includes cloud-native
        architectures, microservices, and DevOps practices with AWS, Azure,
        Docker, Kubernetes, Terraform, and CI/CD pipelines. I am passionate
        about building scalable, maintainable, and reliable software solutions.
      </p>

      <p>
        <span className="italic">When I'm not coding</span>, I enjoy playing
        video games, watching movies, and playing with my dog. I also enjoy{" "}
        <span className="font-medium">learning new things</span>. I am currently
        learning about{" "}
        <span className="font-medium">history and philosophy</span>. I'm also
        learning how to play the guitar.
      </p>
      </div>
    </motion.section>
  );
}
