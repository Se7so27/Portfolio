import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFacebook, faTwitter, faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons'
import { faEnvelope, faPhone, faMapMarkerAlt } from '@fortawesome/free-solid-svg-icons'

export default function Footer() {
  const socialLinks = [
    { icon: faFacebook, href: 'https://facebook.com/isaacnady', label: 'Facebook' },
    { icon: faTwitter, href: 'https://twitter.com/isaacnady', label: 'Twitter' },
    { icon: faLinkedin, href: 'https://linkedin.com/in/isaac-nady-gad-gawergy-', label: 'LinkedIn' },
    { icon: faGithub, href: 'https://github.com/Se7so27', label: 'GitHub' }
  ]

  return (
    <footer id="contact" className="footer bg-base-200 text-base-content p-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <nav>
            <h6 className="footer-title">Contact Info</h6>
            <div className="space-y-2">
              <p><FontAwesomeIcon icon={faMapMarkerAlt} className="mr-2" />Minya, Egypt</p>
              <p><FontAwesomeIcon icon={faPhone} className="mr-2" />+201129672013</p>
              <p><FontAwesomeIcon icon={faEnvelope} className="mr-2" />isaacgawergy@gmail.com</p>
            </div>
          </nav>

          <nav>
            <h6 className="footer-title">Quick Links</h6>
            <div className="flex flex-col gap-2">
              <a href="#about" className="link link-hover">About Me</a>
              <a href="#skills" className="link link-hover">Skills</a>
              <a href="#portfolio" className="link link-hover">Portfolio</a>
              <a href="#contact" className="link link-hover">Contact</a>
            </div>
          </nav>

          <nav>
            <h6 className="footer-title">Follow Me</h6>
            <div className="flex gap-4 mt-2">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-soft btn-neutral btn-square text-xl hover:text-primary transition-colors"
                  aria-label={link.label}
                >
                  <FontAwesomeIcon icon={link.icon} />
                </a>
              ))}
            </div>
          </nav>
        </div>

        <div className="divider my-6"></div>

        <div className="text-center text-sm text-base-content/60">
          <p>&copy; {new Date().getFullYear()} Isaac Nady Gad Gawergy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
