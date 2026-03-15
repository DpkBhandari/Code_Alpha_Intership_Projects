import{useState,useEffect,useCallback}from"react";
import{motion}from"framer-motion";
import toast from"react-hot-toast";
import API from"../utils/api";
import Loader,{Spinner}from"../components/Loader";
const STATUSES=["all","pending","preparing","ready","served","cancelled"];
const statusColors={pending:"bg-yellow-100 text-yellow-700",preparing:"bg-blue-100 text-blue-700",ready:"bg-green-100 text-green-700",served:"bg-slate-100 text-slate-600",cancelled:"bg-red-100 text-red-700"};
const nextStatus={pending:"preparing",preparing:"ready",ready:"served"};
export default function Orders(){
  const[orders,setOrders]=useState([]);const[loading,setLoading]=useState(true);const[status,setStatus]=useState("all");const[showModal,setModal]=useState(false);
  const[menuItems,setMenuItems]=useState([]);const[orderItems,setOrderItems]=useState([]);const[form,setForm]=useState({tableNumber:"",customerName:"",orderType:"dine-in",notes:""});const[creating,setCreating]=useState(false);
  const load=useCallback(async()=>{try{const r=await API.get("/orders",{params:{status,limit:30}});setOrders(r.data.orders);}catch{toast.error("Load failed");}finally{setLoading(false);};},[status]);
  useEffect(()=>{load();},[load]);
  const openModal=async()=>{try{const r=await API.get("/menu",{params:{available:true}});setMenuItems(r.data.items);setModal(true);}catch{toast.error("Failed to load menu");}};
  const addItem=item=>{setOrderItems(oi=>{const ex=oi.find(i=>i.menuItem===item._id);return ex?oi.map(i=>i.menuItem===item._id?{...i,quantity:i.quantity+1}:i):[...oi,{menuItem:item._id,name:item.name,price:item.price,quantity:1}];});};
  const removeItem=id=>setOrderItems(oi=>oi.filter(i=>i.menuItem!==id));
  const submitOrder=async()=>{if(!orderItems.length)return toast.error("Add items first");setCreating(true);try{const r=await API.post("/orders",{...form,items:orderItems});setOrders(o=>[r.data.order,...o]);setModal(false);setOrderItems([]);setForm({tableNumber:"",customerName:"",orderType:"dine-in",notes:""});toast.success("Order created!");}catch(err){toast.error(err.response?.data?.error||"Failed");}finally{setCreating(false);};};
  const advance=async order=>{const ns=nextStatus[order.status];if(!ns)return;try{const r=await API.patch(`/orders/${order._id}/status`,{status:ns});setOrders(o=>o.map(x=>x._id===order._id?r.data.order:x));toast.success(`Order → ${ns}`);}catch{toast.error("Failed");}};
  if(loading)return<Loader/>;
  const total=orderItems.reduce((s,i)=>s+i.price*i.quantity,0);
  return<div className="max-w-7xl mx-auto px-4 py-6">
    <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
      <h1 className="text-2xl font-bold text-slate-900">Orders</h1>
      <button onClick={openModal}className="px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-medium text-sm">+ New Order</button>
    </div>
    <div className="flex gap-2 flex-wrap mb-6">{STATUSES.map(s=><button key={s}onClick={()=>setStatus(s)}className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${status===s?"bg-orange-500 text-white":"bg-white border border-slate-200 text-slate-600 hover:border-orange-400"}`}>{s.charAt(0).toUpperCase()+s.slice(1)}</button>)}</div>
    {orders.length===0?<div className="text-center py-20"><p className="text-slate-500">No orders found</p></div>:
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{orders.map(order=>(
      <motion.div key={order._id}layout initial={{opacity:0,y:12}}animate={{opacity:1,y:0}}className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex items-start justify-between mb-3"><div><p className="font-bold text-slate-900">{order.orderNumber}</p><p className="text-xs text-slate-400">Table {order.tableNumber||"Takeaway"} · {order.orderType}</p></div><span className={`text-xs px-2 py-1 rounded-full ${statusColors[order.status]}`}>{order.status}</span></div>
        <div className="space-y-1 mb-3">{order.items.map((item,i)=><div key={i}className="flex justify-between text-xs text-slate-600"><span>{item.name} ×{item.quantity}</span><span>₹{item.price*item.quantity}</span></div>)}</div>
        <div className="flex items-center justify-between pt-3 border-t border-slate-100 mb-3"><span className="text-sm font-bold text-slate-900">Total: ₹{order.total}</span><span className="text-xs text-slate-400">{new Date(order.createdAt).toLocaleTimeString()}</span></div>
        {nextStatus[order.status]&&<button onClick={()=>advance(order)}className="w-full py-2 rounded-xl text-xs font-medium bg-orange-50 text-orange-700 hover:bg-orange-100">Mark as {nextStatus[order.status]}</button>}
      </motion.div>
    ))}</div>}
    {showModal&&<div className="fixed inset-0 bg-black/40 z-40 flex items-center justify-center p-4"onClick={e=>{if(e.target===e.currentTarget)setModal(false);}}>
      <motion.div initial={{opacity:0,scale:0.95}}animate={{opacity:1,scale:1}}className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6">
        <div className="flex items-center justify-between mb-4 sticky top-0 bg-white pb-2 border-b border-slate-100"><h2 className="font-semibold text-slate-900">New Order</h2><button onClick={()=>setModal(false)}className="text-slate-400 text-xl">×</button></div>
        <div className="grid grid-cols-3 gap-3 mb-4">
          <input value={form.tableNumber}onChange={e=>setForm(f=>({...f,tableNumber:e.target.value}))}placeholder="Table #"className="px-3 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"/>
          <input value={form.customerName}onChange={e=>setForm(f=>({...f,customerName:e.target.value}))}placeholder="Customer name"className="px-3 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"/>
          <select value={form.orderType}onChange={e=>setForm(f=>({...f,orderType:e.target.value}))}className="px-3 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"><option value="dine-in">Dine In</option><option value="takeaway">Takeaway</option><option value="delivery">Delivery</option></select>
        </div>
        <h3 className="font-medium text-slate-700 mb-2 text-sm">Select Items</h3>
        <div className="grid sm:grid-cols-2 gap-2 mb-4 max-h-48 overflow-y-auto">{menuItems.map(item=><button key={item._id}onClick={()=>addItem(item)}className="flex items-center justify-between p-3 bg-slate-50 rounded-xl hover:bg-orange-50 transition-colors text-left"><div><p className="text-sm font-medium text-slate-800">{item.name}</p><p className="text-xs text-slate-400">{item.category} · {item.preparationTime}min</p></div><span className="text-sm font-bold text-orange-500">₹{item.price}</span></button>)}</div>
        {orderItems.length>0&&<><h3 className="font-medium text-slate-700 mb-2 text-sm">Order Summary</h3>
        <div className="bg-slate-50 rounded-xl p-3 mb-4 space-y-2">{orderItems.map(item=><div key={item.menuItem}className="flex items-center justify-between text-sm"><span>{item.name} ×{item.quantity}</span><div className="flex items-center gap-2"><span className="text-slate-600">₹{item.price*item.quantity}</span><button onClick={()=>removeItem(item.menuItem)}className="text-red-400 hover:text-red-600 text-xs">✕</button></div></div>)}
        <div className="border-t border-slate-200 pt-2 flex justify-between font-bold"><span>Total</span><span className="text-orange-500">₹{Math.round(total*1.05)}</span></div></div></>}
        <button onClick={submitOrder}disabled={creating||!orderItems.length}className="w-full py-3 rounded-xl bg-orange-500 text-white font-medium flex items-center justify-center gap-2 hover:bg-orange-600 disabled:opacity-60">{creating?<Spinner size={4}/>:null}{creating?"Placing…":"Place Order"}</button>
      </motion.div>
    </div>}
  </div>;
}
