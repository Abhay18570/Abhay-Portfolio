import './Education.css'
import { educationData } from '../../data/educationData'

function Education() {
  return (
    <section className="section education" id="education">
      <div className="container">
        <div className="education__header">
          <h2 className="section__title">Education</h2>
          <p className="section__subtitle">
            A comprehensive overview of my academic journey and institutions that shaped
            my engineering and problem-solving mindset.
          </p>
        </div>

        <div className="education__grid">
          {educationData.map((item) => (
            <article key={item.id} className="education__card">
              <div className="education__icon-wrapper">
                <span className="education__icon">{item.icon}</span>
              </div>

              <div className="education__card-content">
                <h3 className="education__degree">{item.degree}</h3>

                <p className="education__institution">{item.institution}</p>

                <span className="education__duration-badge">{item.duration}</span>

                <ul className="education__highlights">
                  {item.highlights.map((highlight, idx) => (
                    <li key={idx} className="education__highlight-item">
                      <span className="education__check">✔</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
