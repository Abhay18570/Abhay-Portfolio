
import './About.css'
import AbhayVitImg from '../../assets/images/Abhay-vit.jpeg';
import AbhayTeamImg from '../../assets/images/Abhay-team.jpeg';

const aboutBlocks = [
  {
    id: 1,
    title: 'Computer Engineering Student – VIT',
    bullets: [
      'Pursuing B.Tech at Vidyalankar Institute of Technology',
      'Current CGPA: 8.99 (Till Semester 3)',
    ],
    image: AbhayVitImg,
    imageAlt: 'Abhay at VIT',
  },
  {
    id: 2,
    title: "Founder & Team Lead – HackOps Hero's",
    bullets: [
      'Founded tech-focused student community',
      'Leading a team of 5+ developers',
    ],
    image: AbhayTeamImg,
    imageAlt: 'Abhay with Team',
  },
];

function About() {
  return (
    <section className="section about" id="about">
      <div className="section__container">
        <h2 className="section__title">About Me</h2>
        <p className="section__subtitle about__intro">
          Passionate full-stack developer and tech community builder. I combine academic
          excellence with hands-on project experience, creating scalable solutions while
          fostering a culture of learning and innovation.
        </p>

        <div className="about__blocks">
          {aboutBlocks.map((block) => (
            <article key={block.id} className="about__block glass-card">
              <div className="about__image-wrapper">
                <img src={block.image} alt={block.imageAlt} className="about__image" />
              </div>
              <div className="about__content">
                <h3 className="about__title">{block.title}</h3>
                <ul className="about__list">
                  {block.bullets.map((bullet, idx) => (
                    <li key={idx} className="about__item">
                      <span className="about__icon">✔</span>
                      <span>{bullet}</span>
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

export default About
