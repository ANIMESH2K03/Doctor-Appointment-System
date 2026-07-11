import './PrimaryButton.css'

function PrimaryButton(props) {
  
  return (
    <button className="btn-primary">
      {props.children}
      {/* Contact Us <span className="icon-placeholder">X</span> */}
    </button>
  );
}

export default PrimaryButton;