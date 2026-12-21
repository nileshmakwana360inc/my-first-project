import { CraftSection } from '../components/CraftSection'
import { NewHomesSection } from '../components/NewHomesSection'
import { StudioSection } from '../components/StudioSection'

export default function AboutPage() {
  return (
    <div className="about-page">
      <section className="about-hero" aria-labelledby="about-hero-title">
        <div className="about-hero-inner">
          <div className="about-hero-copy">
            <p className="feature-label">About us</p>
            <h1 className="about-hero-title" id="about-hero-title">
              A home is a story.<br />
              We help you tell it.
            </h1>
            <p className="about-hero-lead">
              Aurelia Estates is a studio for considered interiors—spaces shaped by light,
              material, and the way you actually live.
            </p>
          </div>

          <div className="about-hero-media">
            <img src="/media/about-space.jpg" alt="A calm, considered interior" />
          </div>
        </div>
      </section>

      <StudioSection />
      <CraftSection />
      <NewHomesSection />
    </div>
  )
}
