import{Link,useNavigate}from"react-router-dom";
import{motion}from"framer-motion";
import{useAuth}from"../context/AuthContext";
export default function Navbar(){
  const{user,logout}=useAuth();const navigate=useNavigate();
  return<motion.nav initial={{y:-20,opacity:0}}animate={{y:0,opacity:1}}className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200 shadow-sm">
    <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
      <Link to="/"className="font-bold text-xl text-slate-900">Hire<span className="text-teal-600">Hub</span></Link>
      <div className="flex items-center gap-2">
        {user?<>
          <Link to="/"className="px-3 py-2 rounded-lg text-sm text-slate-600 hover:text-teal-600">Browse Jobs</Link>
          <Link to="/dashboard"className="px-3 py-2 rounded-lg text-sm text-slate-600 hover:text-teal-600">Dashboard</Link>
          <Link to="/my-applications"className="px-3 py-2 rounded-lg text-sm text-slate-600 hover:text-teal-600">Applications</Link>
          <Link to="/post-job"className="px-4 py-2 rounded-lg text-sm bg-teal-600 text-white hover:bg-teal-700 font-medium">Post Job</Link>
          <button onClick={()=>{logout();navigate("/");}}className="px-3 py-2 rounded-lg text-sm text-red-500 hover:bg-red-50 ml-1">Logout</button>
        </>:<>
          <Link to="/login"className="px-3 py-2 rounded-lg text-sm text-slate-600 hover:text-teal-600">Login</Link>
          <Link to="/register"className="px-4 py-2 rounded-lg text-sm bg-teal-600 text-white hover:bg-teal-700 font-medium">Sign Up</Link>
        </>}
      </div>
    </div>
  </motion.nav>;
}
