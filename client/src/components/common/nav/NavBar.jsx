import LogoBox from "../../ui/logo/LogoBox";
import NavLastOne from "./navLast/NavLast";
import NavList from "./navList/NavList";

import "./NavBar.css"

function NavBar(props){

  return(
    <nav className="NavBar">
      <LogoBox/>
      <NavList/>
      <NavLastOne isLogin={true}/>
    </nav>
  );
}

export default NavBar;