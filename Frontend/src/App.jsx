import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Invoice from "./pages/Invoice";
import TableBooking from "./pages/TableBooking";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import ManageFoods from "./pages/ManageFoods";
import ReservationManagement from "./pages/ReservationManagement";
import OrderManagement from "./pages/OrderManagement";
import Footer from "./components/Footer";
import Contact from "./pages/Contact";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/success" element={<OrderSuccess />} />
        <Route path="/invoice" element={<Invoice />} />
        <Route path="/book-table" element={<TableBooking />} />

        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard"
        element={
                <ProtectedRoute>
                    <AdminDashboard />
                </ProtectedRoute>
            }
        />
        <Route
        path="/admin/foods"
        element={
            <ProtectedRoute>
                <ManageFoods />
            </ProtectedRoute>
        } />

        <Route path="/admin/reservations" element={
            <ProtectedRoute>
          <ReservationManagement />
          </ProtectedRoute>
        }/>

        <Route path="/admin/orders" element={
          <ProtectedRoute>
          <OrderManagement />
          </ProtectedRoute>
        } />
        
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;