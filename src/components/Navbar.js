import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

export default function Navbar(props) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <NavLink className="navbar-brand" to="/">TextUtils</NavLink>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink className="nav-link nav-link-underline" to="/" end>
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link nav-link-underline" to="/about">
                About
              </NavLink>
            </li>
          </ul>

          <div className="d-flex">
            {['primary', 'danger', 'success', 'warning'].map((color) => (
              <div
                key={color}
                className={`bg-${color} rounded-circle mx-1 palette-circle`}
                onClick={() => props.toggleMode(color)}
                style={{ height: '20px', width: '20px', cursor: 'pointer' }}
              ></div>
            ))}
          </div>

          <div className="form-check form-switch mx-3">
            <input
              className="form-check-input"
              type="checkbox"
              id="modeSwitch"
              checked={props.mode === 'dark'}
              onChange={(e) =>
                props.toggleMode(e.target.checked ? 'dark' : 'light')
              }
            />
            <label className="form-check-label text-light" htmlFor="modeSwitch">
              Toggle Mode
            </label>
          </div>
        </div>
      </div>
    </nav>
  );
}