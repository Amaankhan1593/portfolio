// "use client";

// import React, { useEffect, useRef, useState } from "react";
// import Image from "next/image";
// import { motion } from "framer-motion";
// import { Swiper, SwiperSlide } from "swiper/react";
// import "swiper/css";

// // Single-file, production-ready portfolio/tribute page.
// // - Responsive layout
// // - Accessible modal with keyboard (Esc) support
// // - Swiper slideshow inside modal
// // - Background music controls that only start after user interaction
// // - Tailwind-first styling (expects Tailwind set up in the project)

// export default function Page() {
//   const [modalOpen, setModalOpen] = useState(false);
//   const [activeSlide, setActiveSlide] = useState(0);
//   const [musicPlaying, setMusicPlaying] = useState(false);
//   const audioRef = useRef<HTMLAudioElement | null>(null);
//   const lastFocusedRef = useRef<HTMLElement | null>(null);

//   const images = ["/mee.jpeg", "/2.jpg", "/3.jpg", "/4.jpg" ]; // replace/add images in /public

//   useEffect(() => {
//     const onKey = (e: KeyboardEvent) => {
//       if (e.key === "Escape") setModalOpen(false);
//     };
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, []);

//   useEffect(() => {
//     if (modalOpen) {
//       // save focus and move to modal
//       lastFocusedRef.current = document.activeElement as HTMLElement | null;
//       const closeBtn = document.getElementById("modal-close-btn");
//       closeBtn?.focus();
//       document.body.style.overflow = "hidden";
//     } else {
//       // restore focus
//       lastFocusedRef.current?.focus();
//       document.body.style.overflow = "auto";
//     }
//   }, [modalOpen]);

//   const toggleMusic = async () => {
//     if (!audioRef.current) return;
//     try {
//       if (musicPlaying) {
//         audioRef.current.pause();
//         setMusicPlaying(false);
//       } else {
//         await audioRef.current.play();
//         setMusicPlaying(true);
//       }
//     } catch (err) {
//       // play might fail if browser blocks — keep state consistent
//       console.warn("Audio play failed:", err);
//       setMusicPlaying(false);
//     }
//   };

//   return (
//     <main className="min-h-screen flex flex-col items-center justify-start bg-gradient-to-br from-sky-50 via-emerald-50 to-white p-6 md:p-12">
//       {/* Hidden audio element: user must interact to start audio (browser requirement) */}
//       <audio ref={audioRef} id="bg-music" src="/music.mp3" loop preload="auto" />

//       <header className="w-full max-w-5xl">
//         <nav className="flex items-center justify-between py-6">
//           <div className="flex items-center gap-3">
//             <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-teal-400 to-blue-500 flex items-center justify-center shadow-lg">
//               <span className="text-white font-extrabold">AK</span>
//             </div>
//             <div>
//               <h1 className="text-xl md:text-2xl font-bold text-slate-800">Amaan — Portfolio & Tribute</h1>
//               <p className="text-sm text-slate-500">A small, accessible gallery to share memories.</p>
//             </div>
//           </div>

//           <div className="flex items-center gap-3">
//             <button
//               onClick={toggleMusic}
//               className="px-3 py-2 rounded-full border border-slate-200 bg-white shadow-sm text-sm hover:shadow-md"
//               aria-pressed={musicPlaying}
//             >
//               {musicPlaying ? "Pause Music" : "Play Music"}
//             </button>
//             <button
//               onClick={() => setModalOpen(true)}
//               className="px-4 py-2 rounded-full bg-teal-600 text-white text-sm font-medium hover:bg-teal-700"
//             >
//               Open Memories
//             </button>
//           </div>
//         </nav>
//       </header>

//       <section className="w-full max-w-5xl mt-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
//         <motion.div
//           initial={{ opacity: 0, x: -20 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.6 }}
//           className="space-y-6"
//         >
//           <p className="text-slate-600 leading-relaxed">
//             This page is crafted as a personal, responsive place to share photos and short memories. It's built
//             with accessibility in mind — keyboard-friendly modal, focus management, and clear controls.
//           </p>

//           <div className="flex gap-3 flex-wrap">
//             <button
//               onClick={() => setModalOpen(true)}
//               className="px-4 py-2 rounded-full bg-rose-500 text-white hover:bg-rose-600"
//             >
//               See Gallery
//             </button>

//             <a href="#gallery" className="px-4 py-2 rounded-full border border-slate-200 text-slate-700 hover:bg-slate-50">
//               Jump to Gallery
//             </a>
//           </div>

//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0, x: 20 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.6 }}
//           className="rounded-xl overflow-hidden shadow-xl w-full h-[360px] relative"
//         >
//           <Image
//             src={images[0]}
//             alt="Hero memory"
//             fill={false}
//             width={760}
//             height={360}
//             className="object-cover w-full h-full"
//             priority
//           />
//         </motion.div>
//       </section>

