import React, { useEffect, useRef } from "react";
import "./Navbar.css";
import logo from "../../assets/logo.png";
import search_icon from "../../assets/search_icon.svg";
import bell_icon from "../../assets/bell_icon.svg";
import profile_img from "../../assets/profile_img.png";
import caret_icon from "../../assets/caret_icon.svg";
import { logout } from "../../firebase";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navRef = useRef(null);
  const navigate = useNavigate();

  const goToList = () => {
    navigate("/my-list");
  };

  const goToHome = () => {
    navigate("/");
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 80) {
        navRef.current?.classList.add("nav-dark");
      } else {
        navRef.current?.classList.remove("nav-dark");
      }
    };

    window.addEventListener("scroll", handleScroll);

    // cleanup (important)
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="navbar" ref={navRef}>
      <div className="navbar-left">
        <img src={logo} alt="logo" />
        <ul>
          <li onClick={goToHome}>Home</li>
          <li>Tv Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li onClick={goToList}>My List</li>
          <li>Browse by languages</li>
        </ul>
      </div>

      <div className="navbar-right">
        <img src={search_icon} alt="search" className="icons" />
        <p>Childrens</p>
        <img src={bell_icon} alt="notifications" className="icons" />

        <div className="navbar-profile">
          <img src={profile_img} alt="profile" className="profile" />
          <img src={caret_icon} alt="menu" className="icons" />

          <div className="dropdown">
            <p onClick={() => logout()}>Sign out of Netflix</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;