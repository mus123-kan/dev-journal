import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(
        "http://127.0.0.1:5000/login",
        { email, password }
      );

      if (res.data.success) {
        localStorage.setItem("user", JSON.stringify(res.data.user));
        navigate("/dashboard");
      } else {
        alert("Invalid Email or Password");
      }

    } catch (error) {
      console.log(error);
      alert("Server error. Please try again.");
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

      <div className="card shadow-lg p-4" style={{ width: "360px", borderRadius: "12px" }}>

        {/* 🧑‍💻 TITLE */}
        <h3 className="text-center mb-3 fw-bold text-primary">
          Welcome Back
        </h3>

        <p className="text-center text-muted mb-4">
          Login to continue your Dev Journal 🚀
        </p>

        <form onSubmit={login}>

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
            className="btn btn-primary w-100"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        {/* 🔗 REGISTER LINK */}
        <p className="text-center mt-3">
          Don't have an account?{" "}
          <Link to="/register">Register</Link>
        </p>

      </div>

    </div>

  );
}

export default Login;