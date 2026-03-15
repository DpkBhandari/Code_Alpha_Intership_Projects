import{useState,useEffect}from"react";
import{motion,AnimatePresence}from"framer-motion";
import toast from"react-hot-toast";
import API from"../utils/api";
import Loader,{Spinner}from"../components/Loader";
export default function Inventory(){
  const[items,setItems]=useState([]);const[loading,setLoading]=useState(true);const[lowOnly,setLowOnly]=useState(false);const[showModal,setModal]=useState(false);const[form,setForm]=useState({name:"",category:"other",quantity:"",unit:"kg",minThreshold:"",costPerUnit:"",supplier:""});const[saving,setSaving]=useState(false);
  const load=async()=>{try{const r=await API.get("/inventory",{params:{lowStock:lowOnly}});setItems(r.data.items);}catch{toast.error("Load failed");}finally{setLoading(false);};};
  useEffect(()=>{load();},[lowOnly]);
  const save=async e=>{e.preventDefault();setSaving(true);try{const r=await API.post("/inventory",form);setItems(i=>[...i,r.data.item]);setModal(false);setForm({name:"",category:"other",quantity:"",unit:"kg",minThreshold:"",costPerUnit:"",supplier:""});toast.success("Item added!");}catch(err){toast.error(err.response?.data?.error||"Failed");}finally{setSaving(false);};};
  const update=async(id,update)=>{try{const r=await API.patch(`/inventory/${id}`,update);setItems(i=>i.map(x=>x._id===id?r.data.item:x));}catch{toast.error("Failed");}};
  const del=async id=>{if(!window.confirm("Delete?"))return;try{await API.delete(`/inventory/${id}`);setItems(i=>i.filter(x=>x._id!==id));toast.success("Deleted");}catch{toast.error("Failed");}};
  if(loading)return<Loader/>;
  const lowCount=items.filter(i=>i.isLow).length;
  return<div className="max-w-7xl mx-auto px-4 py-6">
    <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
      <div><h1 className="text-2xl font-bold text-slate-900">Inventory</h1>{lowCount>0&&<p className="text-red-500 text-sm mt-1">⚠️ {lowCount} item{lowCount>1?"s":""} below threshold</p>}</div>
      <div className="flex gap-2">
        <button onClick={()=>setLowOnly(!lowOnly)}className={`px-4 py-2.5 rounded-xl text-sm font-medium border transition-colors ${lowOnly?"bg-red-500 text-white border-red-500":"border-slate-300 text-slate-700 hover:border-red-400"}`}>{lowOnly?"All Items":"Low Stock Only"}</button>
        <button onClick={()=>setModal(true)}className="px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-medium text-sm">+ Add Item</button>
      </div>
    </div>
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <table className="w-full text-sm"><thead className="bg-slate-50 border-b border-slate-200"><tr>{["Item","Category","Stock","Min. Threshold","Status","Actions"].map(h=><th key={h}className="text-left px-4 py-3 font-medium text-slate-600 text-xs">{h}</th>)}</tr></thead>
      <tbody><AnimatePresence>{items.map(item=>(
        <motion.tr key={item._id}initial={{opacity:0}}animate={{opacity:1}}exit={{opacity:0}}className="border-b border-slate-50 hover:bg-slate-50/50 last:border-0">
          <td className="px-4 py-3"><p className="font-medium text-slate-900">{item.name}</p>{item.supplier&&<p className="text-xs text-slate-400">{item.supplier}</p>}</td>
          <td className="px-4 py-3 capitalize text-slate-600 text-xs">{item.category}</td>
          <td className="px-4 py-3"><div className="flex items-center gap-2"><input type="number"min={0}defaultValue={item.quantity}onBlur={e=>update(item._id,{quantity:Number(e.target.value)})}className="w-20 px-2 py-1 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-orange-400"/><span className="text-xs text-slate-400">{item.unit}</span></div></td>
          <td className="px-4 py-3 text-slate-600">{item.minThreshold} {item.unit}</td>
          <td className="px-4 py-3"><span className={`text-xs px-2 py-1 rounded-full font-medium ${item.isLow?"bg-red-100 text-red-700":"bg-emerald-100 text-emerald-700"}`}>{item.isLow?"Low Stock":"OK"}</span></td>
          <td className="px-4 py-3"><button onClick={()=>del(item._id)}className="text-xs text-red-400 hover:text-red-600">Delete</button></td>
        </motion.tr>
      ))}</AnimatePresence></tbody></table>
      {items.length===0&&<p className="text-center text-slate-400 py-12">No inventory items</p>}
    </div>
    {showModal&&<div className="fixed inset-0 bg-black/40 z-40 flex items-center justify-center p-4"onClick={e=>{if(e.target===e.currentTarget)setModal(false);}}>
      <motion.div initial={{opacity:0,scale:0.95}}animate={{opacity:1,scale:1}}className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
        <div className="flex items-center justify-between mb-4"><h2 className="font-semibold text-slate-900">Add Inventory Item</h2><button onClick={()=>setModal(false)}className="text-slate-400 text-xl">×</button></div>
        <form onSubmit={save}className="space-y-3">
          <input required value={form.name}onChange={e=>setForm(f=>({...f,name:e.target.value}))}placeholder="Item name *"className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"/>
          <div className="grid grid-cols-2 gap-3">
            <select value={form.category}onChange={e=>setForm(f=>({...f,category:e.target.value}))}className="px-3 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"><option value="vegetable">Vegetable</option><option value="meat">Meat</option><option value="dairy">Dairy</option><option value="grain">Grain</option><option value="spice">Spice</option><option value="beverage">Beverage</option><option value="other">Other</option></select>
            <select value={form.unit}onChange={e=>setForm(f=>({...f,unit:e.target.value}))}className="px-3 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"><option value="kg">kg</option><option value="g">g</option><option value="L">L</option><option value="ml">ml</option><option value="pieces">pieces</option><option value="dozen">dozen</option></select>
            <input required type="number"min={0}value={form.quantity}onChange={e=>setForm(f=>({...f,quantity:e.target.value}))}placeholder="Current qty *"className="px-3 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"/>
            <input required type="number"min={0}value={form.minThreshold}onChange={e=>setForm(f=>({...f,minThreshold:e.target.value}))}placeholder="Min threshold *"className="px-3 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"/>
            <input type="number"min={0}value={form.costPerUnit}onChange={e=>setForm(f=>({...f,costPerUnit:e.target.value}))}placeholder="Cost per unit"className="px-3 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"/>
            <input value={form.supplier}onChange={e=>setForm(f=>({...f,supplier:e.target.value}))}placeholder="Supplier name"className="px-3 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"/>
          </div>
          <div className="flex gap-3 pt-1"><button type="button"onClick={()=>setModal(false)}className="flex-1 py-2.5 rounded-xl border border-slate-300 text-sm">Cancel</button><button type="submit"disabled={saving}className="flex-1 py-2.5 rounded-xl bg-orange-500 text-white text-sm font-medium flex items-center justify-center gap-2 disabled:opacity-60">{saving?<Spinner size={4}/>:null}{saving?"Saving…":"Add Item"}</button></div>
        </form>
      </motion.div>
    </div>}
  </div>;
}
