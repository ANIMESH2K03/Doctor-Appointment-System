
import './AboutServices.css'

function AboutServices(){

  return (
        <section className="milestones-section">
        <div className="milestone-card blue-bg">
            <span className="milestone-icon">X</span>
            <h3>Global Certifications</h3>
            <p>Accredited by international healthcare boards for surgical safety and premium inpatient management.</p>
        </div>
        <div className="milestone-card">
            <span className="milestone-icon green-icon">X</span>
            <h3>24/7 Smart Emergency</h3>
            <p>Immediate responsive critical care units managed by top-tier general trauma specialists.</p>
        </div>
        <div className="milestone-card">
            <span className="milestone-icon green-icon">X</span>
            <h3>Innovative Research</h3>
            <p>Actively contributing to medical journals with over 6,700 annual clinical case review studies.</p>
        </div>
    </section>
  );
}

export default AboutServices;