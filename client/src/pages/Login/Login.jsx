import Logo from '@/components/UserInterface/Logo/Logo'
import './Login.css'

function Login(){
  return (
  <div className='login-page'>
    <div className="login-wrapper">
        
        <div className="login-header">
            <div className="login-logo">
              <Logo/>
            </div>
            <h1>Nuvica <br/> Healthcare Platform</h1>
            <p>Sign in to access your dashboard.</p>
        </div>

        <div className="login-card-wrapper">

            <div className="login-card">
                <form>
                    <div className="form-group">
                      
                        <label htmlFor="email">Email Address</label>
                        <input type="email" id="email" placeholder="Email Address" required />
                    </div>

                    <div className="form-group">
                        <div className="label-row">
                            <label htmlFor="password">Password</label>
                            {/* <a href="#" className="forgot-link">Forgot Password?</a> */}
                        </div>
                        <input type="password" id="password" placeholder="Password" required />
                    </div>

                    <button type="submit" className="btn-login">Login Now <span className="arrow"><i className="ri-corner-down-left-line"></i></span></button>
                </form>

                    <p className="signup-prompt">Don't have an account? <a href="#">Sign Up</a></p>
            </div>
        </div>

    </div>
  </div>
  )
}

export default Login;