//       <section id="gallery" className="w-full max-w-5xl mt-12">
//         <h3 className="text-xl font-semibold text-slate-800 mb-4">Gallery</h3>
//         <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
//           {images.map((src, idx) => (
//             <button
//               key={src}
//               onClick={() => {
//                 setActiveSlide(idx);
//                 setModalOpen(true);
//               }}
//               className="group relative rounded-lg overflow-hidden shadow-md focus:outline-none focus:ring-2 focus:ring-teal-400"
//               aria-label={`Open image ${idx + 1} in modal`}
//             >
//               <Image src={src} alt={`memory-${idx + 1}`} width={400} height={300} className="object-cover w-full h-40 group-hover:scale-105 transition-transform" />
//               <div className="absolute bottom-2 left-2 bg-white/70 backdrop-blur-sm px-2 py-1 rounded">
//                 <span className="text-xs text-slate-700">Memory {idx + 1}</span>
//               </div>
//             </button>
//           ))}
//         </div>
//       </section>

//       {/* <footer className="w-full max-w-5xl mt-12 text-sm text-slate-500 mb-12 text-center">
//         Made with care ❤️ — copy or adapt freely.
//       </footer> */}

//       {/* Accessible Modal */}
//       {modalOpen && (
//         <div
//           role="dialog"
//           aria-modal="true"
//           aria-label="Photo gallery modal"
//           className="fixed inset-0 z-50 flex items-center justify-center p-6"
//         >
//           <div className="absolute inset-0 bg-black/50" onClick={() => setModalOpen(false)} />

//           <motion.div
//             initial={{ scale: 0.95, opacity: 0 }}
//             animate={{ scale: 1, opacity: 1 }}
//             transition={{ duration: 0.18 }}
//             className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl mx-auto overflow-hidden"
//           >
//             <div className="flex items-center justify-between p-4 border-b">
//               <h4 className="text-lg font-semibold text-slate-800">Memories</h4>
//               <div className="flex items-center gap-3">
//                 <button
//                   id="modal-close-btn"
//                   onClick={() => setModalOpen(false)}
//                   className="px-3 py-1 rounded-full border bg-slate-50 hover:bg-slate-100"
//                 >
//                   Close
//                 </button>
//               </div>
//             </div>

//             <div className="p-4">
//               <Swiper spaceBetween={16} slidesPerView={1} onSlideChange={(s) => setActiveSlide(s.activeIndex)} initialSlide={activeSlide}>
//                 {images.map((src, idx) => (
//                   <SwiperSlide key={src}>
//                     <div className="w-full h-[60vh] md:h-[56vh] relative">
//                       <Image src={src} alt={`slide-${idx}`} fill={false} width={1200} height={800} className="object-contain w-full h-full" />
//                     </div>
//                   </SwiperSlide>
//                 ))}
//               </Swiper>

//               <div className="mt-4 flex items-center justify-between">
//                 <div className="text-sm text-slate-600">Photo {activeSlide + 1} of {images.length}</div>
//                 <div className="flex gap-2">
//                   <button onClick={() => {
//                     const next = (activeSlide - 1 + images.length) % images.length;
//                     setActiveSlide(next);
//                     const el = document.querySelectorAll('.swiper-slide')[next] as HTMLElement | null;
//                     el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
//                   }} className="px-3 py-1 rounded-full border">Prev</button>

//                   <button onClick={() => {
//                     const next = (activeSlide + 1) % images.length;
//                     setActiveSlide(next);
//                     const el = document.querySelectorAll('.swiper-slide')[next] as HTMLElement | null;
//                     el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
//                   }} className="px-3 py-1 rounded-full bg-teal-600 text-white">Next</button>
//                 </div>
//               </div>
//             </div>

//           </motion.div>
//         </div>
//       )}

//     </main>
//   );
// }


