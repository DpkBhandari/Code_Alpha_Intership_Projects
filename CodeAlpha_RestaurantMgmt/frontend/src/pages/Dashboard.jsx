import{useState,useEffect}from"react";
import{motion}from"framer-motion";
import{useNavigate}from"react-router-dom";
import toast from"react-hot-toast";
import API from"../utils/api";
import Loader from"../components/Loader";
export default function Dashboard(){
  const[report,setReport]=useState(null);const[orders,setOrders]=useState([]);const[inventory,setInventory]=useState({lowStockCount:0});const[loading,setLoading]=useState(true);const navigate=useNavigate();
  useEffect(()=>{Promise.all([API.get("/orders/report/daily"),API.get("/orders",{params:{status:"all",limit:5}}),API.get("/inventory")]).then(([r,o,i])=>{setReport(r.data);setOrders(o.data.orders);setInventory(i.data);}).catch(()=>toast.error("Load failed")).finally(()=>setLoading(false));},[]);
  if(loading)return<Loader full/>;
  const statusColors={pending:"bg-yellow-100 text-yellow-700",preparing:"bg-blue-100 text-blue-700",ready:"bg-green-100 text-green-700",served:"bg-slate-100 text-slate-700",cancelled:"bg-red-100 text-red-700"};
  return<div className="max-w-7xl mx-auto px-4 py-6">
    <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
      <div><h1 className="text-2xl font-bold text-slate-900">Restaurant Dashboard</h1><p className="text-slate-500 text-sm">Today's overview</p></div>
      <button onClick={()=>navigate("/orders")}className="px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-medium text-sm">+ New Order</button>
    </div>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {[["Today's Orders",report?.totalOrders||0,"📋"],["Revenue","₹"+(report?.revenue||0),"💰"],["Active Orders",(report?.byStatus?.pending||0)+(report?.byStatus?.preparing||0),"🔥"],["Low Stock",inventory.lowStockCount,"⚠️"]].map(([l,v,icon])=>(
        <motion.div key={l}initial={{opacity:0,y:16}}animate={{opacity:1,y:0}}className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="text-2xl mb-2">{icon}</div><p className="text-2xl font-bold text-slate-900">{v}</p><p className="text-sm text-slate-500 mt-1">{l}</p>
        </motion.div>
      ))}
    </div>
    <div className="grid lg:grid-cols-2 gap-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4"><h3 className="font-semibold text-slate-800">Recent Orders</h3><button onClick={()=>navigate("/orders")}className="text-xs text-orange-500 hover:underline">View all</button></div>
        {orders.length===0?<p className="text-slate-400 text-sm text-center py-8">No orders today</p>:
        <div className="space-y-3">{orders.slice(0,5).map(o=><div key={o._id}className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
          <div><p className="text-sm font-medium text-slate-800">{o.orderNumber}</p><p className="text-xs text-slate-400">Table {o.tableNumber||"Takeaway"} · {o.items.length} items</p></div>
          <div className="flex items-center gap-2"><span className="font-semibold text-sm text-slate-900">₹{o.total}</span><span className={`text-xs px-2 py-0.5 rounded-full ${statusColors[o.status]}`}>{o.status}</span></div>
        </div>)}</div>}
      </div>
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <h3 className="font-semibold text-slate-800 mb-4">Order Status Breakdown</h3>
        {report&&<div className="space-y-3">{Object.entries(report.byStatus||{}).map(([status,count])=><div key={status}className="flex items-center gap-3">
          <span className={`text-xs px-2 py-1 rounded-full w-24 text-center ${statusColors[status]}`}>{status}</span>
          <div className="flex-1 bg-slate-100 rounded-full h-2"><div className="bg-orange-400 h-2 rounded-full transition-all"style={{width:`${Math.min((count/(report.totalOrders||1))*100,100)}%`}}/></div>
          <span className="text-sm font-medium text-slate-700 w-6 text-right">{count}</span>
        </div>)}</div>}
      </div>
    </div>
  </div>;
}
