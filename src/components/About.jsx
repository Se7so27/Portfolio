import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faDownload, faMapMarkerAlt, faPhone, faEnvelope } from '@fortawesome/free-solid-svg-icons'
import { faGithub, faLinkedin, faKaggle } from '@fortawesome/free-brands-svg-icons'
import avatarImg from '../assets/Isaac.jpeg'
import itiImg from '../assets/ITI.jpeg'
import miniaImg from '../assets/ENG.Minia.jpg'
import stemImg from '../assets/StemAssiut.jpg'

export default function About() {
  return (
    <section id="about" className="py-16 bg-base-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">About Me</h2>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <div className="lg:w-1/3 flex flex-col items-center lg:items-start">
            <div className="avatar mb-4">
              <div className="w-48 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                <img src={avatarImg} alt="Isaac Nady Gad Gawergy" />
              </div>
            </div>
            <h3 className="text-2xl font-bold">Isaac Nady Gad Gawergy</h3>
            <p className="text-lg text-primary font-semibold">Full-Stack Web Developer</p>

            <div className="mt-4 space-y-2 text-base-content/70">
              <p><FontAwesomeIcon icon={faMapMarkerAlt} className="mr-2" />Minya, Egypt</p>
              <p><FontAwesomeIcon icon={faPhone} className="mr-2" />+201129672013</p>
              <p><FontAwesomeIcon icon={faEnvelope} className="mr-2" />isaacgawergy@gmail.com</p>
            </div>

            <div className="flex gap-4 mt-4">
              <a href="https://github.com/Se7so27" target="_blank" rel="noopener noreferrer" className="text-2xl hover:text-primary transition-colors">
                <FontAwesomeIcon icon={faGithub} />
              </a>
              <a href="https://linkedin.com/in/isaac-nady-gad-gawergy-" target="_blank" rel="noopener noreferrer" className="text-2xl hover:text-primary transition-colors">
                <FontAwesomeIcon icon={faLinkedin} />
              </a>
              <a href="https://kaggle.com/isaacngawergy" target="_blank" rel="noopener noreferrer" className="text-2xl hover:text-primary transition-colors">
                <FontAwesomeIcon icon={faKaggle} />
              </a>
            </div>

            <a href="/resume.pdf" download className="btn btn-primary mt-6">
              <FontAwesomeIcon icon={faDownload} className="mr-2" />
              Download Resume
            </a>
          </div>

          <div className="lg:w-2/3 space-y-8">
            <div>
              <h4 className="text-xl font-bold mb-3">Professional Summary</h4>
              <p className="text-base-content/80 leading-relaxed">
                Full-Stack Web Developer currently completing the Open Source Application Development track
                at ITI, skilled in Node.js, Angular, Vue.js, and MongoDB. Experienced in building RESTful APIs,
                database-driven applications, and microservices. Strong problem-solver with hands-on experience
                building scalable full-stack solutions using modern JavaScript/TypeScript ecosystems.
              </p>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-3">Education</h4>
              <div className="space-y-4">
                <div className="card bg-base-200 card-side flex-col sm:flex-row">
                  <figure className="sm:w-48 shrink-0">
                    <img src={itiImg} alt="ITI" className="h-full w-full object-cover" />
                  </figure>
                  <div className="card-body">
                    <h5 className="card-title"><a href="https://iti.gov.eg/home" target="_blank" rel="noopener noreferrer" className="link link-hover">Information Technology Institute (ITI)</a></h5>
                    <p className="text-sm text-primary font-medium">Professional Training Program, Open Source Application Development | Minya | 10.2025 – Current</p>
                    <ul className="list-disc list-inside text-base-content/70 mt-2 space-y-1">
                      <li><strong>E-Commerce Platform</strong> — Full-stack (MEAN) e-commerce: Node.js/Express/MongoDB API (JWT auth, Stripe, cart/checkout, RBAC) + Angular 20 client (Signals, Tailwind CSS, PrimeNG) — buyer/seller/admin dashboards</li>
                      <li><strong>Job Board Platform</strong> — Vue 3 SPA with role-based routing, Pinia state management, and RESTful integration for employer/candidate/admin workflows</li>
                      <li><strong>DBMS Shell Script</strong> — Database management system built entirely in bash shell script with relational operations</li>
                    </ul>
                  </div>
                </div>

                <div className="card bg-base-200 card-side flex-col sm:flex-row">
                  <figure className="sm:w-48 shrink-0">
                    <img src={miniaImg} alt="Minya University" className="h-full w-full object-cover" />
                  </figure>
                  <div className="card-body">
                    <h5 className="card-title"><a href="https://www.minia.edu.eg/Minia/" target="_blank" rel="noopener noreferrer" className="link link-hover">Minya University</a></h5>
                    <p className="text-sm text-primary font-medium">B.Sc. Biomedical Engineering | Minya | 2020–2025</p>
                    <ul className="list-disc list-inside text-base-content/70 mt-2 space-y-1">
                      <li><strong>ALS Detection System</strong> — ASP.NET MVC web app integrating ResNet deep learning with EMG hardware signals to diagnose ALS disease</li>
                    </ul>
                  </div>
                </div>

                <div className="card bg-base-200 card-side flex-col sm:flex-row">
                  <figure className="sm:w-48 shrink-0">
                    <img src={stemImg} alt="STEM Assiut" className="h-full w-full object-cover" />
                  </figure>
                  <div className="card-body">
                    <h5 className="card-title"><a href="https://stemassiut.tech/" target="_blank" rel="noopener noreferrer" className="link link-hover">STEM Assiut</a></h5>
                    <p className="text-sm text-primary font-medium">High School | Assiut | 2017–2020</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-3">Work Experience</h4>
              <div className="space-y-4">
                <div className="card bg-base-200">
                  <div className="card-body">
                    <h5 className="card-title">El Nile for Real Estate Marketing</h5>
                    <p className="text-sm text-primary font-medium">Sales Specialist | Minya | 08.2023 – 08.2024</p>
                    <ul className="list-disc list-inside text-base-content/70 mt-2 space-y-1">
                      <li>Negotiated and closed 10+ property deals through market research and personalized client consultations</li>
                      <li>Increased sales revenue by 30% with a growing base of returning clients</li>
                    </ul>
                  </div>
                </div>

                <div className="card bg-base-200">
                  <div className="card-body">
                    <h5 className="card-title">MR Academy</h5>
                    <p className="text-sm text-primary font-medium">Technical Support | Minya | 07.2022 – 07.2023</p>
                    <ul className="list-disc list-inside text-base-content/70 mt-2 space-y-1">
                      <li>Managed student inquiries and course enrollments, increasing enrollments by 25%</li>
                      <li>Improved customer satisfaction to 90% by providing clear and efficient support</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
