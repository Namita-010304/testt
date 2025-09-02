import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Navbar() {
  const { user } = useSelector((state) => state.auth);

  return (
    <nav className="bg-blue-600 p-4 flex justify-between text-white">
      <Link to="/" className="font-bold">FitSync</Link>
      <div>
        {user ? (
          <Link to="/dashboard">Dashboard</Link>
        ) : (
          <>
            <Link to="/login" className="mr-4">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
