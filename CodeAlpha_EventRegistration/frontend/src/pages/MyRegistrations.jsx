import{useState,useEffect}from"react";
import{motion}from"framer-motion";
import{useNavigate}from"react-router-dom";
import toast from"react-hot-toast";
import API from"../utils/api";
import Loader from"../components/Loader";
export default function MyRegistrations(){
  const[regs,setRegs]=useState([]);const[loading,setLoading]=useState(true);const navigate=useNavigate();
  useEffect(()=>{API.get("/registrations/my").then(r=>setRegs(r.data.registrations)).catch(()=>toast.error("Failed")).finally(()=>setLoading(false));},[]);
  const cancel=async id=>{if(!window.confirm("Cancel registration?"))return;try{await API.patch(`/registrations/${id}/cancel`);setRegs(r=>r.filter(x=>x._id!==id));toast.success("Cancelled");}catch{toast.error("Failed");}};
  if(loading)return<Loader full/>;
  return<div className="max-w-4xl mx-auto px-4 py-8">
    <h1 className="text-2xl font-bold text-slate-900 mb-6">My Registrations</h1>
    {regs.length===0?<div className="text-center py-20"><p className="text-slate-500 mb-4">No registrations yet</p><button onClick={()=>navigate("/")}className="px-4 py-2 bg-violet-600 text-white rounded-xl text-sm">Browse Events</button></div>:
    <div className="space-y-4">{regs.map(reg=>(
      <motion.div key={reg._id}initial={{opacity:0,y:12}}animate={{opacity:1,y:0}}className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex items-center gap-4 flex-wrap">
        <div className="flex-1 min-w-0"><h3 className="font-semibold text-slate-900">{reg.event?.title}</h3><p className="text-xs text-slate-400 mt-1">📅 {new Date(reg.event?.date).toLocaleDateString()} · 📍 {reg.event?.location}</p></div>
        <div className="flex items-center gap-3">
          <span className={`text-xs font-medium px-3 py-1 rounded-full ${reg.status==="confirmed"?"bg-emerald-50 text-emerald-700":"bg-amber-50 text-amber-700"}`}>{reg.status}</span>
          <button onClick={()=>navigate(`/events/${reg.event?._id}`)}className="px-3 py-1.5 rounded-lg text-xs bg-violet-50 text-violet-700 hover:bg-violet-100">View</button>
          <button onClick={()=>cancel(reg._id)}className="px-3 py-1.5 rounded-lg text-xs bg-red-50 text-red-500 hover:bg-red-100">Cancel</button>
        </div>
      </motion.div>
    ))}</div>}
  </div>;
}
