import React, { use, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { AuthContext } from '../provider/AuthProvider'
const Register = () => {
  const { createUser, setUser, updateUserProfile } = use(AuthContext);
  const [nameError, setNameError] = useState("")

  const navigate = useNavigate()

  const handleRegister = (e) => {
    e.preventDefault();
    // console.log(e.target)
    const name = e.target.name.value;
    if (name.length < 5) {
      setNameError("Name must be at least 5 characters long");
      return;
    } else {
      setNameError("")
    }
    const photoURL = e.target.photo.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    // console.log({ name, photoURL, email, password });
    createUser(email, password)
      .then(result => {
        // Signed up
        const user = result.user;
        // console.log(user);
        updateUserProfile({ displayName: name, photoURL: photoURL })
        .then(() => {
          setUser({ ...user, displayName: name, photoURL: photoURL });
          navigate("/")
        }).catch((error) => {
          setUser(user);
          console.log(error)
        });
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        alert(errorCode, errorMessage);
        // ..
      });
  }
  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
        <h2 className="text-2xl font-bold text-center">Register your account</h2>
        <form onSubmit={handleRegister} className="card-body">
          <fieldset className="fieldset">
            {/* name */}
            <label className="label text-black">Your Name</label>
            <input required type="text" className="input" name='name' placeholder="Enter your name" />
            {nameError && <p className='text-xs text-error'>{nameError}</p>}
            {/* photo url */}
            <label className="label text-black">Photo URL</label>
            <input type="text" className="input" name='photo' placeholder="Enter photo URL" required/>
            {/* email */}
            <label className="label text-black">Email</label>
            <input required type="email" className="input" name='email' placeholder="Enter your email address" />
            {/* password */}
            <label className="label text-black">Password</label>
            <input required type="password" className="input" name='password' placeholder="Enter your password" />
            <button type='submit' className="btn btn-neutral mt-4">Register</button>
            <p className="font-semibold text-center mt-4">Already have an account? <Link className='text-secondary hover:underline decoration-secondary decoration-1' to="/auth/login">Login</Link></p>
          </fieldset>
        </form>
      </div>
    </div>
  )
}

export default Register