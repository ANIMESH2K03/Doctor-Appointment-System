import SectionTag from '../../../components/UserInterface/OthersUI/SectionsTag';
import './HomeDoctors.css'

function HomeDoctors(){

  return(
        <section className="doctors-section">
        <div className="section-header">
            <div>
              <SectionTag>
                DOCTORS
              </SectionTag>
              <h2>MEET OUR SPECIALIZED MEDICAL TEAM</h2>
            </div>
            <p>From General Practitioners to Top Specialists, our doctors are dedicated to your health.</p>
        </div>
        <div className="doctors-grid">
            <div className="doctor-card">
                <div className="img-placeholder doc-avatar">Doctor Photo</div>
                <h3>Mehidi Hasan</h3>
                <p>Heart Surgeon</p>
                <div className="social-x"><span>X</span><span>X</span><span>X</span><span>X</span></div>
            </div>
            <div className="doctor-card featured-doc">
                <div className="img-placeholder doc-avatar">Doctor Photo</div>
                <h3>Hamida Jannat</h3>
                <p>Cardiologist & Medicine</p>
                <div className="social-x"><span>X</span><span>X</span><span>X</span><span>X</span></div>
            </div>
            <div className="doctor-card">
                <div className="img-placeholder doc-avatar">Doctor Photo</div>
                <h3>Haseeb Hossain</h3>
                <p>Neurologist</p>
                <div className="social-x"><span>X</span><span>X</span><span>X</span><span>X</span></div>
            </div>
        </div>
    </section>
  );
}

export default HomeDoctors;