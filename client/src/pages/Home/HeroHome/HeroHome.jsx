import PrimaryButton from '../../../components/UserInterface/Buttons/PrimaryButton/PrimaryButton';

import './HeroHome.css'

function HeroHome(){

  return (
        <section className="hero">
        <div className="hero-content">
            <div className="badge"><span className="icon-placeholder"><i className="ri-pulse-line"></i></span> Fast Treatment</div>
            <h1>QUICK & SMART MEDIC</h1>
            <p>Nuvica is your destination for world-className treatments, competent doctors, and precise diagnostics all under one roof.</p>
            <PrimaryButton>
              Explore More
            </PrimaryButton>
        </div>
        <div className="hero-images">
            <div className="doctor-main">
                <div className="home-img-placeholder">Doctor Image</div>
            </div>
            <div className="image-box-lungs">
                <div className="home-img-lungs-art">Medical Graphic</div>
            </div>
        </div>
    </section>
  );
}

export default HeroHome;