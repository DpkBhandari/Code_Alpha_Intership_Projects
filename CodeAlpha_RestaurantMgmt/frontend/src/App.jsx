import{BrowserRouter,Routes,Route,Navigate}from"react-router-dom";
import{Toaster}from"react-hot-toast";
import{AuthProvider,useAuth}from"./context/AuthContext";
import Navbar from"./components/Navbar";
import Login from"./pages/Login";
import Register from"./pages/Register";
import Dashboard from"./pages/Dashboard";
import Menu from"./pages/Menu";
import Orders from"./pages/Orders";
import Tables from"./pages/Tables";
import Inventory from"./pages/Inventory";
import Loader from"./components/Loader";
const Private=({children})=>{const{user,loading}=useAuth();if(loading)return<Loader full/>;return user?children:<Navigate to="/login"replace/>;};
const Guest=({children})=>{const{user,loading}=useAuth();if(loading)return<Loader full/>;return!user?children:<Navigate to="/dashboard"replace/>;};
function AppRoutes(){return<div className="min-h-screen bg-slate-50"><Navbar/><Routes>
  <Route path="/"element={<Navigate to="/dashboard"replace/>}/>
  <Route path="/login"element={<Guest><Login/></Guest>}/>
  <Route path="/register"element={<Guest><Register/></Guest>}/>
  <Route path="/dashboard"element={<Private><Dashboard/></Private>}/>
  <Route path="/menu"element={<Private><Menu/></Private>}/>
  <Route path="/orders"element={<Private><Orders/></Private>}/>
  <Route path="/tables"element={<Private><Tables/></Private>}/>
  <Route path="/inventory"element={<Private><Inventory/></Private>}/>
  <Route path="*"element={<Navigate to="/dashboard"replace/>}/>
</Routes></div>;}
export default function App(){return<BrowserRouter><AuthProvider><Toaster position="top-right"toastOptions={{duration:3000,style:{fontFamily:"Inter,sans-serif"}}}/>  <AppRoutes/></AuthProvider></BrowserRouter>;}
