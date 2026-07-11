import LogoBox from "../../ui/logo/LogoBox";
import NavLast from "./navLast/NavLast";
import NavList from "./navList/NavList";

import "./NavBar.css"

function NavBar(props){

  return(
    <nav className="NavBar">
      <LogoBox/>
      <NavList/>
      <NavLast isLogin={true}/>
    </nav>
  );
}

export default NavBar;