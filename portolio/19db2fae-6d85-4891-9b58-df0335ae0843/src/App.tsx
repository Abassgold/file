import React, { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { BlogList } from './pages/BlogList';
import { BlogPost } from './pages/BlogPost';
import { ProjectList } from './pages/ProjectList';
import { ProjectDetail } from './pages/ProjectDetail';
export function App() {
  const [theme, setTheme] = useState('light');
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    document.documentElement.classList.toggle('dark', savedTheme === 'dark');
  }, []);
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };
  return <div className={`min-h-screen w-full transition-colors duration-300 ${theme === 'dark' ? 'bg-[#0D0D0D] text-white' : 'bg-white text-gray-900'}`}>
      <Routes>
        <Route path="/" element={<Home theme={theme} toggleTheme={toggleTheme} />} />
        <Route path="/blog" element={<BlogList theme={theme} toggleTheme={toggleTheme} />} />
        <Route path="/blog/:id" element={<BlogPost theme={theme} toggleTheme={toggleTheme} />} />
        <Route path="/projects" element={<ProjectList theme={theme} toggleTheme={toggleTheme} />} />
        <Route path="/projects/:id" element={<ProjectDetail theme={theme} toggleTheme={toggleTheme} />} />
      </Routes>
    </div>;
}