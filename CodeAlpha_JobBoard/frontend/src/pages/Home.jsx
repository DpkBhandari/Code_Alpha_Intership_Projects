import{useState,useEffect}from"react";
import{motion}from"framer-motion";
import{useNavigate}from"react-router-dom";
import toast from"react-hot-toast";
import API from"../utils/api";
import Loader from"../components/Loader";
const CATS=["all","tech","design","marketing","sales","finance","hr","operations","other"];
const TYPES=["all","full-time","part-time","contract","internship","remote"];
const typeColors={"full-time":"bg-blue-100 text-blue-700","part-time":"bg-purple-100 text-purple-700","contract":"bg-orange-100 text-orange-700","internship":"bg-pink-100 text-pink-700","remote":"bg-teal-100 text-teal-700"};
export default function Home(){
  const[jobs,setJobs]=useState([]);const[loading,setLoading]=useState(true);const[search,setSearch]=useState("");const[category,setCategory]=useState("all");const[type,setType]=useState("all");const[page,setPage]=useState(1);const[pagination,setPag]=useState({});
  const navigate=useNavigate();
  useEffect(()=>{
    setLoading(true);
    API.get("/jobs",{params:{page,limit:9,search,category,type}}).then(r=>{setJobs(r.data.jobs);setPag(r.data.pagination);}).catch(()=>toast.error("Load failed")).finally(()=>setLoading(false));
  },[page,search,category,type]);
  return<div>
    <section className="bg-gradient-to-br from-teal-600 to-cyan-700 text-white py-20 px-4 text-center">
      <motion.h1 initial={{opacity:0,y:20}}animate={{opacity:1,y:0}}className="text-5xl font-bold mb-4">Find Your Dream Job</motion.h1>
      <motion.p initial={{opacity:0}}animate={{opacity:1}}transition={{delay:0.2}}className="text-teal-100 text-lg mb-8 max-w-xl mx-auto">Thousands of opportunities waiting for you</motion.p>
      <motion.input initial={{opacity:0,y:10}}animate={{opacity:1,y:0}}transition={{delay:0.3}}value={search}onChange={e=>{setSearch(e.target.value);setPage(1);}}placeholder="Search job title, company, skills…"className="w-full max-w-xl px-5 py-3 rounded-2xl text-slate-900 placeholder-slate-400 text-sm focus:outline-none shadow-lg"/>
    </section>
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-wrap gap-4 mb-6">
        <div className="flex gap-2 flex-wrap">{CATS.map(c=><button key={c}onClick={()=>{setCategory(c);setPage(1);}}className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${category===c?"bg-teal-600 text-white":"bg-white border border-slate-200 text-slate-600 hover:border-teal-400"}`}>{c.charAt(0).toUpperCase()+c.slice(1)}</button>)}</div>
        <div className="flex gap-2 flex-wrap">{TYPES.map(t=><button key={t}onClick={()=>{setType(t);setPage(1);}}className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${type===t?"bg-cyan-600 text-white":"bg-white border border-slate-200 text-slate-600 hover:border-cyan-400"}`}>{t.charAt(0).toUpperCase()+t.slice(1)}</button>)}</div>
      </div>
      {loading?<Loader/>:jobs.length===0?<div className="text-center py-20"><p className="text-slate-500">No jobs found</p></div>:
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{jobs.map((job,i)=>(
        <motion.div key={job._id}initial={{opacity:0,y:20}}animate={{opacity:1,y:0}}transition={{delay:i*0.04}}onClick={()=>navigate(`/jobs/${job._id}`)}className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer p-5 group">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center text-teal-700 font-bold text-sm">{job.company.charAt(0)}</div>
            <span className={`text-xs font-medium px-2 py-1 rounded-full ${typeColors[job.type]||"bg-slate-100 text-slate-700"}`}>{job.type}</span>
          </div>
          <h3 className="font-semibold text-slate-900 mb-1 group-hover:text-teal-600 transition-colors">{job.title}</h3>
          <p className="text-sm text-slate-500 mb-2">{job.company}</p>
          <p className="text-xs text-slate-400 mb-3">📍 {job.location} · 💼 {job.experience}</p>
          {job.skills?.length>0&&<div className="flex flex-wrap gap-1 mb-3">{job.skills.slice(0,3).map(s=><span key={s}className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{s}</span>)}</div>}
          <div className="flex items-center justify-between pt-3 border-t border-slate-100">
            <span className="text-sm font-semibold text-teal-600">{job.salary?.min?`₹${Math.round(job.salary.min/1000)}K-${Math.round(job.salary.max/1000)}K`:"Salary not listed"}</span>
            <span className="text-xs text-slate-400">{job.applicationCount} applied</span>
          </div>
        </motion.div>
      ))}</div>}
      {pagination.pages>1&&<div className="flex justify-center gap-2 mt-8">{Array.from({length:pagination.pages},(_,i)=>i+1).map(pg=><button key={pg}onClick={()=>setPage(pg)}className={`w-9 h-9 rounded-lg text-sm ${pg===page?"bg-teal-600 text-white":"bg-white border border-slate-200"}`}>{pg}</button>)}</div>}
    </div>
  </div>;
}
