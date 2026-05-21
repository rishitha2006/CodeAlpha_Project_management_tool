import { useState } from "react";

import { useNavigate } from "react-router-dom";

import API from "../services/api";

function Signup() {

  const navigate = useNavigate();

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] =
    useState("");

  const handleSignup = async () => {

    try {

      const res = await API.post(
        "/auth/signup",
        {
          name,
          email,
          password,
        }
      );

      // SAVE TOKEN
      localStorage.setItem(
        "token",
        res.data.token
      );

      alert("Signup successful!");

      // GO TO DASHBOARD
      navigate("/dashboard");

    } catch (err) {

      alert(
        err.response?.data?.message ||
          "Error"
      );

    }

  };

  return (

    <div className="authContainer">

      <div className="authCard">

        <h1>🚀 TaskFlow</h1>

        <h2>Create Account</h2>

        <input
          type="text"
          placeholder="Name"
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <input
          type="email"
          placeholder="Email"
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button onClick={handleSignup}>
          Signup
        </button>

        <p>

          Already have an account?

          <span
            onClick={() =>
              navigate("/login")
            }

            style={{
              color: "#3b82f6",
              cursor: "pointer",
              marginLeft: "5px",
            }}
          >
            Login
          </span>

        </p>

      </div>

    </div>

  );

}

export default Signup;