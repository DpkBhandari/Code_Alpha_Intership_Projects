import{useState,useEffect}from"react";
import{motion}from"framer-motion";
import{useNavigate}from"react-router-dom";
import toast from"react-hot-toast";
import API from"../utils/api";
import{useAuth}from"../context/AuthContext";
import Loader from"../components/Loader";
export default function Dashboard(){
  const{user}=useAuth();const navigate=useNavigate();
  const[events,setEvents]=useState([]);const[loading,setLoading]=useState(true);const[stats,setStats]=useState({total:0,upcoming:0,totalReg:0});
  useEffect(()=>{
    API.get("/events",{params:{limit:50}}).then(r=>{
      const myEvents=r.data.events.filter(e=>e.organizer?._id===user?._id||e.organizer===user?._id);
      setEvents(myEvents);
      setStats({total:myEvents.length,upcoming:myEvents.filter(e=>new Date(e.date)>new Date()).length,totalReg:myEvents.reduce((s,e)=>s+e.registrationCount,0)});
    }).catch(()=>toast.error("Load failed")).finally(()=>setLoading(false));
  },[user]);
  const del=async id=>{if(!window.confirm("Delete event?"))return;try{await API.delete(`/events/${id}`);setEvents(e=>e.filter(x=>x._id!==id));toast.success("Deleted");}catch{toast.error("Failed");}};
  if(loading)return<Loader full/>;
  return<div className="max-w-6xl mx-auto px-4 py-8">
    <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
      <div><h1 className="text-2xl font-bold text-slate-900">My Events</h1><p className="text-slate-500 text-sm">Events you have created</p></div>
      <div className="flex gap-2">
        <button onClick={()=>navigate("/my-registrations")}className="px-4 py-2.5 border border-violet-300 text-violet-700 rounded-xl font-medium text-sm hover:bg-violet-50">My Registrations</button>
        <button onClick={()=>navigate("/create-event")}className="px-4 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-medium text-sm">+ Create Event</button>
      </div>
    </div>
    <div className="grid grid-cols-3 gap-4 mb-8">
      {[["Total Events",stats.total,"violet"],["Upcoming",stats.upcoming,"emerald"],["Total Registrations",stats.totalReg,"blue"]].map(([l,v])=>(
        <div key={l}className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm text-center"><p className="text-3xl font-bold text-slate-900">{v}</p><p className="text-sm text-slate-500 mt-1">{l}</p></div>
      ))}
    </div>
    {events.length===0?<div className="text-center py-20"><p className="text-slate-500 mb-4">No events created yet</p><button onClick={()=>navigate("/create-event")}className="px-4 py-2 bg-violet-600 text-white rounded-xl text-sm">Create First Event</button></div>:
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{events.map(ev=>(
      <motion.div key={ev._id}initial={{opacity:0,y:12}}animate={{opacity:1,y:0}}className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex items-start justify-between mb-3"><h3 className="font-semibold text-slate-900 flex-1 pr-2">{ev.title}</h3><span className={`text-xs px-2 py-0.5 rounded-full shrink-0 ${new Date(ev.date)>new Date()?"bg-emerald-50 text-emerald-700":"bg-slate-100 text-slate-500"}`}>{new Date(ev.date)>new Date()?"Upcoming":"Past"}</span></div>
        <p className="text-xs text-slate-400 mb-1">📅 {new Date(ev.date).toLocaleDateString()}</p>
        <p className="text-xs text-slate-400 mb-3">📍 {ev.location}</p>
        <div className="w-full bg-slate-100 rounded-full h-1.5 mb-3"><div className="bg-violet-500 h-1.5 rounded-full"style={{width:`${Math.min((ev.registrationCount/ev.capacity)*100,100)}%`}}/></div>
        <p className="text-xs text-slate-400 mb-4">{ev.registrationCount}/{ev.capacity} registered</p>
        <div className="flex gap-2 pt-3 border-t border-slate-100">
          <button onClick={()=>navigate(`/events/${ev._id}`)}className="flex-1 py-2 rounded-xl text-xs font-medium bg-violet-50 text-violet-700 hover:bg-violet-100">View</button>
          <button onClick={()=>del(ev._id)}className="px-3 py-2 rounded-xl text-xs bg-red-50 text-red-500 hover:bg-red-100">Delete</button>
        </div>
      </motion.div>
    ))}</div>}
  </div>;
}
