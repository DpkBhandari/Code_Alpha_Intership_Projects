import{BrowserRouter,Routes,Route,Navigate}from"react-router-dom";
import{Toaster}from"react-hot-toast";
import{AuthProvider,useAuth}from"./context/AuthContext";
import Navbar from"./components/Navbar";
import Home from"./pages/Home";
import Login from"./pages/Login";
import Register from"./pages/Register";
import JobDetail from"./pages/JobDetail";
import Dashboard from"./pages/Dashboard";
import MyApplications from"./pages/MyApplications";
import PostJob from"./pages/PostJob";
import Loader from"./components/Loader";
const Private=({children})=>{const{user,loading}=useAuth();if(loading)return<Loader full/>;return user?children:<Navigate to="/login"replace/>;};
const Guest=({children})=>{const{user,loading}=useAuth();if(loading)return<Loader full/>;return!user?children:<Navigate to="/dashboard"replace/>;};
function AppRoutes(){return<div className="min-h-screen bg-slate-50"><Navbar/><Routes>
  <Route path="/"element={<Home/>}/>
  <Route path="/jobs/:id"element={<JobDetail/>}/>
  <Route path="/login"element={<Guest><Login/></Guest>}/>
  <Route path="/register"element={<Guest><Register/></Guest>}/>
  <Route path="/dashboard"element={<Private><Dashboard/></Private>}/>
  <Route path="/my-applications"element={<Private><MyApplications/></Private>}/>
  <Route path="/post-job"element={<Private><PostJob/></Private>}/>
  <Route path="*"element={<Navigate to="/"replace/>}/>
</Routes></div>;}
export default function App(){return<BrowserRouter><AuthProvider><Toaster position="top-right"toastOptions={{duration:3000,style:{fontFamily:"Inter,sans-serif"}}}/>  <AppRoutes/></AuthProvider></BrowserRouter>;}
