import "./ButtonBeta.css"

function ButtonBeta(props){

  return(
    <button className="button_beta">
      {props.children}
    </button>
  );
}

export default ButtonBeta;