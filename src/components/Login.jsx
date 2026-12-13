//code push
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { users } from "../data";
import collegeLogo from "../assets/clg.png";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showResetForm, setShowResetForm] = useState(false);
  const [resetMessage, setResetMessage] = useState("");
  const navigate = useNavigate();
  const submit = (e) => {
    e.preventDefault();
    if (onLogin(email, password)) navigate("/dashboard");
    else setError("Invalid email or password");
  };
  const requestReset = (e) => {
    e.preventDefault();
    setResetMessage(
      "Password reset isn't configured in this demo. Please contact your campus administrator.",
    );
  };
  const showLogin = () => {
    setShowResetForm(false);
    setResetMessage("");
  };
  const demo = (role) => {
    const u = users.find((x) => x.role === role);
    setEmail(u.email);
    setPassword(u.password);
  };
  return (
    <div className="login-page">
      <section className="login-brand">
        <div className="brand-mark">
          <img src={collegeLogo} alt="Bareilly College logo" />
        </div>
        <h1>Smart Campus</h1>
        <p>Your connected campus management platform</p>
      </section>
      <section className="login-card">
        <div className="login-heading">
          <span>{showResetForm ? "Account recovery" : "Welcome back"}</span>
          <h2>{showResetForm ? "Reset your password" : "Sign in to your account"}</h2>
        </div>
        {showResetForm ? (
          <>
            <p className="login-reset-copy">
              Enter your campus email address for help recovering your account.
            </p>
            <form onSubmit={requestReset}>
              <label htmlFor="reset-email">Email address</label>
              <input
                id="reset-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setResetMessage("");
                }}
                placeholder="name@smartcampus.com"
                required
              />
              {resetMessage && (
                <div className="login-reset-message" role="status">
                  {resetMessage}
                </div>
              )}
              <button className="primary-btn" type="submit">
                Request reset help
              </button>
            </form>
            <button className="login-back-btn" type="button" onClick={showLogin}>
              Back to sign in
            </button>
          </>
        ) : (
          <>
            <form onSubmit={submit}>
              <label>Email address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@smartcampus.com"
              />
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
              />
              <button
                className="login-forgot"
                type="button"
                onClick={() => {
                  setError("");
                  setShowResetForm(true);
                }}
              >
                Forgot password?
              </button>
              {error && <div className="form-error">{error}</div>}
              <button className="primary-btn" type="submit">
                Sign in
              </button>
            </form>
            <div className="demo">
              <span>Quick demo access</span>
              <div>
                {["admin", "faculty", "student", "accountant", "parent"].map(
                  (r) => (
                    <button key={r} onClick={() => demo(r)}>
                      {r}
                    </button>
                  ),
                )}
              </div>
            </div>
          </>
        )}
        {!showResetForm && (
          <Link className="admission-portal-link" to="/admission-portal">
            Apply for admission
          </Link>
        )}
      </section>
    </div>
  );
}
