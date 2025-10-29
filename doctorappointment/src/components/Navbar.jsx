import { Link, NavLink, useNavigate } from 'react-router-dom';
import { logout } from '../services/authService';

export default function Navbar() {
  const navigate = useNavigate();
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-gradient shadow-soft sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold text-white" to="/home">
          <span className="">DAS</span>
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarsExample" aria-controls="navbarsExample" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarsExample">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item"><NavLink className="nav-link nav-link-underline" to="/home">Home</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link nav-link-underline" to="/about">About</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link nav-link-underline" to="/doctors">Doctors</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link nav-link-underline" to="/book">Book Appointment</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link nav-link-underline" to="/contact">Contact</NavLink></li>
          </ul>
          <div className="d-flex gap-2">
            {!token ? (
              <>
                <Link className="btn btn-outline-light btn-animate" to="/login">Login</Link>
                <Link className="btn btn-light btn-animate" to="/register">Register</Link>
              </>
            ) : (
              <button className="btn btn-outline-light btn-animate" onClick={handleLogout}>Logout</button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
