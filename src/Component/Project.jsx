import React from "react";
import algorithm_visulizer from "../assets/portfolio/algorithm_visulizer.jpg";
import monday from "../assets/portfolio/monday.jpg";
import doorsteps from "../assets/portfolio/doorsteps.png"
import zee from "../assets/portfolio/zeemovieapp.png";
import youtube from "../assets/portfolio/ytapp.png";
import homedocar from "../assets/home-docar.png";
import typing from "../assets/portfolio/typing.png"
import { FaGithub } from "react-icons/fa";
import {TbFileCode}  from "react-icons/tb"
import {RxLink2} from "react-icons/rx"
import BloodManagement_System from "../assets/portfolio/bloodmanagement.png"

const Project = () => {
  const projects = [
    {
      id: 1,
      src:BloodManagement_System,
      title: "Blood Management System",
      github: "https://github.com/singh2198/Bloodmanagement",
      nitlify: "https://uiblood.vercel.app/",
      discreption: "The Blood Bank Management System (BBMS) is a web-based platform designed to streamline the management of blood donations, hospital requests, and inventory tracking.",
      techstack: "Reactjs, javascript, Nodejs, Express, MongoDB, Middleware, Authentication",
    },
    {
      id: 2,
      src: homedocar,
      title: "E-commerce",
      github: "https://github.com/snehilagrahari/Home-Decor",
      nitlify: "https://home-decor-omega.vercel.app/",
      discreption: "Home Decor is an E-commerce website providing products ranging from daily groceries to flashy accessories.",
      techstack: "Reactjs, js, HTML, Chakra UI, Redux",
    },
    {
      id: 3,
      src: algorithm_visulizer,
      title: "Algorithm Visualizer",
      github: "https://github.com/singh2198/Algorithm_visualizer",
      nitlify: "https://heroic-pudding-0c0a14.netlify.app/",
      discreption: "It Visualize the Four sorting algorithm on display, How it work in background.",
      techstack: "Reactjs, js, HTML, CSS, Four Algorithm",
    },
    {
      id: 4,
      src: typing,
      title: "Speed Typing",
      github: "https://github.com/singh2198/typing_testing",
      nitlify: "https://chaabi-ny68.vercel.app/",
      discreption: "It Provide Typing Experiences, it check your typing speed with WPM, Average WPM and Accuracy and some additional feature is sound",
      techstack: "Reactjs, javascript, HTML, CSS",
    },
    {
      id:5,
      src: doorsteps,
      title: "Nearbuy",
      github: "https://github.com/KaustubhN12/dizzy-stitch-9009",
      nitlify: "https://doorstep-iota.vercel.app/",
      discreption: "Nearbuy Clone is MERN Stack web application that allows you to buy voucher and coupons. It has a variety of categories.Based upson Location",
      techstack: "Reactjs, js, HTML, Chakra UI, Redux, MongoDB, Express, Nodejs",

    }
    // {
    //   id: 5,
    //   src: youtube,
    //   title: "Youtube App",
    //   github: "https://github.com/singh2198/YT-app/tree/master/YT%20app",
    //   nitlify: "https://ubiquitous-swan-7471bb.netlify.app/",
    //   discreption: "Simple Youtube App with Search and video Playing functionality",
    //   techstack: "javascript, HTML, CSS",
    // },
    // {
    //   id: 6,
    //   src: zee,
    //   title: "Zee App",
    //   github: "https://github.com/singh2198/-screeching-idea-7572/tree/main/zee5",
    //   nitlify: "https://phenomenal-swan-bbd334.netlify.app/",
    //   discreption: "Online Movie App, Clone of Zee movie app every time you refresh the page image is change.",
    //   techstack: "Reactjs, js, HTML, CSS, external auth for authentication",
    // },
  ];

  return (
    <section
      id="projects"
      name="Project"
      className="relative min-h-screen bg-gradient-to-b from-gray-800 to-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -right-24 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
            Projects
          </h2>
          <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-blue-400 to-purple-500" />
          <p className="mt-4 text-sm sm:text-base text-gray-400 max-w-xl mx-auto">
            A few things I've built recently, tap a card's buttons to view the live demo or source code.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map(({ id, src, title, github, nitlify, discreption, techstack }) => (
            <article
              key={id}
              className="group flex flex-col bg-gray-800/80 backdrop-blur rounded-2xl overflow-hidden border border-gray-700 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/60 hover:shadow-blue-500/10 hover:shadow-2xl"
            >
              <div className="relative aspect-video overflow-hidden bg-gray-900">
                <img
                  src={src}
                  alt={title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 via-transparent to-transparent" />
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-blue-400 mb-2">{title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">{discreption}</p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {techstack.split(",").map((tech, index) => (
                    <span
                      key={index}
                      className="px-2.5 py-1 bg-gray-700/70 rounded-full text-xs text-blue-300"
                    >
                      {tech.trim()}
                    </span>
                  ))}
                </div>

                <div className="mt-auto grid grid-cols-2 gap-3">
                  <a
                    href={nitlify}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 px-4 py-2.5 text-sm font-medium text-white transition hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <RxLink2 size={18} /> Live Demo
                  </a>
                  <a
                    href={github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-600 px-4 py-2.5 text-sm font-medium text-gray-200 transition hover:border-blue-400 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <FaGithub size={18} /> Code
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Project;