"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function PortfolioPage() {
  const skills = [
    "HTML5",
    "CSS3",
    "JavaScript (ES6+)",
    "React",
    "Next.js",
    "Tailwind CSS",
    "Git / GitHub",
    "Vercel"
  ];

  const projects = [
    {
      title: "E‑commerce UI",
      description: "A pixel‑perfect product listing and cart UI built with React components.",
      tech: ["Next Js","React", "Tailwind"],
      image: "/ecommerce.png",
      github: "https://github.com/Amaankhan1593/Sportive",
      live: "https://sportive-krf2.vercel.app/"
    },
    {
  title: "Landing Page",
  description: "Fast, SEO‑friendly marketing landing page using plain HTML/CSS/JS.",
  tech: ["HTML", "CSS", "JavaScript"],
  image: "/Screenshot.png", // screenshot of your page
  github: "https://github.com/Amaankhan1593/landingpage",
  live: "/projects/project06/index.html"
}
  ];

  return (
    <main className="min-h-screen bg-white text-slate-800">
      {/* Header */}
      <header className="max-w-6xl mx-auto px-6 md:px-12 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-teal-500 to-blue-600 flex items-center justify-center text-white font-bold shadow">AK</div>
          <div>
            <h1 className="text-lg md:text-xl font-semibold">Amaan Khan</h1>
            <p className="text-xs text-slate-500">Front‑End Developer — React · Next.js · Tailwind</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-4 text-sm">
          <a href="#projects" className="hover:text-teal-600">Projects</a>
          <a href="#skills" className="hover:text-teal-600">Skills</a>
          <a href="#contact" className="hover:text-teal-600">Contact</a>
          <a href="/resume.pdf" target="_blank" rel="noreferrer" className="px-3 py-1 rounded-full border border-slate-200">Resume</a>
        </nav>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 py-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Hi — I’m Amaan 👋<br/><span className="text-teal-600">I build fast, accessible UI with React & Next.js</span></h2>
          <p className="text-slate-600 mb-6">I’m a front‑end developer focused on creating polished user interfaces and delightful experiences. I love building production‑ready, responsive websites using modern tools — HTML5, CSS3, JavaScript, React, Next.js and Tailwind.</p>

          <div className="flex gap-3">
            <a href="#projects" className="inline-block px-5 py-2 rounded-full bg-teal-600 text-white font-medium">View Projects</a>
            <a href="#contact" className="inline-block px-5 py-2 rounded-full border border-slate-200">Contact Me</a>
          </div>

          <div className="mt-8">
            <h4 className="text-sm font-semibold text-slate-700 mb-2">Quick Facts</h4>
            <ul className="text-sm text-slate-600 list-disc pl-5 space-y-1">
              <li>Experience building responsive interfaces with React & Next.js.</li>
              <li>Deploy and maintain projects on Vercel; collaborate via GitHub.</li>
              <li>Performance and accessibility conscious — fast, SEO‑friendly pages.</li>
            </ul>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="w-full">
          <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-100">
            <Image src="/mee.jpeg" alt="Amaan" width={900} height={700} className="object-cover w-full h-full" priority />
          </div>
        </motion.div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-6xl mx-auto px-6 md:px-12 py-12">
        <h3 className="text-2xl font-semibold mb-6">Projects</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((p) => (
            <article key={p.title} className="bg-white border rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
              <div className="relative h-40 md:h-44 w-full">
                <Image src={p.image} alt={p.title} fill className="object-cover" />
              </div>
              <div className="p-4">
                <h4 className="font-semibold text-lg">{p.title}</h4>
                <p className="text-sm text-slate-600 my-2">{p.description}</p>
                <div className="flex flex-wrap gap-2 mb-3">
                  {p.tech.map(t => (
                    <span key={t} className="text-xs px-2 py-1 bg-slate-100 rounded-full">{t}</span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <a href={p.github} target="_blank" rel="noreferrer" className="text-sm px-3 py-1 rounded-full border">Code</a>
                  <a href={p.live} target="_blank" rel="noreferrer" className="text-sm px-3 py-1 rounded-full bg-teal-600 text-white">Live</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="max-w-6xl mx-auto px-6 md:px-12 py-12">
        <h3 className="text-2xl font-semibold mb-6">Skills</h3>
        <div className="flex flex-wrap gap-3">
          {skills.map(s => (
            <span key={s} className="px-4 py-2 bg-slate-100 rounded-full text-sm">{s}</span>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-6xl mx-auto px-6 md:px-12 py-12">
        <h3 className="text-2xl font-semibold mb-4">Contact</h3>
        <p className="text-slate-600 mb-6">Looking for a front‑end developer to help build your next product? I’m available for freelance work and full‑time roles. Reach out and let’s talk.</p>

        <div className="flex flex-col md:flex-row gap-6 items-start">
          <div className="flex-1 bg-white border rounded-2xl p-6 shadow-sm">
            <h4 className="font-semibold mb-2">Get in touch</h4>
            <p className="text-sm text-slate-600 mb-4">Email: <a href="mailto:your.email@example.com" className="text-teal-600">your.email@example.com</a></p>
            <div className="flex gap-3">
              <a href="https://github.com/yourusername" target="_blank" rel="noreferrer" className="px-4 py-2 rounded-full border">GitHub</a>
              <a href="https://vercel.com/yourusername" target="_blank" rel="noreferrer" className="px-4 py-2 rounded-full bg-teal-600 text-white">Vercel</a>
            </div>
          </div>

          <div className="w-full md:w-96 bg-gradient-to-tr from-teal-50 to-white border rounded-2xl p-6 shadow-sm">
            <h4 className="font-semibold mb-2">Quick Info</h4>
            <ul className="text-sm text-slate-600 list-disc pl-5 space-y-1">
              <li>Location: Pakistan</li>
              <li>Open to remote work</li>
              <li>Available: Immediately</li>
            </ul>
          </div>
        </div>
      </section>

      <footer className="border-t py-6 mt-6">
        <div className="max-w-6xl mx-auto px-6 md:px-12 text-sm text-slate-500 flex items-center justify-between">
          <div>© {new Date().getFullYear()} Amaan Khan. Built with ♥ using Next.js & Tailwind.</div>
          <div className="hidden md:flex gap-3">
            <a href="https://github.com/yourusername" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://vercel.com/yourusername" target="_blank" rel="noreferrer">Vercel</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
