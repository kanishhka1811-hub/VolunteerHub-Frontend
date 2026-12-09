import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
export default function Register() {
  const [form,setForm]=useState({name:"",email:"",password:""}); const [error,setError]=useState(""); const [busy,setBusy]=useState(false);
  const {register}=useAuth(); const navigate=useNavigate();
  async function submit(e){e.preventDefault();setError("");setBusy(true);try{await register(form);navigate("/events");}catch(err){setError(err.response?.data?.message||"Unable to connect to server.");}finally{setBusy(false);}}
  return <div className="auth-wrap"><form className="form-card" onSubmit={submit}><span className="eyebrow">JOIN THE COMMUNITY</span><h1>Create account</h1><p>Start discovering events and opportunities.</p>
    {error&&<div className="alert error">{error}</div>}<label>Full name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label>
    <label>Email address<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label>
    <label>Password<input type="password" minLength="6" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/><small>At least 6 characters.</small></label>
    <button className="button full" disabled={busy}>{busy?"Creating account...":"Create Volunteer Account"}</button><p className="form-foot">Already registered? <Link to="/login">Log in</Link></p></form></div>;
}
