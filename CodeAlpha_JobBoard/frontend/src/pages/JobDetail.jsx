import{useState,useEffect}from"react";
import{useParams,useNavigate}from"react-router-dom";
import{motion}from"framer-motion";
import toast from"react-hot-toast";
import API from"../utils/api";
import{useAuth}from"../context/AuthContext";
import Loader,{Spinner}from"../components/Loader";
export default function JobDetail(){
  const{id}=useParams();const navigate=useNavigate();const{user}=useAuth();
  const[data,setData]=useState(null);const[loading,setLoading]=useState(true);const[applying,setApplying]=useState(false);const[coverLetter,setCover]=useState("");const[showForm,setShowForm]=useState(false);
  useEffect(()=>{API.get(`/jobs/${id}`).then(r=>setData(r.data)).catch(()=>{toast.error("Not found");navigate("/");}).finally(()=>setLoading(false));},[id,navigate]);
  const apply=async()=>{
    if(!user)return navigate("/login");
    setApplying(true);
    try{await API.post(`/applications/${id}`,{coverLetter});toast.success("Application submitted!");setData(d=>({...d,hasApplied:true}));setShowForm(false);}
    catch(err){toast.error(err.response?.data?.error||"Failed");}
    finally{setApplying(false);}
  };
  if(loading)return<Loader full/>;if(!data)return null;
  const{job,hasApplied}=data;
  const typeColors={"full-time":"bg-blue-100 text-blue-700","part-time":"bg-purple-100 text-purple-700","contract":"bg-orange-100 text-orange-700","internship":"bg-pink-100 text-pink-700","remote":"bg-teal-100 text-teal-700"};
  return<div className="max-w-4xl mx-auto px-4 py-8">
    <button onClick={()=>navigate(-1)}className="text-sm text-slate-500 hover:text-teal-600 mb-6">← Back</button>
    <motion.div initial={{opacity:0,y:16}}animate={{opacity:1,y:0}}className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 mb-6">
      <div className="flex items-start gap-4 mb-6">
        <div className="w-16 h-16 rounded-2xl bg-teal-100 flex items-center justify-center text-teal-700 font-bold text-2xl">{job.company.charAt(0)}</div>
        <div className="flex-1">
          <div className="flex items-start justify-between flex-wrap gap-2">
            <div><h1 className="text-2xl font-bold text-slate-900">{job.title}</h1><p className="text-slate-500 mt-1">{job.company}</p></div>
            <span className={`text-sm font-medium px-3 py-1 rounded-full ${typeColors[job.type]||"bg-slate-100 text-slate-700"}`}>{job.type}</span>
          </div>
        </div>
      </div>
      <div className="grid sm:grid-cols-4 gap-3 mb-6">
        {[["📍","Location",job.location],["💼","Experience",job.experience],["🏷️","Category",job.category],["💰","Salary",job.salary?.min?`₹${Math.round(job.salary.min/1000)}K-${Math.round(job.salary.max/1000)}K`:"Negotiable"]].map(([icon,label,val])=>(
          <div key={label}className="bg-slate-50 rounded-xl p-3 text-center"><p className="text-xs text-slate-400 mb-1">{icon} {label}</p><p className="text-sm font-medium text-slate-700 capitalize">{val}</p></div>
        ))}
      </div>
      {job.skills?.length>0&&<div className="mb-6"><h3 className="font-semibold text-slate-900 mb-3">Required Skills</h3><div className="flex flex-wrap gap-2">{job.skills.map(s=><span key={s}className="text-sm bg-teal-50 text-teal-700 px-3 py-1 rounded-full">{s}</span>)}</div></div>}
      <div className="mb-6"><h3 className="font-semibold text-slate-900 mb-3">Job Description</h3><p className="text-slate-600 leading-relaxed whitespace-pre-wrap">{job.description}</p></div>
      {job.requirements?.length>0&&<div className="mb-6"><h3 className="font-semibold text-slate-900 mb-3">Requirements</h3><ul className="space-y-2">{job.requirements.map((r,i)=><li key={i}className="flex items-start gap-2 text-slate-600 text-sm"><span className="text-teal-500 mt-0.5">✓</span>{r}</li>)}</ul></div>}
      <div className="border-t border-slate-100 pt-6">
        {hasApplied?<div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-center"><p className="text-emerald-700 font-semibold">✓ You've already applied for this position</p></div>:
        showForm?<div className="space-y-3"><h3 className="font-semibold text-slate-900">Write a cover letter</h3><textarea value={coverLetter}onChange={e=>setCover(e.target.value)}placeholder="Why are you the best candidate for this role?"rows={5}className="w-full px-4 py-3 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"/><div className="flex gap-3"><button onClick={()=>setShowForm(false)}className="flex-1 py-3 rounded-xl border border-slate-300 text-sm">Cancel</button><button onClick={apply}disabled={applying}className="flex-1 py-3 rounded-xl bg-teal-600 text-white font-medium flex items-center justify-center gap-2 disabled:opacity-60">{applying?<Spinner size={4}/>:null}{applying?"Submitting…":"Submit Application"}</button></div></div>:
        <button onClick={()=>{if(!user)return navigate("/login");setShowForm(true);}}className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl">Apply Now</button>}
      </div>
    </motion.div>
  </div>;
}
