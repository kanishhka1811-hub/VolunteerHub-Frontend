import { useEffect, useState } from "react";
import api from "../api";
import EventCard from "../components/EventCard";
export default function Events() {
  const [events,setEvents]=useState([]);const [loading,setLoading]=useState(true);const [error,setError]=useState("");
  useEffect(()=>{api.get("/events").then(r=>setEvents(r.data)).catch(()=>setError("Could not load events. Check that the backend and MongoDB are running.")).finally(()=>setLoading(false));},[]);
  return <main className="page"><div className="page-heading"><span className="eyebrow">FIND YOUR NEXT OPPORTUNITY</span><h1>Explore events</h1><p>Choose an event and become part of something good.</p></div>
    {loading?<p>Loading events...</p>:error?<div className="alert error">{error}</div>:events.length?<div className="event-grid">{events.map(e=><EventCard key={e._id} event={e}/>)}</div>:<div className="empty"><h3>No events yet</h3><p>New opportunities will appear here when the admin publishes an event.</p></div>}</main>;
}
