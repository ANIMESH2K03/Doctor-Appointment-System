import PrimaryButton from "@/components/UserInterface/Buttons/PrimaryButton/PrimaryButton"
import Logo from '@/components/UserInterface/Logo/Logo'

import HospitalPic from "@/assets/images/hospitalPic.jpg"

import "./HomeAbout.css"

function HomeAbout(){

  return (
        <section className="about">
        <div className="about-image">
            <div className="main-hospital-img">
                Hospital Building Image
                <div className="floating-info">
                    <Logo />
                    <h4>FROM<br />28/10/50G3</h4>
                    <p>Committed to your health and well-being.</p>
                </div>
            </div>
        </div>
        <div className="about-content">
            <span className="section-tag">ABOUT US</span>
            <h2>YOUR NUVICA MEDICAL HOSPITAL</h2>
            <p>We combine clinical expertise, innovative technology, and a patient-first approach to ensure accurate diagnostics and effective treatment.</p>
            <div className="about-cta">
              <PrimaryButton>
                LearnMore <i className="ri-arrow-right-up-line"></i>
              </PrimaryButton>
              <div className="phone-contact">
                  <small>For Any Questions</small>
                  <strong>+8801670876080</strong>
              </div>
          </div>
        </div>
    </section>
  );
}

export default HomeAbout;