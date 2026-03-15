import{useState,useEffect}from"react";
import{useParams,useNavigate}from"react-router-dom";
import{motion}from"framer-motion";
import toast from"react-hot-toast";
import API from"../utils/api";
import{useAuth}from"../context/AuthContext";
import Loader,{Spinner}from"../components/Loader";
export default function EventDetail(){
  const{id}=useParams();const navigate=useNavigate();const{user}=useAuth();
  const[data,setData]=useState(null);const[loading,setLoading]=useState(true);const[registering,setRegistering]=useState(false);const[notes,setNotes]=useState("");
  useEffect(()=>{API.get(`/events/${id}`).then(r=>setData(r.data)).catch(()=>{toast.error("Not found");navigate("/");}).finally(()=>setLoading(false));},[id,navigate]);
  const handleRegister=async()=>{
    if(!user)return navigate("/login");
    setRegistering(true);
    try{const r=await API.post(`/registrations/${id}`,{notes});toast.success(r.data.message);setData(d=>({...d,isRegistered:true,event:{...d.event,registrationCount:d.event.registrationCount+1}}));}
    catch(err){toast.error(err.response?.data?.error||"Registration failed");}
    finally{setRegistering(false);}
  };
  if(loading)return<Loader full/>;if(!data)return null;
  const{event:ev,isRegistered}=data;
  const spotsLeft=ev.capacity-ev.registrationCount;
  return<div className="max-w-4xl mx-auto px-4 py-8">
    <button onClick={()=>navigate(-1)}className="text-sm text-slate-500 hover:text-violet-600 mb-6">← Back</button>
    <motion.div initial={{opacity:0,y:16}}animate={{opacity:1,y:0}}className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="h-48 bg-gradient-to-br from-violet-400 to-purple-600 flex items-center justify-center"><span className="text-7xl">{ev.category==="conference"?"🎤":ev.category==="workshop"?"🔧":ev.category==="webinar"?"💻":ev.category==="concert"?"🎵":ev.category==="sports"?"⚽":"🎉"}</span></div>
      <div className="p-8">
        <div className="flex items-start justify-between flex-wrap gap-4 mb-4">
          <div><span className="text-xs font-medium px-3 py-1 bg-violet-100 text-violet-700 rounded-full mb-3 inline-block">{ev.category}</span><h1 className="text-3xl font-bold text-slate-900">{ev.title}</h1></div>
          <div className="text-right"><p className="text-2xl font-bold text-violet-600">{ev.price===0?"Free":`₹${ev.price}`}</p><p className="text-sm text-slate-400">{spotsLeft>0?`${spotsLeft} spots left`:"Full — join waitlist"}</p></div>
        </div>
        <div className="grid sm:grid-cols-3 gap-4 mb-6 text-sm">
          {[["📅","Date",new Date(ev.date).toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"})],["📍","Location",ev.location],["👤","Organizer",ev.organizer?.name]].map(([icon,label,val])=>(
            <div key={label}className="bg-slate-50 rounded-xl p-4"><p className="text-slate-400 text-xs mb-1">{icon} {label}</p><p className="font-medium text-slate-700">{val}</p></div>
          ))}
        </div>
        <div className="mb-6"><h3 className="font-semibold text-slate-900 mb-2">About this event</h3><p className="text-slate-600 leading-relaxed">{ev.description}</p></div>
        <div className="mb-4"><div className="w-full bg-slate-100 rounded-full h-2"><div className="bg-violet-500 h-2 rounded-full transition-all"style={{width:`${Math.min((ev.registrationCount/ev.capacity)*100,100)}%`}}/></div><p className="text-xs text-slate-400 mt-1">{ev.registrationCount}/{ev.capacity} registered</p></div>
        {isRegistered?<div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-center"><p className="text-emerald-700 font-semibold">✓ You're registered for this event!</p></div>:
        <div className="space-y-3">
          <textarea value={notes}onChange={e=>setNotes(e.target.value)}placeholder="Any notes or special requirements? (optional)"rows={2}className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"/>
          <button onClick={handleRegister}disabled={registering}className="w-full py-3 bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-xl flex items-center justify-center gap-2 disabled:opacity-60">
            {registering?<Spinner size={4}/>:null}{registering?"Registering…":ev.isFull?"Join Waitlist":"Register Now"}
          </button>
        </div>}
      </div>
    </motion.div>
  </div>;
}
