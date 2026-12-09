import { CalendarDays, MapPin, Users } from "lucide-react";
import { Link } from "react-router-dom";
export default function EventCard({ event }) {
  return <article className="event-card">
    <div className="event-image" style={{ backgroundImage: event.imageUrl ? `url(${event.imageUrl})` : "linear-gradient(135deg,#dceafe,#e7e5ff)" }}>
      <span className="pill">{event.category}</span>
    </div>
    <div className="event-content"><h3>{event.title}</h3><p>{event.description}</p>
      <div className="event-meta"><span><CalendarDays size={15}/>{new Date(event.date).toLocaleDateString()}</span>
      <span><MapPin size={15}/>{event.location}</span><span><Users size={15}/>{event.requiredVolunteers} volunteers</span></div>
      <Link className="button button-outline full" to={`/events/${event._id}`}>View Details</Link>
    </div>
  </article>;
}
