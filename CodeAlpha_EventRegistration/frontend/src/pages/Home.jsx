import{useState,useEffect}from"react";
import{motion}from"framer-motion";
import{useNavigate}from"react-router-dom";
import toast from"react-hot-toast";
import API from"../utils/api";
import Loader from"../components/Loader";
const CATS=["all","conference","workshop","webinar","meetup","concert","sports","other"];
const catColors={conference:"bg-blue-100 text-blue-700",workshop:"bg-green-100 text-green-700",webinar:"bg-purple-100 text-purple-700",meetup:"bg-orange-100 text-orange-700",concert:"bg-pink-100 text-pink-700",sports:"bg-red-100 text-red-700",other:"bg-slate-100 text-slate-700"};
export default function Home(){
  const[events,setEvents]=useState([]);const[loading,setLoading]=useState(true);const[search,setSearch]=useState("");const[category,setCategory]=useState("all");const[page,setPage]=useState(1);const[pagination,setPag]=useState({});
  const navigate=useNavigate();
  useEffect(()=>{
    setLoading(true);
    API.get("/events",{params:{page,limit:9,search,category,upcoming:"true"}}).then(r=>{setEvents(r.data.events);setPag(r.data.pagination);}).catch(()=>toast.error("Failed to load")).finally(()=>setLoading(false));
  },[page,search,category]);
  return<div>
    <section className="bg-gradient-to-br from-violet-600 to-purple-700 text-white py-20 px-4 text-center">
      <motion.h1 initial={{opacity:0,y:20}}animate={{opacity:1,y:0}}className="text-5xl font-bold mb-4">Discover Amazing Events</motion.h1>
      <motion.p initial={{opacity:0}}animate={{opacity:1}}transition={{delay:0.2}}className="text-violet-200 text-lg mb-8 max-w-xl mx-auto">Find and register for events that match your interests</motion.p>
      <motion.input initial={{opacity:0,y:10}}animate={{opacity:1,y:0}}transition={{delay:0.3}}value={search}onChange={e=>{setSearch(e.target.value);setPage(1);}}placeholder="Search events by name, location…"className="w-full max-w-xl px-5 py-3 rounded-2xl text-slate-900 placeholder-slate-400 text-sm focus:outline-none shadow-lg"/>
    </section>
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex gap-2 flex-wrap mb-6">{CATS.map(c=><button key={c}onClick={()=>{setCategory(c);setPage(1);}}className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${category===c?"bg-violet-600 text-white":"bg-white border border-slate-200 text-slate-600 hover:border-violet-400"}`}>{c.charAt(0).toUpperCase()+c.slice(1)}</button>)}</div>
      {loading?<Loader/>:events.length===0?<div className="text-center py-20"><p className="text-slate-500">No events found</p></div>:
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{events.map((ev,i)=>(
        <motion.div key={ev._id}initial={{opacity:0,y:20}}animate={{opacity:1,y:0}}transition={{delay:i*0.05}}onClick={()=>navigate(`/events/${ev._id}`)}className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer overflow-hidden group">
          <div className="h-40 bg-gradient-to-br from-violet-100 to-purple-200 relative overflow-hidden flex items-center justify-center">
            <span className="text-5xl">{ev.category==="conference"?"🎤":ev.category==="workshop"?"🔧":ev.category==="webinar"?"💻":ev.category==="concert"?"🎵":ev.category==="sports"?"⚽":"🎉"}</span>
            <span className={`absolute top-3 right-3 text-xs font-medium px-2 py-1 rounded-full ${catColors[ev.category]||catColors.other}`}>{ev.category}</span>
          </div>
          <div className="p-5">
            <h3 className="font-semibold text-slate-900 mb-1 group-hover:text-violet-600 transition-colors line-clamp-2">{ev.title}</h3>
            <p className="text-xs text-slate-400 mb-3">📅 {new Date(ev.date).toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric",year:"numeric"})}</p>
            <p className="text-xs text-slate-400 mb-3">📍 {ev.location}</p>
            <div className="flex items-center justify-between"><span className="text-sm font-semibold text-violet-600">{ev.price===0?"Free":`₹${ev.price}`}</span><span className="text-xs text-slate-400">{ev.registrationCount}/{ev.capacity} registered</span></div>
            {ev.isFull&&<span className="text-xs bg-red-50 text-red-600 px-2 py-1 rounded-full mt-2 inline-block">Full — Waitlist available</span>}
          </div>
        </motion.div>
      ))}</div>}
      {pagination.pages>1&&<div className="flex justify-center gap-2 mt-8">{Array.from({length:pagination.pages},(_,i)=>i+1).map(pg=><button key={pg}onClick={()=>setPage(pg)}className={`w-9 h-9 rounded-lg text-sm ${pg===page?"bg-violet-600 text-white":"bg-white border border-slate-200"}`}>{pg}</button>)}</div>}
    </div>
  </div>;
}
