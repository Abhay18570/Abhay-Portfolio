import './Contact.css'

const socialLinks = [
  { 
    id: 'github', 
    label: 'GitHub', 
    href: 'https://github.com/', 
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' 
  },
  { 
    id: 'linkedin', 
    label: 'LinkedIn', 
    href: 'https://linkedin.com/', 
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg' 
  },
  { 
    id: 'email', 
    label: 'Email', 
    href: 'mailto:hello@example.com', 
    icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/gmail.svg' 
  },
]

function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="container contact__content">
        <div>
          <h2 className="section__title">Contact</h2>
          <p className="section__subtitle">
            Have a project in mind or want to collaborate? Let us connect and build
            something impactful together.
          </p>
          <div className="contact__links">
            {socialLinks.map((link) => (
              <a key={link.id} href={link.href} className="contact__link" target="_blank" rel="noopener noreferrer">
                <img src={link.icon} alt={link.label} className="contact__icon" />
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <form className="contact__form">
          <label>
            Name
            <input type="text" name="name" placeholder="Your name" />
          </label>
          <label>
            Email
            <input type="email" name="email" placeholder="you@email.com" />
          </label>
          <label>
            Message
            <textarea name="message" rows="4" placeholder="Tell me about your project" />
          </label>
          <button type="submit" className="btn btn--primary">
            Send Message
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact
