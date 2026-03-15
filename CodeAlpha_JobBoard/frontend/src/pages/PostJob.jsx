import{useState}from"react";
import{useNavigate}from"react-router-dom";
import{motion}from"framer-motion";
import toast from"react-hot-toast";
import API from"../utils/api";
import{Spinner}from"../components/Loader";
export default function PostJob(){
  const[form,setForm]=useState({title:"",company:"",description:"",location:"",type:"full-time",experience:"fresher",category:"tech",skills:"",salaryMin:"",salaryMax:""});
  const[loading,setLoading]=useState(false);const navigate=useNavigate();
  const set=k=>e=>setForm(f=>({...f,[k]:e.target.value}));
  const handle=async e=>{
    e.preventDefault();setLoading(true);
    try{
      const payload={...form,skills:form.skills.split(",").map(s=>s.trim()).filter(Boolean)};
      if(form.salaryMin)payload.salary={min:Number(form.salaryMin),max:Number(form.salaryMax)||Number(form.salaryMin),currency:"INR"};
      const r=await API.post("/jobs",payload);toast.success("Job posted!");navigate(`/jobs/${r.data.job._id}`);
    }catch(err){toast.error(err.response?.data?.error||"Failed");}finally{setLoading(false);}
  };
  return<div className="max-w-2xl mx-auto px-4 py-8">
    <motion.div initial={{opacity:0,y:16}}animate={{opacity:1,y:0}}className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Post a Job</h1>
      <form onSubmit={handle}className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          {[["title","text","Job title *","Senior React Developer"],["company","text","Company *","Acme Corp"]].map(([k,t,label,ph])=>(
            <div key={k}><label className="block text-sm font-medium text-slate-700 mb-1">{label}</label><input required type={t}value={form[k]}onChange={set(k)}placeholder={ph}className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"/></div>
          ))}
        </div>
        <div><label className="block text-sm font-medium text-slate-700 mb-1">Job Description *</label><textarea required value={form.description}onChange={set("description")}placeholder="Describe the role, responsibilities…"rows={5}className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"/></div>
        <div><label className="block text-sm font-medium text-slate-700 mb-1">Location *</label><input required value={form.location}onChange={set("location")}placeholder="Mumbai, India / Remote"className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"/></div>
        <div><label className="block text-sm font-medium text-slate-700 mb-1">Skills (comma separated)</label><input value={form.skills}onChange={set("skills")}placeholder="React, Node.js, MongoDB"className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"/></div>
        <div className="grid grid-cols-2 gap-3">
          {[["type","Job type","full-time","part-time","contract","internship","remote"],["experience","Experience","fresher","1-2 years","3-5 years","5+ years"],["category","Category","tech","design","marketing","sales","finance","hr","operations","other"]].slice(0,2).map(([k,label,...opts])=>(
            <div key={k}><label className="block text-sm font-medium text-slate-700 mb-1">{label}</label><select value={form[k]}onChange={set(k)}className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500">{opts.map(o=><option key={o}value={o}>{o.charAt(0).toUpperCase()+o.slice(1)}</option>)}</select></div>
          ))}
          <div><label className="block text-sm font-medium text-slate-700 mb-1">Category</label><select value={form.category}onChange={set("category")}className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500">{["tech","design","marketing","sales","finance","hr","operations","other"].map(o=><option key={o}value={o}>{o.charAt(0).toUpperCase()+o.slice(1)}</option>)}</select></div>
          <div><label className="block text-sm font-medium text-slate-700 mb-1">Salary Min (₹/yr)</label><input type="number"min={0}value={form.salaryMin}onChange={set("salaryMin")}placeholder="500000"className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"/></div>
        </div>
        <div className="flex gap-3 pt-2">
          <button type="button"onClick={()=>navigate(-1)}className="flex-1 py-3 rounded-xl border border-slate-300 text-sm text-slate-700">Cancel</button>
          <button type="submit"disabled={loading}className="flex-1 py-3 rounded-xl bg-teal-600 text-white text-sm font-medium flex items-center justify-center gap-2 hover:bg-teal-700 disabled:opacity-60">{loading?<Spinner size={4}/>:null}{loading?"Posting…":"Post Job"}</button>
        </div>
      </form>
    </motion.div>
  </div>;
}
