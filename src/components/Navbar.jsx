import { Link } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

const Navbar = () => {
  const { profile, logout } = useAuth();
  return (
    <nav>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>

        {/* <li>
          <Link to="/register">Register</Link>
        </li> */}
        {profile && profile.email ? (
          <>
            <li>
              <Link to="/profile">Profile</Link>
            </li>
            <li>
              <button onClick={logout}>Logout</button>
            </li>
          </>
        ) : (
          <li>
            <Link to="/login">Login</Link>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
