import { useEffect,useState } from "react";
import api from "../api";
export default function MyApplications(){
 const [items,setItems]=useState([]);const [error,setError]=useState("");
 useEffect(()=>{api.get("/applications/my/list").then(r=>setItems(r.data)).catch(e=>setError(e.response?.data?.message||"Could not load applications."));},[]);
 return <main className="page"><div className="page-heading"><span className="eyebrow">YOUR VOLUNTEER JOURNEY</span><h1>My applications</h1><p>Track the events you have applied for.</p></div>
 {error&&<div className="alert error">{error}</div>}{items.length===0&&!error?<div className="empty"><h3>No applications yet</h3><p>Explore events and apply for one to see it here.</p></div>:<div className="table-wrap"><table><thead><tr><th>Event</th><th>Date</th><th>Location</th><th>Applied on</th><th>Status</th></tr></thead><tbody>{items.map(a=><tr key={a._id}><td>{a.event?.title||"Event removed"}</td><td>{a.event?new Date(a.event.date).toLocaleDateString():"—"}</td><td>{a.event?.location||"—"}</td><td>{new Date(a.appliedAt).toLocaleDateString()}</td><td><span className={`status ${a.status.toLowerCase()}`}>{a.status}</span></td></tr>)}</tbody></table></div>}</main>;
}
