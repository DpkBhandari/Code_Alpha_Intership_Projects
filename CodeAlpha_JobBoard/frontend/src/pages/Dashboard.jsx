import{useState,useEffect}from"react";
import{motion}from"framer-motion";
import{useNavigate}from"react-router-dom";
import toast from"react-hot-toast";
import API from"../utils/api";
import{useAuth}from"../context/AuthContext";
import Loader from"../components/Loader";
export default function Dashboard(){
  const{user}=useAuth();const navigate=useNavigate();
  const[jobs,setJobs]=useState([]);const[loading,setLoading]=useState(true);
  useEffect(()=>{API.get("/jobs/my").then(r=>setJobs(r.data.jobs)).catch(()=>toast.error("Load failed")).finally(()=>setLoading(false));},[]);
  const del=async id=>{if(!window.confirm("Delete job?"))return;try{await API.delete(`/jobs/${id}`);setJobs(j=>j.filter(x=>x._id!==id));toast.success("Deleted");}catch{toast.error("Failed");}};
  const toggle=async(id,isActive)=>{try{const r=await API.patch(`/jobs/${id}`,{isActive:!isActive});setJobs(j=>j.map(x=>x._id===id?r.data.job:x));}catch{toast.error("Failed");}};
  if(loading)return<Loader full/>;
  const activeJobs=jobs.filter(j=>j.isActive).length;const totalApps=jobs.reduce((s,j)=>s+j.applicationCount,0);
  return<div className="max-w-6xl mx-auto px-4 py-8">
    <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
      <div><h1 className="text-2xl font-bold text-slate-900">My Job Listings</h1><p className="text-slate-500 text-sm">Manage your posted jobs</p></div>
      <div className="flex gap-2"><button onClick={()=>navigate("/my-applications")}className="px-4 py-2.5 border border-teal-300 text-teal-700 rounded-xl font-medium text-sm hover:bg-teal-50">My Applications</button><button onClick={()=>navigate("/post-job")}className="px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-medium text-sm">+ Post Job</button></div>
    </div>
    <div className="grid grid-cols-3 gap-4 mb-8">
      {[["Posted Jobs",jobs.length],["Active",activeJobs],["Total Applications",totalApps]].map(([l,v])=>(
        <div key={l}className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm text-center"><p className="text-3xl font-bold text-slate-900">{v}</p><p className="text-sm text-slate-500 mt-1">{l}</p></div>
      ))}
    </div>
    {jobs.length===0?<div className="text-center py-20"><p className="text-slate-500 mb-4">No jobs posted yet</p><button onClick={()=>navigate("/post-job")}className="px-4 py-2 bg-teal-600 text-white rounded-xl text-sm">Post First Job</button></div>:
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{jobs.map(job=>(
      <motion.div key={job._id}initial={{opacity:0,y:12}}animate={{opacity:1,y:0}}className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex items-start justify-between mb-3"><h3 className="font-semibold text-slate-900 flex-1 pr-2">{job.title}</h3><span className={`text-xs px-2 py-0.5 rounded-full shrink-0 ${job.isActive?"bg-emerald-50 text-emerald-700":"bg-slate-100 text-slate-500"}`}>{job.isActive?"Active":"Closed"}</span></div>
        <p className="text-xs text-slate-400 mb-1">📍 {job.location} · {job.type}</p>
        <p className="text-xs text-slate-400 mb-3">{job.applicationCount} applications</p>
        <div className="flex gap-2 pt-3 border-t border-slate-100">
          <button onClick={()=>navigate(`/jobs/${job._id}`)}className="flex-1 py-2 rounded-xl text-xs font-medium bg-teal-50 text-teal-700 hover:bg-teal-100">View</button>
          <button onClick={()=>toggle(job._id,job.isActive)}className={`px-3 py-2 rounded-xl text-xs ${job.isActive?"bg-amber-50 text-amber-700":"bg-emerald-50 text-emerald-700"}`}>{job.isActive?"Close":"Reopen"}</button>
          <button onClick={()=>del(job._id)}className="px-3 py-2 rounded-xl text-xs bg-red-50 text-red-500">Del</button>
        </div>
      </motion.div>
    ))}</div>}
  </div>;
}
