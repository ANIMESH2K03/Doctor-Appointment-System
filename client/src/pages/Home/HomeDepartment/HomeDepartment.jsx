import SectionTag from '../../../components/UserInterface/OthersUI/SectionsTag';
import './HomeDepartment.css'

function HomeDepartment(){

  return(
        
    <section className="departments-section">
      <div className="dept-header">
          <div className="dept-title-area">
              <SectionTag>
                DEPARTMENT
              </SectionTag>

              <h2>EXPLORE OUR MEDICAL DEPARTMENTS</h2>
          </div>
          <p className="dept-subtitle">Nuvica Offers A Full Range Of Specialized Medical Services And Departments, Led By Experienced Consultants And Surgeons.</p>
      </div>

      <div className="dept-grid">
          <div className="dept-card">
              <div className="dept-card-top">
                  <span className="dept-num">01</span>
                  <span className="dept-icon-placeholder">X</span>
              </div>
              <h3>Cardiology</h3>
              <p>comprehensive heart care including angioplasty, ecg, and bypass surgery.</p>
          </div>

          <div className="dept-card">
              <div className="dept-card-top">
                  <span className="dept-num">01</span>
                  <span className="dept-icon-placeholder">X</span>
              </div>
              <h3>Neurology</h3>
              <p>diagnosis and treatment of brain, nerve, and spinal conditions.</p>
          </div>

          <div className="dept-card">
              <div className="dept-card-top">
                  <span className="dept-num">01</span>
                  <span className="dept-icon-placeholder">X</span>
              </div>
              <h3>Orthopedics</h3>
              <p>bone and joint care: fractures, arthritis, joint replacement & rehab.</p>
          </div>

          <div className="dept-card">
              <div className="dept-card-top">
                  <span className="dept-num">01</span>
                  <span className="dept-icon-placeholder">X</span>
              </div>
              <h3>Gastroenterology</h3>
              <p>expert care for digestive system, liver, and pancreas disorders.</p>
          </div>

          <div className="dept-card">
              <div className="dept-card-top">
                  <span className="dept-num">01</span>
                  <span className="dept-icon-placeholder">X</span>
              </div>
              <h3>Pediatrics</h3>
              <p>medical services for infants, children, and adolescents.</p>
          </div>

          <div className="dept-card">
              <div className="dept-card-top">
                  <span className="dept-num">01</span>
                  <span className="dept-icon-placeholder">X</span>
              </div>
              <h3>Gynecology & Obstetrics</h3>
              <p>women's health, pregnancy care, and childbirth services.</p>
          </div>

          <div className="dept-card">
              <div className="dept-card-top">
                  <span className="dept-num">01</span>
                  <span className="dept-icon-placeholder">X</span>
              </div>
              <h3>Urology</h3>
              <p>advanced kidney, bladder, and male reproductive treatments.</p>
          </div>

          <div className="dept-card">
              <div className="dept-card-top">
                  <span className="dept-num">01</span>
                  <span className="dept-icon-placeholder">X</span>
              </div>
              <h3>Radiology</h3>
              <p>high-tech imaging services including mri, ct scan, and x-ray.</p>
          </div>
      </div>
    </section>
  );
}

export default HomeDepartment;