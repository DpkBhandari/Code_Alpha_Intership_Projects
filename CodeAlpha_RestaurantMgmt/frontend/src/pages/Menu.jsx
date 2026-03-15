import{useState,useEffect}from"react";
import{motion,AnimatePresence}from"framer-motion";
import toast from"react-hot-toast";
import API from"../utils/api";
import Loader,{Spinner}from"../components/Loader";
const CATS=["all","starter","main","dessert","beverage","special"];
export default function Menu(){
  const[items,setItems]=useState([]);const[loading,setLoading]=useState(true);const[cat,setCat]=useState("all");const[showModal,setModal]=useState(false);const[form,setForm]=useState({name:"",description:"",price:"",category:"main",isVeg:false,preparationTime:15});const[saving,setSaving]=useState(false);
  const load=async()=>{setLoading(true);try{const r=await API.get("/menu",{params:{category:cat}});setItems(r.data.items);}catch{toast.error("Load failed");}finally{setLoading(false);};};
  useEffect(()=>{load();},[cat]);
  const save=async e=>{e.preventDefault();setSaving(true);try{const r=await API.post("/menu",form);setItems(i=>[...i,r.data.item]);setModal(false);setForm({name:"",description:"",price:"",category:"main",isVeg:false,preparationTime:15});toast.success("Item added!");}catch(err){toast.error(err.response?.data?.error||"Failed");}finally{setSaving(false);};};
  const toggle=async id=>{try{const item=items.find(i=>i._id===id);const r=await API.patch(`/menu/${id}`,{isAvailable:!item.isAvailable});setItems(i=>i.map(x=>x._id===id?r.data.item:x));}catch{toast.error("Failed");}};
  const del=async id=>{if(!window.confirm("Delete?"))return;try{await API.delete(`/menu/${id}`);setItems(i=>i.filter(x=>x._id!==id));toast.success("Deleted");}catch{toast.error("Failed");}};
  if(loading)return<Loader/>;
  return<div className="max-w-7xl mx-auto px-4 py-6">
    <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
      <h1 className="text-2xl font-bold text-slate-900">Menu Management</h1>
      <button onClick={()=>setModal(true)}className="px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-medium text-sm">+ Add Item</button>
    </div>
    <div className="flex gap-2 flex-wrap mb-6">{CATS.map(c=><button key={c}onClick={()=>setCat(c)}className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${cat===c?"bg-orange-500 text-white":"bg-white border border-slate-200 text-slate-600 hover:border-orange-400"}`}>{c.charAt(0).toUpperCase()+c.slice(1)}</button>)}</div>
    <AnimatePresence><div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">{items.map(item=>(
      <motion.div key={item._id}layout initial={{opacity:0,scale:0.95}}animate={{opacity:1,scale:1}}exit={{opacity:0,scale:0.9}}className={`bg-white rounded-2xl border p-4 shadow-sm ${item.isAvailable?"border-slate-200":"border-slate-100 opacity-60"}`}>
        <div className="flex items-start justify-between mb-2"><h3 className="font-semibold text-slate-900 text-sm">{item.name}</h3><span className={`text-xs px-2 py-0.5 rounded-full shrink-0 ml-1 ${item.isVeg?"bg-green-100 text-green-700":"bg-red-100 text-red-700"}`}>{item.isVeg?"Veg":"Non-veg"}</span></div>
        <p className="text-xs text-slate-400 mb-2 line-clamp-2">{item.description}</p>
        <p className="text-lg font-bold text-orange-500 mb-1">₹{item.price}</p>
        <p className="text-xs text-slate-400 mb-3">⏱ {item.preparationTime}min · {item.category}</p>
        <div className="flex gap-2">
          <button onClick={()=>toggle(item._id)}className={`flex-1 py-1.5 rounded-lg text-xs font-medium ${item.isAvailable?"bg-amber-50 text-amber-700":"bg-emerald-50 text-emerald-700"}`}>{item.isAvailable?"Mark Unavail.":"Mark Avail."}</button>
          <button onClick={()=>del(item._id)}className="px-2 py-1.5 rounded-lg text-xs bg-red-50 text-red-500">Del</button>
        </div>
      </motion.div>
    ))}</div></AnimatePresence>
    {showModal&&<div className="fixed inset-0 bg-black/40 z-40 flex items-center justify-center p-4"onClick={e=>{if(e.target===e.currentTarget)setModal(false);}}>
      <motion.div initial={{opacity:0,scale:0.95}}animate={{opacity:1,scale:1}}className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
        <div className="flex items-center justify-between mb-4"><h2 className="font-semibold text-slate-900">Add Menu Item</h2><button onClick={()=>setModal(false)}className="text-slate-400 hover:text-slate-600 text-xl">×</button></div>
        <form onSubmit={save}className="space-y-3">
          <input required value={form.name}onChange={e=>setForm(f=>({...f,name:e.target.value}))}placeholder="Item name *"className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"/>
          <textarea value={form.description}onChange={e=>setForm(f=>({...f,description:e.target.value}))}placeholder="Description"rows={2}className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"/>
          <div className="grid grid-cols-2 gap-3">
            <input required type="number"min={0}value={form.price}onChange={e=>setForm(f=>({...f,price:e.target.value}))}placeholder="Price ₹ *"className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"/>
            <select value={form.category}onChange={e=>setForm(f=>({...f,category:e.target.value}))}className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"><option value="starter">Starter</option><option value="main">Main</option><option value="dessert">Dessert</option><option value="beverage">Beverage</option><option value="special">Special</option></select>
            <input type="number"min={1}value={form.preparationTime}onChange={e=>setForm(f=>({...f,preparationTime:e.target.value}))}placeholder="Prep time (min)"className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"/>
            <label className="flex items-center gap-2 px-4 py-2.5 border border-slate-300 rounded-xl cursor-pointer"><input type="checkbox"checked={form.isVeg}onChange={e=>setForm(f=>({...f,isVeg:e.target.checked}))}className="rounded"/><span className="text-sm text-slate-700">Vegetarian</span></label>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button"onClick={()=>setModal(false)}className="flex-1 py-2.5 rounded-xl border border-slate-300 text-sm">Cancel</button>
            <button type="submit"disabled={saving}className="flex-1 py-2.5 rounded-xl bg-orange-500 text-white text-sm font-medium flex items-center justify-center gap-2 disabled:opacity-60">{saving?<Spinner size={4}/>:null}{saving?"Saving…":"Add Item"}</button>
          </div>
        </form>
      </motion.div>
    </div>}
  </div>;
}
