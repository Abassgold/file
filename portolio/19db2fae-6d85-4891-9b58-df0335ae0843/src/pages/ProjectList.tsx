import React from 'react';
import { motion } from 'framer-motion';
import { ProjectCard } from '../components/ProjectCard';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
interface ProjectListProps {
  theme: string;
  toggleTheme: () => void;
}
export const ProjectList: React.FC<ProjectListProps> = ({
  theme,
  toggleTheme
}) => {
  const projects = [{
    id: 'fintrack-dashboard',
    title: 'FinTrack Dashboard',
    description: 'A comprehensive financial tracking platform with real-time data visualization and expense management.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    tags: ['React', 'Node.js', 'MongoDB', 'D3.js'],
    demoUrl: 'https://example.com',
    repoUrl: 'https://github.com'
  }, {
    id: 'taskflow',
    title: 'TaskFlow',
    description: 'An automated workflow management system that helps teams streamline their processes and improve productivity.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    tags: ['Next.js', 'Express', 'MongoDB', 'WebSockets'],
    demoUrl: 'https://example.com',
    repoUrl: 'https://github.com'
  }, {
    id: 'payease',
    title: 'PayEase',
    description: 'A secure payment processing solution for small businesses with integrated invoice management.',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    tags: ['React', 'Node.js', 'Stripe API', 'MongoDB'],
    demoUrl: 'https://example.com',
    repoUrl: 'https://github.com'
  }, {
    id: 'devconnect',
    title: 'DevConnect',
    description: 'A social platform for developers to share projects, collaborate, and get feedback from the community.',
    image: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    tags: ['React', 'GraphQL', 'Node.js', 'MongoDB'],
    demoUrl: 'https://example.com',
    repoUrl: 'https://github.com'
  }, {
    id: 'cloudstore',
    title: 'CloudStore',
    description: 'A scalable cloud storage solution with advanced file management and sharing capabilities.',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    tags: ['React', 'Firebase', 'Node.js', 'Express'],
    demoUrl: 'https://example.com',
    repoUrl: 'https://github.com'
  }, {
    id: 'ai-content-generator',
    title: 'AI Content Generator',
    description: 'An AI-powered tool that generates high-quality content for blogs, social media, and marketing materials.',
    image: 'https://images.unsplash.com/photo-1677442135136-760302cb3148?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    tags: ['Next.js', 'OpenAI API', 'Node.js', 'MongoDB'],
    demoUrl: 'https://example.com',
    repoUrl: 'https://github.com'
  }, {
    id: 'e-learning-platform',
    title: 'E-Learning Platform',
    description: 'A comprehensive online learning platform with course management, video streaming, and progress tracking.',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80',
    tags: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'AWS S3'],
    demoUrl: 'https://example.com',
    repoUrl: 'https://github.com'
  }, {
    id: 'inventory-system',
    title: 'Inventory Management System',
    description: 'A robust inventory tracking solution for small businesses with barcode scanning and reporting features.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    tags: ['React', 'Express', 'MySQL', 'Chart.js'],
    demoUrl: 'https://example.com',
    repoUrl: 'https://github.com'
  }];
  return <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main className="pt-20">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-6xl mx-auto">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.5
          }}>
              <h1 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                All Projects
              </h1>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => <motion.div key={project.id} initial={{
                opacity: 0,
                y: 20
              }} animate={{
                opacity: 1,
                y: 0
              }} transition={{
                duration: 0.5,
                delay: index * 0.1
              }}>
                    <ProjectCard {...project} />
                  </motion.div>)}
              </div>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </>;
};