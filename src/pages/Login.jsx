import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../api";
import { setToken, setUser } from "../utils/session";

export default function Login() {
  const [email, setEmail] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);
  const [emailValid, setEmailValid] = useState(false);
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState(null);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    const emailTrim = email.trim();
    const emailRe = /^\S+@\S+\.\S+$/;
    if (!emailRe.test(emailTrim)) {
      setMsg({ type: "error", text: "Please enter a valid email address" });
      return;
    }
    if (!password) {
      if (password.length < 6) {
        setMsg({
          type: "error",
          text: "Password must be at least 6 characters",
        });
      }
      setMsg({ type: "error", text: "Please enter a password" });
      return;
    }

    const res = await login({ email: emailTrim, password });
    if (res && res.data && res.data.token) {
      setToken(res.data.token);
      setUser(res.data.user);
      navigate("/dashboard");
    } else {
      setMsg({ type: "error", text: res?.data?.error || res?.message });
    }
  }

  return (
    <div className="auth-page">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} className="card centerFlex">
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => {
            const v = e.target.value;
            setEmail(v);
            const ok = /^\S+@\S+\.\S+$/.test(v.trim());
            setEmailValid(ok);
            setEmailTouched(true);
          }}
          onBlur={() => setEmailTouched(true)}
          className={
            emailTouched ? (emailValid ? "input-valid" : "input-error") : ""
          }
        />
        {emailTouched && !emailValid && (
          <div className="error-text">Please enter a valid email address</div>
        )}
        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>
      <div className="muted">
        Don't have an account? <Link to="/signup">Sign up</Link>
      </div>
      {msg && <div className={"snack " + msg.type}>{msg.text}</div>}
    </div>
  );
}
