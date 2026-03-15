import{useState}from"react";
import{useNavigate}from"react-router-dom";
import{motion}from"framer-motion";
import toast from"react-hot-toast";
import API from"../utils/api";
import{Spinner}from"../components/Loader";
const CATS=["conference","workshop","webinar","meetup","concert","sports","other"];
export default function CreateEvent(){
  const[form,setForm]=useState({title:"",description:"",date:"",location:"",category:"other",capacity:100,price:0});
  const[loading,setLoading]=useState(false);const navigate=useNavigate();
  const set=k=>e=>setForm(f=>({...f,[k]:e.target.value}));
  const handle=async e=>{e.preventDefault();setLoading(true);try{const r=await API.post("/events",form);toast.success("Event created!");navigate(`/events/${r.data.event._id}`);}catch(err){toast.error(err.response?.data?.error||"Failed");}finally{setLoading(false);};};
  return<div className="max-w-2xl mx-auto px-4 py-8">
    <motion.div initial={{opacity:0,y:16}}animate={{opacity:1,y:0}}className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Create New Event</h1>
      <form onSubmit={handle}className="space-y-4">
        {[["title","text","Event title *","My Awesome Event"],["location","text","Location *","Mumbai, India"]].map(([k,t,label,ph])=>(
          <div key={k}><label className="block text-sm font-medium text-slate-700 mb-1">{label}</label><input required type={t}value={form[k]}onChange={set(k)}placeholder={ph}className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"/></div>
        ))}
        <div><label className="block text-sm font-medium text-slate-700 mb-1">Description *</label><textarea required value={form.description}onChange={set("description")}placeholder="Describe your event…"rows={4}className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"/></div>
        <div className="grid grid-cols-2 gap-3">
          <div><label className="block text-sm font-medium text-slate-700 mb-1">Date & Time *</label><input required type="datetime-local"value={form.date}onChange={set("date")}className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"/></div>
          <div><label className="block text-sm font-medium text-slate-700 mb-1">Category</label><select value={form.category}onChange={set("category")}className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500">{CATS.map(c=><option key={c}value={c}>{c.charAt(0).toUpperCase()+c.slice(1)}</option>)}</select></div>
          <div><label className="block text-sm font-medium text-slate-700 mb-1">Capacity *</label><input required type="number"min={1}value={form.capacity}onChange={set("capacity")}className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"/></div>
          <div><label className="block text-sm font-medium text-slate-700 mb-1">Price (₹, 0 = Free)</label><input type="number"min={0}value={form.price}onChange={set("price")}className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"/></div>
        </div>
        <div className="flex gap-3 pt-2">
          <button type="button"onClick={()=>navigate(-1)}className="flex-1 py-3 rounded-xl border border-slate-300 text-sm text-slate-700 hover:bg-slate-50">Cancel</button>
          <button type="submit"disabled={loading}className="flex-1 py-3 rounded-xl bg-violet-600 text-white text-sm font-medium flex items-center justify-center gap-2 hover:bg-violet-700 disabled:opacity-60">{loading?<Spinner size={4}/>:null}{loading?"Creating…":"Create Event"}</button>
        </div>
      </form>
    </motion.div>
  </div>;
}
