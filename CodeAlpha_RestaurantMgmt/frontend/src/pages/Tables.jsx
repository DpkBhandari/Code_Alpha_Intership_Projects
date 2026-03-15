import{useState,useEffect}from"react";
import{motion}from"framer-motion";
import toast from"react-hot-toast";
import API from"../utils/api";
import Loader from"../components/Loader";
const statusColors={available:"bg-emerald-100 text-emerald-700 border-emerald-200",occupied:"bg-red-100 text-red-700 border-red-200",reserved:"bg-amber-100 text-amber-700 border-amber-200",cleaning:"bg-blue-100 text-blue-700 border-blue-200"};
export default function Tables(){
  const[tables,setTables]=useState([]);const[loading,setLoading]=useState(true);const[showModal,setModal]=useState(false);const[form,setForm]=useState({number:"",capacity:4,location:"indoor"});
  useEffect(()=>{API.get("/tables").then(r=>setTables(r.data.tables)).catch(()=>toast.error("Load failed")).finally(()=>setLoading(false));},[]);
  const save=async e=>{e.preventDefault();try{const r=await API.post("/tables",form);setTables(t=>[...t,r.data.table]);setModal(false);setForm({number:"",capacity:4,location:"indoor"});toast.success("Table added!");}catch(err){toast.error(err.response?.data?.error||"Failed");}};
  const changeStatus=async(id,status)=>{try{const r=await API.patch(`/tables/${id}`,{status});setTables(t=>t.map(x=>x._id===id?r.data.table:x));}catch{toast.error("Failed");}};
  if(loading)return<Loader/>;
  const stats={available:tables.filter(t=>t.status==="available").length,occupied:tables.filter(t=>t.status==="occupied").length};
  return<div className="max-w-7xl mx-auto px-4 py-6">
    <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
      <div><h1 className="text-2xl font-bold text-slate-900">Tables</h1><p className="text-slate-500 text-sm">{stats.available} available · {stats.occupied} occupied</p></div>
      <button onClick={()=>setModal(true)}className="px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-medium text-sm">+ Add Table</button>
    </div>
    {tables.length===0?<p className="text-center text-slate-500 py-16">No tables yet</p>:
    <div className="grid sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">{tables.map(t=>(
      <motion.div key={t._id}initial={{opacity:0,scale:0.95}}animate={{opacity:1,scale:1}}className={`rounded-2xl border-2 p-4 text-center shadow-sm ${statusColors[t.status]}`}>
        <p className="text-2xl font-bold mb-1">T{t.number}</p>
        <p className="text-xs mb-1">👥 {t.capacity} seats</p>
        <p className="text-xs mb-3 capitalize">{t.location}</p>
        <span className="text-xs font-medium capitalize block mb-3">{t.status}</span>
        {t.status!=="occupied"&&<select onChange={e=>changeStatus(t._id,e.target.value)}value={t.status}className="w-full text-xs px-2 py-1 border rounded-lg bg-white/80 text-slate-700 focus:outline-none">
          <option value="available">Available</option><option value="reserved">Reserved</option><option value="cleaning">Cleaning</option>
        </select>}
        {t.currentOrder&&<p className="text-xs mt-2 font-medium">Order: {t.currentOrder.orderNumber}</p>}
      </motion.div>
    ))}</div>}
    {showModal&&<div className="fixed inset-0 bg-black/40 z-40 flex items-center justify-center p-4"onClick={e=>{if(e.target===e.currentTarget)setModal(false);}}>
      <motion.div initial={{opacity:0,scale:0.95}}animate={{opacity:1,scale:1}}className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
        <div className="flex items-center justify-between mb-4"><h2 className="font-semibold text-slate-900">Add Table</h2><button onClick={()=>setModal(false)}className="text-slate-400 text-xl">×</button></div>
        <form onSubmit={save}className="space-y-3">
          <input required type="number"min={1}value={form.number}onChange={e=>setForm(f=>({...f,number:e.target.value}))}placeholder="Table number *"className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"/>
          <input required type="number"min={1}value={form.capacity}onChange={e=>setForm(f=>({...f,capacity:e.target.value}))}placeholder="Seating capacity"className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"/>
          <select value={form.location}onChange={e=>setForm(f=>({...f,location:e.target.value}))}className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"><option value="indoor">Indoor</option><option value="outdoor">Outdoor</option><option value="private">Private</option></select>
          <div className="flex gap-3 pt-1"><button type="button"onClick={()=>setModal(false)}className="flex-1 py-2.5 rounded-xl border border-slate-300 text-sm">Cancel</button><button type="submit"className="flex-1 py-2.5 rounded-xl bg-orange-500 text-white text-sm font-medium hover:bg-orange-600">Add Table</button></div>
        </form>
      </motion.div>
    </div>}
  </div>;
}
