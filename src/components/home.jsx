import React from "react";
import image from "../assets/image.png";
import { useNavigate } from "react-router";

const Home = () => {
  const navigate = useNavigate();


  const skillsRows = [
    ["Figma"],
    ["HTML", "React", "React Native"],
    ["CSS", "Sass", "JavaScript", "TailwindCSS"],
    ["MongoDB", "Appwrite", "Supabase"],
    ["Node.js"],
    ["TypeScript"],
  ];


  const services = [
    {
      title: "Web Design",
      description:
        "I create modern, responsive, and visually appealing web designs that engage users and boost conversions.",
    },
    {
      title: "UI/UX Design",
      description:
        "Crafting intuitive and beautiful user interfaces with user experience as the top priority.",
    },
    {
      title: "App Design",
      description:
        "Designing mobile and web apps that look great and feel seamless to use.",
    },
  ];

  return (
    <div className="bg-slate-200 min-h-screen font-sans">

      <div className="relative overflow-hidden  sm:flex-col px-8 md:flex-cols   py-10 ">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-20 ">

          <div className="flex-1 text-center md:text-left z-10 border-1  border-blue-400  rounded-lg py-4 px-4 ">
            <span className="  inline-block px-4 py-1 mb-4 text-sm font-semibold tracking-wider text-blue-600 uppercase bg-blue-50 rounded-full shadow-md">
              Full Stack Developer
            </span>
            <h1 className="text-sm md:text-2xl font-extrabold text-slate-900 leading-tight">
              Hello! I'm{" "}
              <span className="text-sm md:text-2xl px-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">
                Niyomufasha Alice
              </span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-2xl leading-relaxed">
              I specialize in crafting high-performance, beautiful, and
              user-centric web applications. Let's turn your ideas into reality.
            </p>
            <div className="mt-8 flex flex-wrap gap-4 justify-center md:justify-start">
              <button
                onClick={() => navigate("/workgalley")}
                className="px-8 py-3 bg-blue-600 text-white font-bold rounded-lg shadow-2xl hover:bg-blue-700 hover:-translate-y-1 transition-all"
              >
                View My Work
              </button>
            </div>
          </div>

          {/* Photo */}
          <div className="relative group flex justify-center items-center">
  
  {/* Glow effect */}
  <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full blur opacity-25 group-hover:opacity-60 transition duration-500"></div>

  {/* Image */}
  <img
    src={image}
    alt="Alice"
    className="relative h-60 w-60 object-cover rounded-full border-4 border-white shadow-2xl transition-transform duration-500 group-hover:scale-105"
  />

</div>
        </div>
      </div>

      {/* Services Section */}
      <div className="max-w-7xl mx-auto py-20 px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900">My Services</h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto font-bold text-2xl py-10 text-xl">
            I provide creative and professional  <br></br> <span></span>design solutions to bring your
            ideas to life.
          </p>
        </div>

        <div className=" grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-gradient-to-r from-blue-600 to-indigo-500 text-white p-8 rounded-2xl shadow-xl hover:scale-105 transform transition duration-500"
            >
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-100 mb-6">{service.description}</p>
              <a
                href="#"
                className="inline-block px-5 py-2 bg-white text-blue-600 font-semibold rounded-full hover:bg-gray-100 transition"
              >
                Learn More
              </a>
            </div>
          ))}
        </div>
      </div>


      <div className="max-w-7xl mx-auto py-20 px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 hover:underline hover:decoration-blue-500">
            My Skills
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto font-bold text-2xl">
            Here are some of the technologies and tools I use.
          </p>
        </div>

        <div className="flex flex-col items-center gap-4 mt-10">
          {skillsRows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className="flex gap-4 flex-wrap justify-center"
            >
              {row.map((skill) => (
                <div
                  key={skill}
                  className="px-10 py-6 bg-blue-600 text-slate-900 rounded-lg font-medium shadow-md"
                >
                  {skill}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;