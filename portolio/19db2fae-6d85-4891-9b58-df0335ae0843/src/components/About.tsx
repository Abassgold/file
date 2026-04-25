import React from 'react';
import { motion } from 'framer-motion';
export const About = () => {
  return <section id="about" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div className="max-w-5xl mx-auto" initial={{
        opacity: 0,
        y: 20
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.8
      }}>
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center relative inline-block">
            About Me
            <span className="absolute bottom-0 left-0 w-full h-1 bg-blue-600 transform translate-y-2"></span>
          </h2>
          <div className="flex flex-col md:flex-row gap-10 items-center">
            <div className="md:w-1/3 flex justify-center">
              <motion.div className="rounded-full overflow-hidden border-4 border-blue-600 w-64 h-64 shadow-xl" initial={{
              opacity: 0,
              scale: 0.8
            }} whileInView={{
              opacity: 1,
              scale: 1
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.5
            }}>
                <img src="https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" alt="Azeez Abass" className="w-full h-full object-cover" />
              </motion.div>
            </div>
            <div className="md:w-2/3 space-y-6">
              <p className="text-lg text-gray-600 dark:text-gray-300">
                I'm a passionate Full-Stack Developer specializing in the MERN
                stack with over 5 years of professional experience building web
                applications and software solutions. My journey in tech began
                with a deep curiosity about how digital products work, which
                evolved into a career focused on creating elegant solutions to
                complex problems.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                I have a particular interest in fintech, SaaS products, and
                automation tools, where I've helped startups and established
                companies alike to build scalable, user-friendly applications.
                My approach combines technical expertise with a keen eye for
                user experience, ensuring that the solutions I build are not
                just functional but also intuitive and enjoyable to use.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                When I'm not coding, I enjoy contributing to open-source
                projects, mentoring junior developers, and staying updated with
                the latest technologies and industry trends. I'm always looking
                for new challenges and opportunities to grow as a developer.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>;
};