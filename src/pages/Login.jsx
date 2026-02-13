import React, { use, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { BiHide } from "react-icons/bi";
import { BiShow } from "react-icons/bi";
import { AuthContext } from '../provider/AuthProvider';
const Login = () => {
  const [error, setError] = useState("");
  const {signIn} = use(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  // console.log(location);
    const handleLogin =(e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        // console.log({email, password});
        signIn(email, password)
          .then(result => {
            const user = result.user;
            // console.log(user);
            navigate(`${location.state? location.state : "/"}`)
          })
          .catch((error) => {
            const errorCode = error.code;
            // const errorMessage = error.message;
            // alert(errorCode,errorMessage);
            setError(errorCode)
          })
    }
  const [hide, setHide] = useState(true);
  return (
   <div className="flex justify-center items-center min-h-screen">
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
      <h2 className="text-2xl font-bold text-center">Login your account</h2>
      <form onSubmit={handleLogin} className="card-body">
        <fieldset className="fieldset">
          {/* email */}
          <label className="label">Email</label>
          <input type="email" name='email' className="input" placeholder="Email" required/>
          {/* password */}
          <label className="label">Password</label>
          <div className='relative'>
            <input type={hide ? "password" : "text"} name='password' className="input" placeholder="Password" required />
             <button
                type="button"
                onClick={() => setHide(!hide)}
                className="absolute right-7 top-1/2 -translate-y-1/2 text-xl text-secondary "
              >
                {hide ?  <BiHide /> : <BiShow />}
              </button>
          </div>
          <div><a className="link link-hover">Forgot password?</a></div>

              {error && <p className='text-red-400 text-xs'>{error}</p>}

          <button className="btn btn-neutral mt-4">Login</button>
          <p className="font-semibold text-center mt-4">Dont’t Have An Account ? <Link className='text-secondary hover:underline decoration-secondary decoration-1' to="/auth/register">Register</Link></p>
        </fieldset>
      </form>
    </div>
   </div>
  )
}

export default Login