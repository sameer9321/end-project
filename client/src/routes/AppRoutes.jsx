import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import DashboardLayout from "@/components/layout/DashboardLayout";

import LandingPage from "@/pages/LandingPage";
import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";
import RegisterCompany from "@/pages/auth/RegisterCompany";
import ForgotPassword from "@/pages/auth/ForgotPassword";

// Admin Pages
import AdminDashboard from "@/pages/admin/AdminDashboard";
import ManageExpos from "@/pages/admin/ManageExpos";
import ManageExhibitors from "@/pages/admin/ManageExhibitors";
import ManageSchedule from "@/pages/admin/ManageSchedule";

// Exhibitor Pages
import ExhibitorDashboard from "@/pages/exhibitor/ExhibitorDashboard";
import CompanyProfile from "@/pages/exhibitor/CompanyProfile";
import BoothSelection from "@/pages/exhibitor/BoothSelection";
import Messages from "@/pages/exhibitor/Messages";

// Attendee Pages
import AttendeeDashboard from "@/pages/attendee/AttendeeDashboard";
import ExhibitorDirectory from "@/pages/attendee/ExhibitorDirectory";
import MySchedule from "@/pages/attendee/MySchedule";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/register/company" element={<RegisterCompany />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Admin / Organizer Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="expos" element={<ManageExpos />} />
          <Route path="exhibitors" element={<ManageExhibitors />} />
          <Route path="schedule" element={<ManageSchedule />} />
        </Route>

        {/* Exhibitor Routes */}
        <Route
          path="/exhibitor"
          element={
            <ProtectedRoute allowedRoles={["exhibitor"]}>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<ExhibitorDashboard />} />
          <Route path="profile" element={<CompanyProfile />} />
          <Route path="booths" element={<BoothSelection />} />
          <Route path="messages" element={<Messages />} />
        </Route>

        {/* Attendee Routes */}
        <Route
          path="/attendee"
          element={
            <ProtectedRoute allowedRoles={["attendee"]}>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AttendeeDashboard />} />
          <Route path="exhibitors" element={<ExhibitorDirectory />} />
          <Route path="schedule" element={<MySchedule />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
