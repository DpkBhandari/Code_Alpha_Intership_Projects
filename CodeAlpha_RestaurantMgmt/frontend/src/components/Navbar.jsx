import{Link,useLocation,useNavigate}from"react-router-dom";
import{motion}from"framer-motion";
import{useAuth}from"../context/AuthContext";
const links=[["🏠","Dashboard","/dashboard"],["🍽️","Menu","/menu"],["📋","Orders","/orders"],["🪑","Tables","/tables"],["📦","Inventory","/inventory"]];
export default function Navbar(){
  const{user,logout}=useAuth();const{pathname}=useLocation();const navigate=useNavigate();
  return<motion.nav initial={{y:-20,opacity:0}}animate={{y:0,opacity:1}}className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200 shadow-sm">
    <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
      <div className="flex items-center gap-1">
        <Link to="/dashboard"className="font-bold text-xl text-slate-900 mr-4">Restro<span className="text-orange-500">OS</span></Link>
        {user&&links.map(([icon,label,path])=><Link key={path}to={path}className={`px-3 py-2 rounded-lg text-sm flex items-center gap-1.5 transition-colors ${pathname===path?"bg-orange-50 text-orange-600 font-medium":"text-slate-600 hover:text-orange-600"}`}><span style={{fontSize:14}}>{icon}</span>{label}</Link>)}
      </div>
      {user&&<button onClick={()=>{logout();navigate("/login");}}className="px-3 py-2 text-sm text-red-500 hover:bg-red-50 rounded-lg">Logout</button>}
    </div>
  </motion.nav>;
}
