import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faDownload, faMapMarkerAlt, faPhone, faEnvelope } from '@fortawesome/free-solid-svg-icons'
import { faGithub, faLinkedin, faKaggle } from '@fortawesome/free-brands-svg-icons'
import avatarImg from '../assets/Isaac.jpeg'
import itiImg from '../assets/ITI.jpeg'
import miniaImg from '../assets/ENG.Minia.jpg'
import stemImg from '../assets/StemAssiut.jpg'

const profile = {
  name: 'Isaac Nady Gad Gawergy',
  title: 'Full-Stack Web Developer',
  avatar: avatarImg,
  location: 'Minya, Egypt',
  phone: '+201129672013',
  email: 'isaacgawergy@gmail.com',
  resumeUrl: '/resume.pdf',
  socialLinks: [
    { icon: 'faGithub', href: 'https://github.com/Se7so27' },
    { icon: 'faLinkedin', href: 'https://linkedin.com/in/isaac-nady-gad-gawergy-' },
    { icon: 'faKaggle', href: 'https://kaggle.com/isaacngawergy' },
  ],
  summary: 'Full-Stack Web Developer currently completing the Open Source Application Development track at ITI, skilled in Node.js, Angular, Vue.js, and MongoDB. Experienced in building RESTful APIs, database-driven applications, and microservices. Strong problem-solver with hands-on experience building scalable full-stack solutions using modern JavaScript/TypeScript ecosystems.',
}

const education = [
  {
    name: 'Information Technology Institute (ITI)',
    url: 'https://iti.gov.eg/home',
    image: itiImg,
    subtitle: 'Professional Training Program, Open Source Application Development | Minya | 10.2025 – Current',
    highlights: [
      'E-Commerce Platform — Full-stack (MEAN) e-commerce: Node.js/Express/MongoDB API (JWT auth, Stripe, cart/checkout, RBAC) + Angular 20 client (Signals, Tailwind CSS, PrimeNG) — buyer/seller/admin dashboards',
      'Job Board Platform — Vue 3 SPA with role-based routing, Pinia state management, and RESTful integration for employer/candidate/admin workflows',
      'DBMS Shell Script — Database management system built entirely in bash shell script with relational operations',
    ],
  },
  {
    name: 'Minya University',
    url: 'https://www.minia.edu.eg/Minia/',
    image: miniaImg,
    subtitle: 'B.Sc. Biomedical Engineering | Minya | 2020–2025',
    highlights: [
      'ALS Detection System — ASP.NET MVC web app integrating ResNet deep learning with EMG hardware signals to diagnose ALS disease',
    ],
  },
  {
    name: 'STEM Assiut',
    url: 'https://stemassiut.tech/',
    image: stemImg,
    subtitle: 'High School | Assiut | 2017–2020',
    highlights: [],
  },
]

const experience = [
  {
    company: 'El Nile for Real Estate Marketing',
    role: 'Sales Specialist',
    location: 'Minya',
    period: '08.2023 – 08.2024',
    highlights: [
      'Negotiated and closed 10+ property deals through market research and personalized client consultations',
      'Increased sales revenue by 30% with a growing base of returning clients',
    ],
  },
  {
    company: 'MR Academy',
    role: 'Technical Support',
    location: 'Minya',
    period: '07.2022 – 07.2023',
    highlights: [
      'Managed student inquiries and course enrollments, increasing enrollments by 25%',
      'Improved customer satisfaction to 90% by providing clear and efficient support',
    ],
  },
]

const faIcons = { faGithub, faLinkedin, faKaggle, faMapMarkerAlt, faPhone, faEnvelope }

function SocialLinks({ links }) {
  return links.map((link) => (
    <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer"
       className="text-2xl hover:text-primary transition-colors">
      <FontAwesomeIcon icon={faIcons[link.icon]} />
    </a>
  ))
}

function InfoCard({ image, name, url, subtitle, highlights, sideImage = true }) {
  return (
    <div className={`card bg-base-200 ${sideImage ? 'card-side flex-col sm:flex-row' : ''}`}>
      {image && sideImage && (
        <figure className="sm:w-48 shrink-0">
          <img src={image} alt={name} className="h-full w-full object-cover" />
        </figure>
      )}
      <div className="card-body">
        <h5 className="card-title">
          <a href={url} target="_blank" rel="noopener noreferrer" className="link link-hover">{name}</a>
        </h5>
        {subtitle && <p className="text-sm text-primary font-medium">{subtitle}</p>}
        {highlights && highlights.length > 0 && (
          <ul className="list-disc list-inside text-base-content/70 mt-2 space-y-1">
            {highlights.map((h, i) => <li key={i}>{h}</li>)}
          </ul>
        )}
      </div>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="py-16 bg-base-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">About Me</h2>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <div className="lg:w-1/3 flex flex-col items-center lg:items-start">
            <div className="avatar mb-4">
              <div className="w-48 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                <img src={profile.avatar} alt={profile.name} />
              </div>
            </div>
            <h3 className="text-2xl font-bold">{profile.name}</h3>
            <p className="text-lg text-primary font-semibold">{profile.title}</p>

            <div className="mt-4 space-y-2 text-base-content/70">
              <p><FontAwesomeIcon icon={faMapMarkerAlt} className="mr-2" />{profile.location}</p>
              <p><FontAwesomeIcon icon={faPhone} className="mr-2" />{profile.phone}</p>
              <p><FontAwesomeIcon icon={faEnvelope} className="mr-2" />{profile.email}</p>
            </div>

            <div className="flex gap-4 mt-4">
              <SocialLinks links={profile.socialLinks} />
            </div>

            <a href={profile.resumeUrl} download className="btn btn-primary mt-6">
              <FontAwesomeIcon icon={faDownload} className="mr-2" />
              Download Resume
            </a>
          </div>

          <div className="lg:w-2/3 space-y-8">
            <div>
              <h4 className="text-xl font-bold mb-3">Professional Summary</h4>
              <p className="text-base-content/80 leading-relaxed">{profile.summary}</p>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-3">Education</h4>
              <div className="space-y-4">
                {education.map((item) => (
                  <InfoCard key={item.name} {...item} sideImage />
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-3">Work Experience</h4>
              <div className="space-y-4">
                {experience.map((item) => (
                  <InfoCard
                    key={item.company}
                    name={item.company}
                    url="#"
                    subtitle={`${item.role} | ${item.location} | ${item.period}`}
                    highlights={item.highlights}
                    sideImage={false}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
