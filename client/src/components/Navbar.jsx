import { Link } from "react-router-dom"

function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 shadow-md">
      
      <h1 className="text-2xl font-bold text-blue-600">
        PrepVerse AI
      </h1>

      <div className="flex gap-6 text-lg">
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup">Signup</Link>
        <Link to="/dashboard">Dashboard</Link>
      </div>

    </nav>
  )
}

export default Navbar