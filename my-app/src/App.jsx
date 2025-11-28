import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Layouts
import UserLayout from "./layouts/UserLayout";
import AdminLayout from "./layouts/AdminLayout";

// User Pages
import Home from "./pages/Home";
import Items from "./pages/Items";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Cart from "./pages/Cart";
import ItemDetails from "./pages/ItemDetails";
import Account from "./pages/Account";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import UpdateItems from "./pages/admin/UpdateItems";
import NewItem from "./pages/admin/NewItem";
import EditItem from "./pages/admin/EditItem";
import AdminOrders from "./pages/admin/AdminOrders";
import CustomerBalance from "./pages/admin/CustomerBalance";
// import UserDetails from "./pages/UserDetails";
import AdminUserDetails from "./pages/admin/AdminUserDetails";

export default function App() {
  return (
    
      <Routes>
        {/* User Routes */}
        <Route element={<UserLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/items" element={<Items />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cart" element={<Cart/>}/>
          <Route path="/item/:id" element={<ItemDetails />} />
          <Route path="/account" element={<Account />} />
        </Route>

        {/* Admin Routes */}
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/update-items" element={<UpdateItems />} />
          <Route path="/admin/items/new" element={<NewItem />} />
          <Route path="/admin/items/:id" element={<EditItem />} />
          <Route path="/admin/orders" element={<AdminOrders />} />
           <Route path="/admin/customer-balance" element={<CustomerBalance />} />
           {/* <Route path="/admin/users/:id" element={<UserDetails />} /> */}
           <Route path="/admin/users/:id" element={<AdminUserDetails />} />

        </Route>
      </Routes>
    
  );
}
