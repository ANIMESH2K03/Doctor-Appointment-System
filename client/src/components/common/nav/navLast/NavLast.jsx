import ButtonAlpha from "../../../ui/buttons/buttonAlpha/ButtonAlpha";
import ButtonBeta from "../../../ui/buttons/buttonBeta/ButtonBeta";

import "./NavLast.css"

function NavLastOne(props){
  let lastButton = (props.isLogin == true)?
  <>
    <span>LogOut</span>
    <i class="fa-solid fa-arrow-right-from-bracket"></i>
  </>:
  <>
    <i class="fa-solid fa-arrow-right-from-bracket"></i>
    <span>LogIn</span>
  </>;

  return(
    <div className="Nav_last">
      <ButtonAlpha>
        {lastButton}
      </ButtonAlpha>
    </div>
  );
}

export default NavLastOne;