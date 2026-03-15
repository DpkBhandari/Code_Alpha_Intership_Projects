import{BrowserRouter,Routes,Route,Navigate}from"react-router-dom";
import{Toaster}from"react-hot-toast";
import{AuthProvider,useAuth}from"./context/AuthContext";
import Navbar from"./components/Navbar";
import Home from"./pages/Home";
import Login from"./pages/Login";
import Register from"./pages/Register";
import Dashboard from"./pages/Dashboard";
import EventDetail from"./pages/EventDetail";
import MyRegistrations from"./pages/MyRegistrations";
import CreateEvent from"./pages/CreateEvent";
import Loader from"./components/Loader";
const Private=({children})=>{const{user,loading}=useAuth();if(loading)return<Loader full/>;return user?children:<Navigate to="/login"replace/>;};
const Guest=({children})=>{const{user,loading}=useAuth();if(loading)return<Loader full/>;return!user?children:<Navigate to="/dashboard"replace/>;};
function AppRoutes(){return<div className="min-h-screen bg-slate-50"><Navbar/><Routes>
  <Route path="/"element={<Home/>}/>
  <Route path="/events/:id"element={<EventDetail/>}/>
  <Route path="/login"element={<Guest><Login/></Guest>}/>
  <Route path="/register"element={<Guest><Register/></Guest>}/>
  <Route path="/dashboard"element={<Private><Dashboard/></Private>}/>
  <Route path="/my-registrations"element={<Private><MyRegistrations/></Private>}/>
  <Route path="/create-event"element={<Private><CreateEvent/></Private>}/>
  <Route path="*"element={<Navigate to="/"replace/>}/>
</Routes></div>;}
export default function App(){return<BrowserRouter><AuthProvider><Toaster position="top-right"toastOptions={{duration:3000,style:{fontFamily:"Inter,sans-serif"}}}/>  <AppRoutes/></AuthProvider></BrowserRouter>;}
