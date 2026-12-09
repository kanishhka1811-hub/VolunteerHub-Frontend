import { useEffect,useState } from "react";
import { useParams,Link } from "react-router-dom";
import { CalendarDays,MapPin,Users } from "lucide-react";
import api from "../api";
import { useAuth } from "../context/AuthContext";
export default function EventDetails(){
 const {id}=useParams();const {user}=useAuth();const [event,setEvent]=useState(null);const [message,setMessage]=useState("");const [error,setError]=useState("");
 useEffect(()=>{api.get(`/events/${id}`).then(r=>setEvent(r.data)).catch(()=>setError("Event could not be found."));},[id]);
 async function apply(){setMessage("");setError("");try{await api.post(`/applications/${id}`);setMessage("Your application has been submitted. You can track it in My Applications.");}catch(e){setError(e.response?.data?.message||"Application failed.");}}
 if(error&&!event)return <main className="page"><div className="alert error">{error}</div></main>;
 if(!event)return <main className="page">Loading event...</main>;
 return <main className="page detail-page"><Link to="/events" className="back-link">← Back to events</Link><div className="detail-card"><div className="detail-banner" style={{backgroundImage:event.imageUrl?`url(${event.imageUrl})`:"linear-gradient(135deg,#dceafe,#e7e5ff)"}}></div><div className="detail-body"><span className="pill">{event.category}</span><h1>{event.title}</h1><p>{event.description}</p><div className="detail-meta"><span><CalendarDays/>{new Date(event.date).toLocaleString()}</span><span><MapPin/>{event.location}</span><span><Users/>{event.requiredVolunteers} volunteers needed</span></div>
 {message&&<div className="alert success">{message}</div>}{error&&<div className="alert error">{error}</div>}
 {!user?<p><Link to="/login">Log in</Link> to apply for this event.</p>:user.role==="volunteer"?<button className="button" onClick={apply}>Apply for this Event</button>:<p className="muted">You are viewing this event as an administrator.</p>}</div></div></main>;
}
