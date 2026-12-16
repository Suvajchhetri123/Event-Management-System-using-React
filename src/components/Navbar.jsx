import { Link, useNavigate } from "react-router-dom";
import styles from "./Navbar.module.css";
import logo from "../assets/images/Logo.jpg";

export default function Navbar({ isLoggedIn, setIsLoggedIn }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.setItem("isLoggedIn", "false");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <nav className={styles.nav}>
      <img src={logo} alt="Aakar Events" className={styles.logo}/>
      <div className={styles.links}>
        <Link to="/">Home</Link>
        {isLoggedIn && <Link to="/dashboard">Dashboard</Link>}
        {isLoggedIn && <Link to="/add">Add Event</Link>}
        {isLoggedIn && <Link to="/events">Events</Link>}
        {isLoggedIn ? (
          <button className={styles.logout} onClick={logout}>
            Logout
          </button>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}
