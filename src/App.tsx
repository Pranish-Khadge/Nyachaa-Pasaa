import { BrowserRouter, Route, Routes } from "react-router-dom";

import Community from "./component/pages/Community";
import Profile from "./component/pages/Profile";
import Home from "./component/pages/Home";
import Fishing from "./component/pages/Fishing";
import Detail from "./component/pages/Detail";
import Cart from "./component/pages/Cart";
import Favoutire from "./component/pages/Favourite";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AddItem from "./component/pages/admin/AddItem";
import AdminDashboard from "./component/pages/admin/AdminDashboard";
import User from "./component/pages/admin/User";
import Vendor from "./component/pages/admin/Vendor";
import Fish from "./component/pages/admin/Fish";
import AdminDetail from "./component/pages/admin/AdminDetail";
import Login from "./component/pages/Login";
import Register from "./component/pages/Register";
import UserForm from "./component/pages/admin/UserForm";
import AdminRoute from "./AdminRoute";
import Orders from "./component/pages/admin/Order";
import Setting from "./component/pages/admin/Setting/Setting";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/fishing" element={<Fishing />} />
          <Route path="/community" element={<Community />} />
          <Route path="/profile" element={<Profile />} />

          <Route path="/fishing/detail/:id" element={<Detail />} />
          <Route path="/fishing/detail/cart" element={<Cart />} />

          <Route path="/fishing/favourite/" element={<Favoutire />} />

          <Route path="/additem" element={<AddItem />} />

          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/fish" element={<Fish />} />
          <Route path="/admin/user" element={<User />} />
          <Route path="/admin/user/edit/:id" element={<UserForm />} />
          <Route path="/admin/vendor" element={<Vendor />} />
          <Route path="/admin/fish/detail" element={<AdminDetail />} />
          <Route path="/admin/order" element={<Orders />} />
          <Route path="/admin/setting" element={<Setting />} />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </BrowserRouter>
      <ToastContainer />
    </>
  );
}

export default App;
