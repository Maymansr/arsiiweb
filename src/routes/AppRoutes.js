import { Route, Routes } from 'react-router-dom';
import AboutPage from '../pages/AboutPage';
import ContactPage from '../pages/ContactPage';
import HomePage from '../pages/HomePage';
import LoginPage from '../pages/LoginPage';
import NotFoundPage from '../pages/NotFoundPage';
import ProfessionalProfilePage from '../pages/ProfessionalProfilePage';
import ProfessionalsPage from '../pages/ProfessionalsPage';
import RegisterPage from '../pages/RegisterPage';
import ServiceDetailPage from '../pages/ServiceDetailPage';
import ServicesPage from '../pages/ServicesPage';
import SiteLayout from '../layouts/SiteLayout';
import RoleLayout from '../layouts/RoleLayout';
import CustomerHomePage from '../pages/customer/CustomerHomePage';
import CustomerBookingsPage from '../pages/customer/CustomerBookingsPage';
import CustomerCalendarPage from '../pages/customer/CustomerCalendarPage';
import CustomerMyHomePage from '../pages/customer/CustomerMyHomePage';
import CustomerProfessionalsPage from '../pages/customer/CustomerProfessionalsPage';
import ProfessionalDashboardPage from '../pages/professional/ProfessionalDashboardPage';
import ProfessionalAvailabilityPage from '../pages/professional/ProfessionalAvailabilityPage';
import ProfessionalBookingsPage from '../pages/professional/ProfessionalBookingsPage';
import ProfessionalCalendarPage from '../pages/professional/ProfessionalCalendarPage';
import ProfessionalEarningsPage from '../pages/professional/ProfessionalEarningsPage';
import ProfessionalAccountProfilePage from '../pages/professional/ProfessionalProfilePage';
import AdminDashboardPage from '../pages/admin/AdminDashboardPage';
import AdminRequestsPage from '../pages/admin/AdminRequestsPage';
import AdminManagementPage from '../pages/admin/AdminManagementPage';
import ProtectedRoute from '../components/ProtectedRoute';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:id" element={<ServiceDetailPage />} />
        <Route path="/professionals" element={<ProfessionalsPage />} />
        <Route path="/professionals/:id" element={<ProfessionalProfilePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      <Route path="/customer/*" element={<ProtectedRoute roles={['customer']}><RoleLayout role="customer"><CustomerRoutes /></RoleLayout></ProtectedRoute>} />
      <Route path="/professional/*" element={<ProtectedRoute roles={['professional']}><RoleLayout role="professional"><ProfessionalRoutes /></RoleLayout></ProtectedRoute>} />
      <Route path="/admin/*" element={<ProtectedRoute roles={['admin']}><RoleLayout role="admin"><AdminRoutes /></RoleLayout></ProtectedRoute>} />
      <Route path="*" element={<SiteLayout><NotFoundPage /></SiteLayout>} />
    </Routes>
  );
}

function CustomerRoutes() {
  return (
    <Routes>
      <Route path="home" element={<CustomerHomePage />} />
      <Route path="bookings" element={<CustomerBookingsPage />} />
      <Route path="calendar" element={<CustomerCalendarPage />} />
      <Route path="my-home" element={<CustomerMyHomePage />} />
      <Route path="professionals" element={<CustomerProfessionalsPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

function ProfessionalRoutes() {
  return (
    <Routes>
      <Route path="dashboard" element={<ProfessionalDashboardPage />} />
      <Route path="availability" element={<ProfessionalAvailabilityPage />} />
      <Route path="bookings" element={<ProfessionalBookingsPage />} />
      <Route path="calendar" element={<ProfessionalCalendarPage />} />
      <Route path="earnings" element={<ProfessionalEarningsPage />} />
      <Route path="profile" element={<ProfessionalAccountProfilePage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

function AdminRoutes() {
  return (
    <Routes>
      <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
      <Route path="/admin/requests" element={<AdminRequestsPage />} />
      <Route path="/admin/customers" element={<AdminManagementPage section="customers" />} />
      <Route path="/admin/professionals" element={<AdminManagementPage section="professionals" />} />
      <Route path="/admin/bookings" element={<AdminManagementPage section="bookings" />} />
      <Route path="/admin/payments" element={<AdminManagementPage section="payments" />} />
      <Route path="/admin/support" element={<AdminManagementPage section="support" />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
