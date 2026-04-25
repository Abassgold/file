import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { BlogCard } from '../components/BlogCard';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
interface BlogListProps {
  theme: string;
  toggleTheme: () => void;
}
export const BlogList: React.FC<BlogListProps> = ({
  theme,
  toggleTheme
}) => {
  const blogs = [{
    id: 'building-scalable-apis',
    title: 'Building Scalable APIs with Node.js and Express',
    excerpt: 'Learn how to design and implement highly scalable RESTful APIs using Node.js and Express with best practices for error handling, validation, and authentication.',
    date: 'June 15, 2023',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    featured: true
  }, {
    id: 'react-performance',
    title: 'Optimizing React Performance',
    excerpt: "Discover techniques to improve your React application's performance through memoization, code splitting, and efficient state management.",
    date: 'May 22, 2023',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
  }, {
    id: 'typescript-tips',
    title: 'TypeScript Tips for Better Code Quality',
    excerpt: 'Explore advanced TypeScript features and patterns that can help you write more maintainable and bug-free code in your projects.',
    date: 'April 10, 2023',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80'
  }, {
    id: 'mongodb-aggregation',
    title: 'Advanced MongoDB Aggregation Pipelines',
    excerpt: "Master MongoDB's powerful aggregation framework to transform and analyze your data with complex multi-stage pipelines.",
    date: 'March 5, 2023',
    readTime: '10 min read',
    image: 'https://images.unsplash.com/photo-1489875347897-49f64b51c1f8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
  }, {
    id: 'css-grid-layouts',
    title: 'Building Complex Layouts with CSS Grid',
    excerpt: 'Learn how to create responsive and intricate web layouts using the power of CSS Grid Layout with practical examples.',
    date: 'February 18, 2023',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
  }, {
    id: 'jwt-authentication',
    title: 'Secure Authentication with JWT in Node.js',
    excerpt: 'Implement a secure authentication system using JSON Web Tokens (JWT) in your Node.js applications with best practices for security.',
    date: 'January 30, 2023',
    readTime: '9 min read',
    image: 'https://images.unsplash.com/photo-1555952494-efd681c7e3f9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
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
                Blog & Articles
              </h1>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {blogs.map((blog, index) => <motion.div key={blog.id} initial={{
                opacity: 0,
                y: 20
              }} animate={{
                opacity: 1,
                y: 0
              }} transition={{
                duration: 0.5,
                delay: index * 0.1
              }} className={blog.featured ? 'lg:col-span-2' : ''}>
                    <BlogCard {...blog} />
                  </motion.div>)}
              </div>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </>;
};