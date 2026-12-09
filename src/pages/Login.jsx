import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  const { login } = useAuth(); const navigate = useNavigate();
  async function submit(e) { e.preventDefault(); setError(""); setBusy(true);
    try { await login(form.email, form.password); const u = JSON.parse(localStorage.getItem("user")); navigate(u.role === "admin" ? "/admin" : "/events"); }
    catch (err) { setError(err.response?.data?.message || "Unable to connect to server."); } finally { setBusy(false); }
  }
  return <div className="auth-wrap"><form className="form-card" onSubmit={submit}><span className="eyebrow">WELCOME BACK</span><h1>Log in</h1><p>Continue making a difference.</p>
    {error && <div className="alert error">{error}</div>}<label>Email address<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label>
    <label>Password<input type="password" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/></label>
    <button className="button full" disabled={busy}>{busy ? "Logging in..." : "Login"}</button><p className="form-foot">New here? <Link to="/register">Create a volunteer account</Link></p></form></div>;
}
