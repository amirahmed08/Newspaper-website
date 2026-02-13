import React, { use } from "react";
import { Link, NavLink } from "react-router";
import { VscAccount } from "react-icons/vsc";
import { AuthContext } from "../provider/AuthProvider";
const Navbar = () => {
        const {user, logOut} = use(AuthContext)
        const handleLogout =() => {
          logOut()
          .then(() => {
            alert("Logout successful");
          })
          .catch((error) => {
            console.log(error);
          });
        }
  return (
    <div className="flex justify-between items-center">
      <div className="">{user && user.email}</div>
      <div className="nav flex gap-5 text-accent">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/career">Career</NavLink>
      </div>
      <div className="login-btn flex items-center gap-5">
       <img className="w-12 rounded-full" src={`${user? user.photoURL : <VscAccount/>}`} alt="" />
       {
        user?
        <button onClick={handleLogout} className="btn btn-primary px-10 ">Logout</button>
        :
        <Link to="/auth/login"><button className="btn btn-primary px-10 ">Login</button></Link>
       }
       
      </div>
    </div>
  );
};

export default Navbar;
