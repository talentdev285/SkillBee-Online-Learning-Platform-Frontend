// App_Content.tsx

import { useSelector } from "react-redux";
import { type RootState } from "./redux_stores/store";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// imported components
import Home from "./pages/Home";
import AuthHeader from "./common_components/AuthHeader";
import Header from "./common_components/Header";
import Register from "./pages/Register";
import EmailVerification from "./components/login/EmailVerification";
import Login from "./pages/Login";
import ForgetPassword from "./pages/ForgetPassword";
import ConfirmPassword from "./pages/ConfirmPassword";
import CourseDetailPage from "./components/home_components/CourseDetailPage";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Logout from "./components/login/Logout";
import ProtectedRoute from "./protected_route/ProtectedRoute";
import Dashboard from "./pages/dashboard/Dashboard";
import Footer from "./common_components/Footer";
import NotFound from "./common_components/NotFound";
import Placeholder from "./common_components/Placeholder";
import PaymentPage from "./pages/PaymentPage";

function App_Content() {
  // Add the : RootState type annotation to the state parameter
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated
  );

  return (
    <BrowserRouter>
      {isAuthenticated ? <AuthHeader /> : <Header />}

      <Routes>
        {/* Route for the payment page, dynamically loading course by slug */}
        <Route path="/payment/:slug" element={<PaymentPage />} />

        {/* --- Standard Public Routes --- */}
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-email" element={<EmailVerification />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forget-password" element={<ForgetPassword />} />
        <Route path="/reset-password/:token" element={<ConfirmPassword />} />
        <Route path="/courses/:slug" element={<CourseDetailPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/logout" element={<Logout />} />

        {/* --- Protected Routes --- */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* --- CHANGE 2: Added missing protected routes from AuthHeader.tsx --- */}
        {/* You should create real components for these pages */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Placeholder pageName="Profile" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-courses"
          element={
            <ProtectedRoute>
              <Placeholder pageName="My Courses" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/verify"
          element={
            <ProtectedRoute>
              <Placeholder pageName="Verification" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/class-join"
          element={
            <ProtectedRoute>
              <Placeholder pageName="Class Joining" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/design-management"
          element={
            <ProtectedRoute>
              <Placeholder pageName="Design Management" />
            </ProtectedRoute>
          }
        />

        {/* Catch-all route for 404 Not Found pages must be last */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      {/* --- CHANGE 5: Footer moved outside of <Routes> --- */}
      <Footer />
    </BrowserRouter>
  );
}

export default App_Content;
