import { Link } from "react-router-dom";
import { HeartHandshake, CalendarCheck, Users, Sparkles } from "lucide-react";
export default function Home() {
  return <><section className="hero"><div className="hero-copy"><span className="eyebrow">MAKE EVERY HOUR COUNT</span>
    <h1>Small acts.<br/><em>Big impact.</em></h1><p>Find meaningful events, share your time and make a difference in your community. Your next opportunity to help starts here.</p>
    <div className="hero-actions"><Link className="button" to="/events">Explore Events</Link><Link className="button button-light" to="/register">Become a Volunteer</Link></div>
    <div className="hero-note"><span className="avatar-stack">● ● ●</span> Connect with people who care.</div>
  </div><div className="hero-art"><div className="art-circle"><HeartHandshake size={100}/></div><div className="floating-card"><Sparkles size={18}/> Make a difference today</div></div></section>
  <section className="section"><div className="section-heading"><span className="eyebrow">HOW IT WORKS</span><h2>Volunteering, made simple.</h2><p>Three steps to turn your time into something meaningful.</p></div>
  <div className="steps"><div><b>01</b><CalendarCheck/><h3>Discover</h3><p>Browse events that match your interests and availability.</p></div><div><b>02</b><HeartHandshake/><h3>Apply</h3><p>Send your application and wait for the organiser's response.</p></div><div><b>03</b><Users/><h3>Participate</h3><p>Get approved and show up to make a real difference.</p></div></div></section></>;
}
