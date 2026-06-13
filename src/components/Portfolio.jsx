import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar } from '@fortawesome/free-solid-svg-icons'
import { faGithub } from '@fortawesome/free-brands-svg-icons'

export default function Portfolio() {
  const projects = [
    {
      title: 'E-Commerce-Node-ITI',
      github: 'https://github.com/Se7so27/E-Commerce-Node-ITI',
      tech: 'Node.js / Express / MongoDB',
      featured: true,
      description: 'Production-ready E-Commerce RESTful API with JWT & Google OAuth, RBAC (User, Seller, Admin), multi-vendor seller dashboard, Stripe payments, Cloudinary image management, real-time stock validation, review system, and admin panel.',
      tags: ['Node.js', 'Express', 'MongoDB', 'Stripe', 'JWT', 'Cloudinary', 'RBAC']
    },
    {
      title: 'E-Commerce-Client',
      github: 'https://github.com/Se7so27/E-commrece-client',
      tech: 'Angular 20',
      featured: true,
      description: 'Enterprise-grade Angular frontend for the E-Commerce platform with zoneless architecture & Signals, buyer/seller/admin dashboards, Stripe checkout, order timeline, sales analytics, revenue charts, and CSV export.',
      tags: ['Angular 20', 'TypeScript', 'Signals', 'Tailwind CSS', 'PrimeNG', 'Stripe']
    },
    {
      title: 'ALS Detection System',
      github: 'https://github.com/Se7so27/ALSDetection',
      tech: 'ASP.NET MVC',
      description: 'Web application integrating ResNet deep learning with EMG hardware signals to diagnose ALS disease. Healthcare-focused medical diagnosis system.',
      tags: ['ASP.NET', 'ResNet', 'Deep Learning', 'EMG', 'C#', 'HTML']
    },
    {
      title: 'JOB-Site',
      github: 'https://github.com/Se7so27/JOB-Site',
      tech: 'Vue 3 / Vite',
      description: 'Job listing and recruitment platform with role-based routing, Pinia state management, and RESTful integration for employer/candidate/admin workflows.',
      tags: ['Vue 3', 'Vite', 'Pinia', 'REST API']
    },
    {
      title: 'ITI-Blog',
      github: 'https://github.com/Se7so27/ITI-Blog',
      tech: 'Vue.js',
      description: 'Full-featured blogging platform built as part of ITI training with post creation, management, and user interaction features.',
      tags: ['Vue.js', 'Blog', 'CRUD']
    },
    {
      title: 'DBMS',
      github: 'https://github.com/Se7so27/DBMS-',
      tech: 'Shell Scripts',
      description: 'Shell script-based Database Management System with relational operations, system architecture diagrams, and database utilities.',
      tags: ['Bash', 'Shell Script', 'Relational DB']
    },
    {
      title: 'E-Learning-System',
      github: 'https://github.com/Se7so27/E-Learning-System',
      tech: 'JavaScript ES6',
      description: 'Learning management system built with vanilla JavaScript ES6 and modern web standards, demonstrating strong frontend fundamentals.',
      tags: ['JavaScript', 'ES6', 'LMS']
    },
    {
      title: 'Cs50',
      github: 'https://github.com/Se7so27/Cs50',
      tech: 'Python / JavaScript',
      description: 'Web programming coursework from CS50 covering full-stack development with Python for backend logic and JavaScript for frontend interactivity.',
      tags: ['Python', 'JavaScript', 'CS50']
    },
    {
      title: 'SpendSmartMVC',
      github: 'https://github.com/Se7so27/SpendSmartMVC',
      tech: 'MVC Architecture',
      description: 'Financial management application using MVC architectural pattern for expense tracking and financial management.',
      tags: ['MVC', 'HTML', 'Finance']
    },
    {
      title: 'odoo_ITI',
      github: 'https://github.com/Se7so27/odoo_ITI',
      tech: 'Odoo ERP',
      description: 'Enterprise Odoo implementation with modules for Accounting, CRM, eCommerce, Warehouse, HR, Manufacturing, and multi-company support.',
      tags: ['Odoo', 'ERP', 'Python', 'PostgreSQL']
    },
    {
      title: 'Fishing Bugs Lab',
      github: 'https://github.com/Se7so27/fishing-bugs-minia',
      tech: 'Ruby on Rails',
      description: 'Rails debugging challenge project with intentionally introduced bugs for learning debugging skills, MVC architecture, and Rails best practices.',
      tags: ['Ruby on Rails', 'Debugging', 'MVC']
    },
    {
      title: 'new-rails-minia',
      github: 'https://github.com/Se7so27/new-rails-minia',
      tech: 'Ruby on Rails',
      description: 'Rails framework mini-project demonstrating MVC architecture implementations and Rails conventions.',
      tags: ['Ruby on Rails', 'MVC']
    }
  ]

  return (
    <section id="portfolio" className="py-16 bg-base-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Portfolio & Projects</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {projects.map((project) => (
            <div key={project.title} className="card bg-base-200 shadow-md hover:shadow-xl transition-shadow">
              <div className="card-body">
                <div className="flex items-start justify-between mb-2">
                  <span className="badge badge-primary badge-sm">{project.tech}</span>
                  {project.featured && (
                    <span className="badge badge-soft badge-warning gap-1">
                      <FontAwesomeIcon icon={faStar} className="text-xs" />
                      Featured
                    </span>
                  )}
                </div>
                <h3 className="card-title text-lg">{project.title}</h3>
                <p className="text-base-content/70 text-sm">{project.description}</p>
                <div className="card-actions mt-4 items-center">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                  >
                    <FontAwesomeIcon icon={faGithub} />
                    View on GitHub
                  </a>
                  <div className="flex flex-wrap gap-1 ml-auto">
                    {project.tags.map((tag) => (
                      <span key={tag} className="badge badge-ghost badge-sm">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
