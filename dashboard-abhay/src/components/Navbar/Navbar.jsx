import './Navbar.css'
import ResumePDF from '../../assets/images/Abhay_Sonone.Resume.pdf'

const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'tech', label: 'Tech Stack' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' },
]

function Navbar() {
  return (
    <nav className="navbar glass-card">
      <div className="container navbar__content">
        <div className="navbar__logo" aria-label="Abhay Sonone">
          AS
        </div>
        <div className="navbar__links">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} className="navbar__link">
              {link.label}
            </a>
          ))}
        </div>
        <a className="btn btn--primary navbar__resume" href={ResumePDF} download="Abhay_Sonone_Resume.pdf">
          Download Resume
        </a>
      </div>
    </nav>
  )
}

export default Navbar
