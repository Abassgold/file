import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
interface BlogPostProps {
  theme: string;
  toggleTheme: () => void;
}
export const BlogPost: React.FC<BlogPostProps> = ({
  theme,
  toggleTheme
}) => {
  const {
    id
  } = useParams();
  // In a real application, you would fetch the blog data based on the ID
  // For now, we'll use mock data
  const blogs = {
    'building-scalable-apis': {
      title: 'Building Scalable APIs with Node.js and Express',
      content: `
        <p>Creating scalable and maintainable APIs is essential for modern web applications. In this article, we'll explore best practices for building RESTful APIs using Node.js and Express that can handle increasing loads and remain maintainable as your codebase grows.</p>
        <h2>Structuring Your API</h2>
        <p>One of the most important aspects of building a scalable API is proper organization of your codebase. A well-structured project makes it easier to maintain, test, and extend your API as requirements change.</p>
        <h3>Folder Structure</h3>
        <p>Consider organizing your API using a feature-based or domain-driven structure:</p>
        <pre><code>
        /src
          /api
            /users
              user.controller.js
              user.service.js
              user.model.js
              user.routes.js
            /products
              product.controller.js
              product.service.js
              product.model.js
              product.routes.js
          /middleware
          /utils
          /config
          app.js
          server.js
        </code></pre>
        <h3>Separation of Concerns</h3>
        <p>Divide your code into distinct layers:</p>
        <ul>
          <li><strong>Routes</strong>: Define API endpoints and HTTP methods</li>
          <li><strong>Controllers</strong>: Handle HTTP requests and responses</li>
          <li><strong>Services</strong>: Implement business logic</li>
          <li><strong>Models</strong>: Define data structures and database interactions</li>
        </ul>
        <h2>Error Handling</h2>
        <p>Proper error handling is crucial for building robust APIs. Implement a centralized error handling middleware to catch and process errors consistently:</p>
        <pre><code>
        // errorHandler.js
        const errorHandler = (err, req, res, next) => {
          const statusCode = err.statusCode || 500;
          res.status(statusCode).json({
            status: 'error',
            statusCode,
            message: err.message,
            ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
          });
        };
        module.exports = errorHandler;
        </code></pre>
        <h2>Authentication and Authorization</h2>
        <p>Secure your API using JSON Web Tokens (JWT) for authentication. Implement middleware to verify tokens and check permissions:</p>
        <pre><code>
        // authMiddleware.js
        const jwt = require('jsonwebtoken');
        const authenticate = (req, res, next) => {
          try {
            const token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = decoded;
            next();
          } catch (error) {
            res.status(401).json({ message: 'Authentication failed' });
          }
        };
        module.exports = authenticate;
        </code></pre>
        <h2>Rate Limiting</h2>
        <p>Protect your API from abuse and ensure fair usage by implementing rate limiting:</p>
        <pre><code>
        const rateLimit = require('express-rate-limit');
        const apiLimiter = rateLimit({
          windowMs: 15 * 60 * 1000, // 15 minutes
          max: 100, // limit each IP to 100 requests per windowMs
          message: 'Too many requests from this IP, please try again after 15 minutes'
        });
        app.use('/api/', apiLimiter);
        </code></pre>
        <h2>Validation</h2>
        <p>Always validate incoming data to prevent security vulnerabilities and ensure data integrity:</p>
        <pre><code>
        const { body, validationResult } = require('express-validator');
        router.post('/users',
          [
            body('email').isEmail(),
            body('password').isLength({ min: 6 }),
            body('name').not().isEmpty()
          ],
          (req, res) => {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
              return res.status(400).json({ errors: errors.array() });
            }
            // Process valid request
          }
        );
        </code></pre>
        <h2>Documentation</h2>
        <p>Well-documented APIs are easier to use and maintain. Consider using tools like Swagger or OpenAPI to document your endpoints:</p>
        <pre><code>
        const swaggerJsdoc = require('swagger-jsdoc');
        const swaggerUi = require('swagger-ui-express');
        const options = {
          definition: {
            openapi: '3.0.0',
            info: {
              title: 'My API',
              version: '1.0.0',
            },
          },
          apis: ['./src/api/**/*.routes.js'],
        };
        const specs = swaggerJsdoc(options);
        app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));
        </code></pre>
        <h2>Conclusion</h2>
        <p>Building scalable APIs with Node.js and Express requires careful planning and adherence to best practices. By properly structuring your code, implementing error handling, securing endpoints, and documenting your API, you can create robust services that scale with your application's needs.</p>
        <p>Remember that scalability isn't just about handling more traffic—it's also about creating maintainable code that can evolve over time. Invest in good architecture early, and your future self (and team members) will thank you.</p>
      `,
      date: 'June 15, 2023',
      readTime: '8 min read',
      author: 'Azeez Abass',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      tags: ['Node.js', 'Express', 'API', 'Backend']
    },
    // Add other blog posts here with similar structure
    default: {
      title: 'Blog Post Not Found',
      content: '<p>The requested blog post could not be found.</p>',
      date: '',
      readTime: '',
      author: '',
      image: 'https://images.unsplash.com/photo-1594322436404-5a0526db4d13?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2029&q=80',
      tags: []
    }
  };
  const blog = blogs[id] || blogs.default;
  return <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main className="pt-20">
        <div className="container mx-auto px-4 py-12">
          <Link to="/blog" className="inline-flex items-center mb-8 text-blue-600 hover:text-blue-700 transition-colors">
            <ArrowLeft size={16} className="mr-2" />
            Back to Blog
          </Link>
          <div className="max-w-3xl mx-auto">
            <motion.article initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.5
          }}>
              <h1 className="text-3xl md:text-4xl font-bold mb-6">
                {blog.title}
              </h1>
              <div className="flex flex-wrap items-center text-sm text-gray-500 dark:text-gray-400 mb-8 gap-x-6 gap-y-2">
                {blog.author && <div className="flex items-center">
                    <User size={14} className="mr-1" />
                    <span>{blog.author}</span>
                  </div>}
                {blog.date && <div className="flex items-center">
                    <Calendar size={14} className="mr-1" />
                    <span>{blog.date}</span>
                  </div>}
                {blog.readTime && <div className="flex items-center">
                    <Clock size={14} className="mr-1" />
                    <span>{blog.readTime}</span>
                  </div>}
              </div>
              {blog.tags && blog.tags.length > 0 && <div className="mb-8 flex flex-wrap gap-2">
                  {blog.tags.map(tag => <span key={tag} className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-xs font-medium">
                      {tag}
                    </span>)}
                </div>}
              {blog.image && <div className="w-full h-80 bg-cover bg-center rounded-xl mb-8" style={{
              backgroundImage: `url(${blog.image})`
            }}></div>}
              <div className="prose prose-lg dark:prose-invert max-w-none" dangerouslySetInnerHTML={{
              __html: blog.content
            }}></div>
            </motion.article>
          </div>
        </div>
      </main>
      <Footer />
    </>;
};