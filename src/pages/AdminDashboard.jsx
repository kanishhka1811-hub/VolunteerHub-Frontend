import { useEffect,useState } from "react";
import api from "../api";
import { CalendarDays,Users,ClipboardList,CheckCircle2,Clock3,Plus,Trash2 } from "lucide-react";

const blank={title:"",description:"",date:"",location:"",category:"Community",requiredVolunteers:10,imageUrl:""};
export default function AdminDashboard(){
 const [stats,setStats]=useState({});const [events,setEvents]=useState([]);const [apps,setApps]=useState([]);const [form,setForm]=useState(blank);const [editing,setEditing]=useState(null);const [message,setMessage]=useState("");const [error,setError]=useState("");
 async function load(){try{const [s,e,a]=await Promise.all([api.get("/dashboard/stats"),api.get("/events"),api.get("/applications/admin/all")]);setStats(s.data);setEvents(e.data);setApps(a.data);}catch(err){setError(err.response?.data?.message||"Could not load admin data.");}}
 useEffect(()=>{load();},[]);
 function change(k,v){setForm(p=>({...p,[k]:v}));}
 async function save(e){e.preventDefault();setError("");setMessage("");try{if(editing)await api.put(`/events/${editing}`,form);else await api.post("/events",form);setForm(blank);setEditing(null);setMessage(editing?"Event updated.":"Event created.");await load();}catch(err){setError(err.response?.data?.message||"Could not save event.");}}
 function edit(ev){setEditing(ev._id);setForm({...ev,date:new Date(ev.date).toISOString().slice(0,10)});window.scrollTo({top:0,behavior:"smooth"});}
 async function remove(id){if(!window.confirm("Delete this event and its applications?"))return;try{await api.delete(`/events/${id}`);setMessage("Event deleted.");await load();}catch(err){setError(err.response?.data?.message||"Delete failed.");}}
 async function updateStatus(id,status){try{await api.patch(`/applications/${id}/status`,{status});setMessage(`Application marked ${status.toLowerCase()}.`);await load();}catch(err){setError(err.response?.data?.message||"Status update failed.");}}
 const cards=[["Total Events",stats.totalEvents,CalendarDays],["Volunteers",stats.totalVolunteers,Users],["Applications",stats.totalApplications,ClipboardList],["Approved",stats.approvedApplications,CheckCircle2],["Pending",stats.pendingApplications,Clock3]];
 return <main className="page admin-page"><div className="page-heading"><span className="eyebrow">CONTROL CENTRE</span><h1>Admin dashboard</h1><p>Manage events and review volunteer applications.</p></div>
 {message&&<div className="alert success">{message}</div>}{error&&<div className="alert error">{error}</div>}
 <div className="stats-grid">{cards.map(([label,value,Icon])=><div className="stat-card" key={label}><span><Icon/></span><div><strong>{value??0}</strong><small>{label}</small></div></div>)}</div>
 <section className="admin-section"><div className="section-title"><div><span className="eyebrow">EVENT MANAGEMENT</span><h2>{editing?"Edit event":"Create an event"}</h2></div></div>
 <form className="event-form" onSubmit={save}>
 <label>Event title<input required value={form.title} onChange={e=>change("title",e.target.value)}/></label>
 <label>Category<select value={form.category} onChange={e=>change("category",e.target.value)}>{["Community","Technical","Education","Environment","Health","Cultural","Sports"].map(x=><option key={x}>{x}</option>)}</select></label>
 <label>Event date<input type="date" required value={form.date} onChange={e=>change("date",e.target.value)}/></label>
 <label>Location<input required value={form.location} onChange={e=>change("location",e.target.value)}/></label>
 <label>Volunteers required<input type="number" min="1" required value={form.requiredVolunteers} onChange={e=>change("requiredVolunteers",Number(e.target.value))}/></label>
 <label>Image URL (optional)<input value={form.imageUrl} onChange={e=>change("imageUrl",e.target.value)}/></label>
 <label className="wide">Description<textarea required rows="3" value={form.description} onChange={e=>change("description",e.target.value)}/></label>
 <div className="wide form-actions"><button className="button"><Plus size={17}/>{editing?"Update Event":"Publish Event"}</button>{editing&&<button type="button" className="button button-light" onClick={()=>{setEditing(null);setForm(blank);}}>Cancel</button>}</div>
 </form></section>
 <section className="admin-section"><div className="section-title"><div><span className="eyebrow">PUBLISHED EVENTS</span><h2>Manage events</h2></div></div>
 {events.length===0?<p className="muted">No events have been created yet.</p>:<div className="table-wrap"><table><thead><tr><th>Event</th><th>Date</th><th>Location</th><th>Volunteers</th><th>Actions</th></tr></thead><tbody>{events.map(ev=><tr key={ev._id}><td>{ev.title}</td><td>{new Date(ev.date).toLocaleDateString()}</td><td>{ev.location}</td><td>{ev.requiredVolunteers}</td><td><button className="table-action" onClick={()=>edit(ev)}>Edit</button><button className="table-action danger-text" onClick={()=>remove(ev._id)}><Trash2 size={14}/> Delete</button></td></tr>)}</tbody></table></div>}</section>
 <section className="admin-section"><div className="section-title"><div><span className="eyebrow">VOLUNTEER SIGN-UPS</span><h2>Applications</h2></div></div>
 {apps.length===0?<p className="muted">No applications received yet.</p>:<div className="table-wrap"><table><thead><tr><th>Volunteer</th><th>Email</th><th>Event</th><th>Applied</th><th>Status</th><th>Update</th></tr></thead><tbody>{apps.map(a=><tr key={a._id}><td>{a.volunteer?.name||"User"}</td><td>{a.volunteer?.email||"—"}</td><td>{a.event?.title||"Event removed"}</td><td>{new Date(a.appliedAt).toLocaleDateString()}</td><td><span className={`status ${a.status.toLowerCase()}`}>{a.status}</span></td><td><select className="status-select" value={a.status} onChange={e=>updateStatus(a._id,e.target.value)}><option>Pending</option><option>Approved</option><option>Rejected</option></select></td></tr>)}</tbody></table></div>}</section>
 </main>;
}
