
import React from "react";
import "./sidebar.css";
import logo from '../assets/Sunny Cloud with Raindrop Icon.png';
import { Link } from "react-router-dom";

function Sidebar() {

    return (
        <div className="sidebar">
            <div className="header">
                <img src={logo} alt="Weather logo" className="logo-img" />
                {/* <h2 className="logo">Weather</h2> */}
                


            </div>
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/Today">Today</Link></li>
                <li><Link to="/Hourly">Hourly</Link></li>
                <li><Link to="/Day_10">10 day</Link></li>
                <li><Link to="/Radar">Radar</Link></li>
                <li><Link to="/Video">video</Link></li>
            </ul>

        </div>
    );
}

export default Sidebar