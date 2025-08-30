"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { useEffect, useState } from "react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);

  // Initialize from localStorage or system preference
  useEffect(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem("theme") : null;
    const prefersDark =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldDark = saved ? saved === "dark" : prefersDark;
    setDarkMode(shouldDark);
    document.documentElement.classList.toggle("dark", shouldDark);
  }, []);

  // Apply on change and persist
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    if (typeof window !== "undefined") {
      localStorage.setItem("theme", darkMode ? "dark" : "light");
    }
  }, [darkMode]);

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 transition-colors duration-300">
      {/* Header */}
      <header className="w-full bg-white/90 dark:bg-gray-800/90 backdrop-blur shadow-md sticky top-0 z-50">
        <nav className="max-w-5xl mx-auto flex items-center justify-between p-4">
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xl font-bold text-blue-700 dark:text-blue-300"
          >
            Bosu Babu Bade
          </motion.h1>
          <div className="space-x-6 flex items-center">
            <Link href="#about" className="hover:text-blue-600 dark:hover:text-blue-300 transition-colors">About</Link>
            <Link href="#projects" className="hover:text-blue-600 dark:hover:text-blue-300 transition-colors">Projects</Link>
            <Link href="#resume" className="hover:text-blue-600 dark:hover:text-blue-300 transition-colors">Resume</Link>
            <Link href="#contact" className="hover:text-blue-600 dark:hover:text-blue-300 transition-colors">Contact</Link>
            <button
              onClick={() => setDarkMode((d) => !d)}
              aria-label="Toggle dark mode"
              className="ml-4 px-3 py-1 rounded-full border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
            >
              {darkMode ? "🌙" : "☀️"}
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <motion.section
        initial="hidden"
        animate="show"
        variants={stagger}
        className="flex flex-col items-center justify-center text-center py-20 bg-gradient-to-b from-blue-100 via-white to-white dark:from-gray-800 dark:via-gray-900 dark:to-gray-900"
      >
        <motion.h2 variants={fadeUp} className="text-4xl font-extrabold mb-4 text-blue-700 dark:text-blue-300">
          Frontend Software Engineer
        </motion.h2>
        <motion.p variants={fadeUp} className="max-w-xl text-lg text-gray-600 dark:text-gray-300">
          Specializing in React, Next.js, and building scalable, accessible web applications.
        </motion.p>
        <motion.div variants={fadeUp} className="mt-6 space-x-4">
          <a
            href="/resume.pdf"
            className="px-5 py-2 rounded-xl bg-blue-600 text-white shadow hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition dark:bg-blue-500 dark:hover:bg-blue-600"
          >
            Download Resume
          </a>
          <a
            href="#projects"
            className="px-5 py-2 rounded-xl bg-gray-200 text-gray-800 shadow hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
          >
            View Projects
          </a>
        </motion.div>
      </motion.section>

      {/* About Section */}
      <motion.section
        id="about"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeUp}
        className="max-w-4xl mx-auto py-20 px-6"
      >
        <h3 className="text-3xl font-bold mb-6 text-blue-700 dark:text-blue-300">About Me</h3>
        <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
          I am a Master's student in Information Systems at Indiana Tech and a frontend engineer with
          experience in React, TypeScript, Next.js, and scalable system design. I’ve worked on
          enterprise web applications, OCR-driven visitor management systems, and responsive
          marketing websites.
        </p>
      </motion.section>

      {/* Projects Section */}
      <section id="projects" className="bg-gray-100 dark:bg-gray-800 py-20 px-6 transition-colors duration-300">
        <div className="max-w-5xl mx-auto">
          <motion.h3
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="text-3xl font-bold mb-10 text-blue-700 dark:text-blue-300"
          >
            Projects
          </motion.h3>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {/* Vistamate Card */}
            <motion.div
              variants={fadeUp}
              whileHover={{ y: -6 }}
              whileTap={{ y: 0 }}
              className="p-6 bg-white dark:bg-gray-700 rounded-2xl shadow hover:shadow-xl transition"
            >
              <h4 className="text-xl font-semibold mb-2 text-blue-700 dark:text-blue-300">Vistamate – Visitor Management System</h4>
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                Guests check in by scanning their business card; OCR + AI auto-extract details and pre-fill a confirmation form.
                After check-in, visitors receive a printed badge. Admins view live activity, manage kiosks (UUID-linked stations like Lobby/Reception),
                and attach surveys per station—all within a consistent light/dark UI.
              </p>
              <span className="text-sm text-blue-700 dark:text-blue-300">React · Meteor.js · TypeScript · MongoDB · OpenAI Vision OCR · AWS EC2 · Raspberry Pi</span>
            </motion.div>

            {/* Marketing Portfolio */}
            <motion.div
              variants={fadeUp}
              whileHover={{ y: -6 }}
              whileTap={{ y: 0 }}
              className="p-6 bg-white dark:bg-gray-700 rounded-2xl shadow hover:shadow-xl transition"
            >
              <h4 className="text-xl font-semibold mb-2 text-blue-700 dark:text-blue-300">Marketing Portfolio Website</h4>
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                Responsive portfolio site built with Next.js and Tailwind CSS, optimized for SEO and deployed on Vercel.
              </p>
              <span className="text-sm text-blue-700 dark:text-blue-300">Next.js · Tailwind · Vercel</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Resume Section */}
      <motion.section
        id="resume"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeUp}
        className="max-w-4xl mx-auto py-20 px-6"
      >
        <h3 className="text-3xl font-bold mb-6 text-blue-700 dark:text-blue-300">Resume Highlights</h3>
        <ul className="list-disc ml-6 space-y-3 text-gray-700 dark:text-gray-300">
          <li>Software Development Intern at Medical Informatics Engineering (React, OCR, AWS)</li>
          <li>Software Engineer at Virtusa (Angular, REST APIs, responsive UI systems)</li>
          <li>Oracle Certified Associate – Java SE-8 Programmer</li>
        </ul>
      </motion.section>

      {/* Contact Section */}
      <motion.section
        id="contact"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeUp}
        className="bg-blue-600 dark:bg-blue-500 text-white py-20 px-6 transition-colors duration-300"
      >
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">Get In Touch</h3>
          <p className="mb-6">
            Let’s connect! I’m open to opportunities in frontend development and software engineering.
          </p>
          <div className="space-x-4">
            <a
              href="mailto:badebosubabu@gmail.com"
              className="px-5 py-2 bg-white text-blue-600 font-semibold rounded-xl shadow hover:shadow-lg"
            >
              Email Me
            </a>
            <a
              href="https://www.linkedin.com/in/bosu-babu-bade"
              target="_blank"
              className="px-5 py-2 bg-blue-50 text-blue-800 font-semibold rounded-xl shadow hover:shadow-lg"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="text-center py-6 text-sm text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-900">
        © {new Date().getFullYear()} Bosu Babu Bade. Built with Next.js & Tailwind CSS.
      </footer>
    </main>
  );
}