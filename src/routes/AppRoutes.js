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
import ProfessionalEarningsPage from '../pages/professional/ProfessionalEarningsPage';
import ProfessionalAccountProfilePage from '../pages/professional/ProfessionalProfilePage';
import AdminDashboardPage from '../pages/admin/AdminDashboardPage';
import AdminRequestsPage from '../pages/admin/AdminRequestsPage';
import AdminManagementPage from '../pages/admin/AdminManagementPage';

export default function AppRoutes({ theme, onThemeToggle }) {
  return (
    <Routes>
      <Route element={<SiteLayout theme={theme} onThemeToggle={onThemeToggle} />}>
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

      <Route path="/customer/*" element={<RoleLayout role="customer" theme={theme} onThemeToggle={onThemeToggle}><CustomerRoutes /></RoleLayout>} />
      <Route path="/professional/*" element={<RoleLayout role="professional" theme={theme} onThemeToggle={onThemeToggle}><ProfessionalRoutes /></RoleLayout>} />
      <Route path="/admin/*" element={<RoleLayout role="admin" theme={theme} onThemeToggle={onThemeToggle}><AdminRoutes /></RoleLayout>} />
      <Route path="*" element={<SiteLayout theme={theme} onThemeToggle={onThemeToggle}><NotFoundPage /></SiteLayout>} />
    </Routes>
  );
}

function CustomerRoutes() {
  return (
    <Routes>
      <Route path="/customer/home" element={<CustomerHomePage />} />
      <Route path="/customer/bookings" element={<CustomerBookingsPage />} />
      <Route path="/customer/calendar" element={<CustomerCalendarPage />} />
      <Route path="/customer/my-home" element={<CustomerMyHomePage />} />
      <Route path="/customer/professionals" element={<CustomerProfessionalsPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

function ProfessionalRoutes() {
  return (
    <Routes>
      <Route path="/professional/dashboard" element={<ProfessionalDashboardPage />} />
      <Route path="/professional/availability" element={<ProfessionalAvailabilityPage />} />
      <Route path="/professional/bookings" element={<ProfessionalBookingsPage />} />
      <Route path="/professional/earnings" element={<ProfessionalEarningsPage />} />
      <Route path="/professional/profile" element={<ProfessionalAccountProfilePage />} />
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
