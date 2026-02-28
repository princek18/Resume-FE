import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signup } from "../api";

export default function Signup() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);
  const [emailValid, setEmailValid] = useState(false);
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState(null);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    const f = firstName.trim();
    const l = lastName.trim();
    if (!f || !l) {
      setMsg({
        type: "error",
        text: "Please provide both first and last name",
      });
      return;
    }
    const emailTrim = email.trim();
    const emailRe = /^\S+@\S+\.\S+$/;
    if (!emailRe.test(emailTrim)) {
      setMsg({ type: "error", text: "Please enter a valid email address" });
      return;
    }
    if (!password || password.length < 6) {
      setMsg({ type: "error", text: "Password must be at least 6 characters" });
      return;
    }

    const name = `${f} ${l}`.trim();
    const res = await signup({ name, email: emailTrim, password });
    if (res && res.data && res.data.id) {
      setMsg({ type: "success", text: res.message });
      setTimeout(() => navigate("/login"), 800);
    } else {
      setMsg({ type: "error", text: res?.data?.error || res?.message });
    }
  }

  return (
    <div className="auth-page">
      <h2>Sign up</h2>
      <form onSubmit={handleSubmit} className="card centerFlex">
        {/* <div> */}
        <input
          placeholder="First name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />
        <input
          placeholder="Last name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />
        {/* </div> */}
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
        <button type="submit">Sign up</button>
      </form>
      <div className="muted">
        Already have an account? <Link to="/login">Login</Link>
      </div>
      {msg && <div className={"snack " + msg.type}>{msg.text}</div>}
    </div>
  );
}
