import { Routes, Route, Navigate } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import CustomerRegister from "./pages/CustomerRegister";
import CustomerDashboard from "./pages/CustomerDashboard";
import CustomerProtectedRoute from "./components/CustomerProtectedRoute";
import AdminProtectedRoute from "./components/AdminProtectedRoute";

import AdminDashboard from "./pages/AdminDashboard";
import ServiceCategories from "./pages/ServiceCategories";

import CustomerBooking from "./pages/CustomerBooking";
import VehicleSelect from "./pages/VehicleSelect";
import MyBookings from "./pages/MyBookings";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Routes>
        {/* Default */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* One login page */}
        <Route path="/login" element={<LoginPage />} />

        {/* Customer register */}
        <Route path="/customer/register" element={<CustomerRegister />} />

        {/* Customer protected pages */}
        <Route
          path="/customer/dashboard"
          element={
            <CustomerProtectedRoute>
              <CustomerDashboard />
            </CustomerProtectedRoute>
          }
        />

        <Route
          path="/customer/vehicles"
          element={
            <CustomerProtectedRoute>
              <VehicleSelect />
            </CustomerProtectedRoute>
          }
        />

        <Route
          path="/customer/booking"
          element={
            <CustomerProtectedRoute>
              <CustomerBooking />
            </CustomerProtectedRoute>
          }
        />

        <Route
          path="/customer/my-bookings"
          element={
            <CustomerProtectedRoute>
              <MyBookings />
            </CustomerProtectedRoute>
          }
        />

        {/* Admin protected pages */}
        <Route
          path="/admin"
          element={
            <AdminProtectedRoute>
              <AdminDashboard />
            </AdminProtectedRoute>
          }
        />

        <Route
          path="/admin/services"
          element={
            <AdminProtectedRoute>
              <ServiceCategories />
            </AdminProtectedRoute>
          }
        />

        {/* 404 */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </div>
  );
}
