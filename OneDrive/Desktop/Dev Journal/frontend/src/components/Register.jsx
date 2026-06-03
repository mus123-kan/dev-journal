import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Register() {

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const register = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(
        "http://127.0.0.1:5000/register",
        { username, email, password }
      );

      alert("Registration Successful 🎉");

      // 🚀 redirect to login page
      navigate("/");

    } catch (error) {
      console.log(error);
      alert("Registration failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (

    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        background: "linear-gradient(135deg, #74ebd5, #ACB6E5)"
      }}
    >

      <div
        className="card shadow-lg p-4"
        style={{ width: "360px", borderRadius: "12px" }}
      >

        {/* 🧑‍💻 TITLE */}
        <h3 className="text-center mb-3 fw-bold text-success">
          Create Account
        </h3>

        <p className="text-center text-muted mb-4">
          Start tracking your coding journey 🚀
        </p>

        <form onSubmit={register}>

          {/* 👤 USERNAME */}
          <input
            className="form-control mb-3"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          {/* 📧 EMAIL */}
          <input
            className="form-control mb-3"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* 🔒 PASSWORD */}
          <input
            type="password"
            className="form-control mb-3"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* 🔘 BUTTON */}
          <button
            className="btn btn-success w-100"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Register"}
          </button>

        </form>

        {/* 🔗 LOGIN LINK */}
        <p className="text-center mt-3">
          Already have an account?{" "}
          <Link to="/">Login</Link>
        </p>

      </div>

    </div>

  );
}

export default Register;