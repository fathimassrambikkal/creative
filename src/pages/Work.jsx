import React from 'react';
import { Link } from 'react-router-dom';
import beckn from '../assets/beckn.webp';
import innomation from '../assets/innomation.webp';
import Nutriventia from '../assets/Nutriventia.webp';
import prowiz from '../assets/prowiz.webp';
import { MdArrowOutward } from "react-icons/md";

function Work() {
  const works = [
    { img: beckn, title: 'Beckn', tags: ['Development', 'Maintenance', 'UI/Ux'], link: '/beckn' },
    { img: innomation, title: 'Innomation', tags: ['UI/Ux', 'Development', 'Marketing'], link: '/innomation' },
    { img: Nutriventia, title: 'Nutriventia', tags: ['UI/Ux', 'Development', 'Maintenance'], link: '/nutriventia' },
    { img: prowiz, title: 'Prowiz', tags: ['UI/Ux', 'Development', 'Marketing'], link: '/prowiz' },
  ];

  return (
    <section className='min-h-screen bg-black text-white p-10 md:p-20'>
      {/* Header */}
      <div className='flex flex-col md:flex-row justify-between mb-16'>
        <span className='text-lg mb-4 md:mb-0'>Recent Works</span>
        <h1 className='text-5xl md:text-7xl font-bold uppercase'>Recent Work</h1>
      </div>

      {/* Works Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16'>
        {works.map((work, index) => (
          <Link
            key={index}
            to={work.link}
            className='relative group flex flex-col rounded-2xl overflow-hidden'
          >
            <img
              src={work.img}
              alt={work.title}
              className='rounded-2xl w-full h-[40vw] object-cover transform group-hover:scale-105 transition-transform duration-500'
            />

            {/* Overlay Glassmorphic View More */}
            <div className='absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
              <div className='w-40 h-14 flex items-center justify-center bg-white/10 backdrop-blur-md rounded-full'>
                <div className='flex items-center gap-1 uppercase text-white font-semibold text-2xl uppercase'>
                  <span>View </span>
                  
                </div>
              </div>
            </div>

            {/* Title & Tags below image */}
            <div className='flex justify-between items-center mt-4 flex-wrap gap-2'>
              <h2 className='text-2xl md:text-4xl'>{work.title}</h2>
              <div className='flex gap-2 flex-wrap'>
                {work.tags.map((tag, idx) => (
                  <span key={idx} className='px-4 py-1 rounded-full border border-white'>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Main View More Button */}
      <div className='mt-20 flex justify-center'>
        <Link 
          to="/Work"
          className="relative group cursor-pointer transition-all duration-300 flex items-center gap-3  hover:scale-105"
        >
          <p className='uppercase text-lg tracking-wider relative'>
            View More Works
            <span className="absolute left-0 bottom-0 h-[2px] bg-white w-1/4 group-hover:w-full transition-all duration-500"></span>
          </p>
          <MdArrowOutward 
            className="transform rotate-0 group-hover:rotate-45 transition-transform duration-500 text-xl text-blue-900"
          />
        </Link>
      </div>
    </section>
  );
}

export default Work;
