import{useState,useEffect}from"react";
import{motion}from"framer-motion";
import{useNavigate}from"react-router-dom";
import toast from"react-hot-toast";
import API from"../utils/api";
import Loader from"../components/Loader";
const statusColors={applied:"bg-blue-100 text-blue-700",reviewing:"bg-yellow-100 text-yellow-700",shortlisted:"bg-green-100 text-green-700",rejected:"bg-red-100 text-red-600",hired:"bg-emerald-100 text-emerald-700"};
export default function MyApplications(){
  const[apps,setApps]=useState([]);const[loading,setLoading]=useState(true);const navigate=useNavigate();
  useEffect(()=>{API.get("/applications/my").then(r=>setApps(r.data.applications)).catch(()=>toast.error("Failed")).finally(()=>setLoading(false));},[]);
  if(loading)return<Loader full/>;
  return<div className="max-w-4xl mx-auto px-4 py-8">
    <h1 className="text-2xl font-bold text-slate-900 mb-6">My Applications</h1>
    {apps.length===0?<div className="text-center py-20"><p className="text-slate-500 mb-4">No applications yet</p><button onClick={()=>navigate("/")}className="px-4 py-2 bg-teal-600 text-white rounded-xl text-sm">Browse Jobs</button></div>:
    <div className="space-y-4">{apps.map(app=>(
      <motion.div key={app._id}initial={{opacity:0,y:12}}animate={{opacity:1,y:0}}className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex items-center gap-4 flex-wrap">
        <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center text-teal-700 font-bold shrink-0">{app.job?.company?.charAt(0)||"?"}</div>
        <div className="flex-1 min-w-0"><h3 className="font-semibold text-slate-900">{app.job?.title}</h3><p className="text-sm text-slate-500">{app.job?.company} · {app.job?.location}</p></div>
        <div className="flex items-center gap-3">
          <span className={`text-xs font-medium px-3 py-1 rounded-full ${statusColors[app.status]}`}>{app.status}</span>
          <p className="text-xs text-slate-400">{new Date(app.createdAt).toLocaleDateString()}</p>
          <button onClick={()=>navigate(`/jobs/${app.job?._id}`)}className="px-3 py-1.5 rounded-lg text-xs bg-teal-50 text-teal-700 hover:bg-teal-100">View Job</button>
        </div>
      </motion.div>
    ))}</div>}
  </div>;
}
