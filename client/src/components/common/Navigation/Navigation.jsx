import { Link } from "react-router-dom";

import Logo from '../../UserInterface/Logo/Logo';
import PrimaryButton from '../../UserInterface/Buttons/PrimaryButton/PrimaryButton';
import SecondaryButton from '@/components/UserInterface/Buttons/SecondaryButton/SecondaryButton'
import './Navigation.css'

function Navigation(props){
    console.log(props.isLogin);

    let lastButton = (props.isLogin == true)?
      <>
        <span>LogOut</span>
        <i className="fa-solid fa-arrow-right-from-bracket"></i>
      </>:
      <>
        <i className="fa-solid fa-arrow-right-from-bracket"></i>
        <span>LogIn</span>
      </>;

  return (
    <header className="navbar">
        <Logo/>
        
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/login">Login</Link>
        </nav>

        <div className="navbar_last_wrapper">
          <PrimaryButton>
            Contact Us <i className="ri-arrow-right-up-line"></i>
          </PrimaryButton>
          <SecondaryButton>
            {lastButton}
          </SecondaryButton>
        </div>
        
    </header>
  );
}


export default Navigation;