import "./ButtonAlpha.css"

function ButtonAlpha(props){

  return(
    <>
      <button className="button_alpha">
        {props.children}
      </button>
    </>
  );
}

export default ButtonAlpha;