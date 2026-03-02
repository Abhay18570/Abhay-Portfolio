import { useState } from 'react'
import './Testimonials.css'
import { testimonialsData } from '../../data/testimonialsData'

function Testimonials() {
  const [formData, setFormData] = useState({ name: '', feedback: '' })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleFormSubmit = (e) => {
    e.preventDefault()
    console.log('Testimonial Submitted:', formData)
    setFormData({ name: '', feedback: '' })
    alert('Thank you for your feedback! Your testimonial has been submitted.')
  }

  return (
    <section className="section testimonials" id="testimonials">
      <div className="container">
        <div className="testimonials__header">
          <h2 className="section__title">Testimonials</h2>
          <p className="section__subtitle">
            What people say about working with me and collaborating on projects.
          </p>

          <div className="testimonials__buttons">
            <button className="btn btn--primary">Share Your Experience →</button>
            <button className="btn btn--secondary">View All Testimonials →</button>
          </div>
        </div>

        <div className="testimonials__grid">
          {testimonialsData.map((testimonial) => (
            <article key={testimonial.id} className="testimonials__card">
              <div className="testimonials__icon">"</div>
              <p className="testimonials__quote">{testimonial.quote}</p>
              <div className="testimonials__author">
                <h3>{testimonial.name}</h3>
                <span>{testimonial.role}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="testimonials__form-section">
          <div className="testimonials__form-header">
            <h3 className="testimonials__form-title">Leave a Testimonial</h3>
            <p className="testimonials__form-subtitle">
              Share your experience working with me.
            </p>
          </div>

          <form className="testimonials__form" onSubmit={handleFormSubmit}>
            <div className="form__group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleInputChange}
                className="form__input"
                required
              />
            </div>

            <div className="form__group">
              <textarea
                name="feedback"
                placeholder="Your feedback or testimonial (min 10 characters)"
                value={formData.feedback}
                onChange={handleInputChange}
                className="form__textarea"
                rows="5"
                minLength="10"
                required
              />
            </div>

            <button type="submit" className="btn btn--primary testimonials__submit">
              Submit Testimonial
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
