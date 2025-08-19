import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Nav.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import AllCoursesPage from "./pages/AllCoursesPage.jsx";
import CourseDetail from "./pages/CourseDetail.jsx";
import Profile from "./pages/Profile.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import PrivateRoute from "./routes/PrivateRoute.jsx";
import { AuthProvider } from "./context/AuthContext.jsx"; // import AuthProvider

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow px-4 max-w-screen-xl mx-auto w-full">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/courses" element={<AllCoursesPage />} />
              <Route path="/courses/:id" element={<CourseDetail />} />
              <Route path="/profile" element={<Profile />} />
              <Route
  path="/admin"
  element={
    <PrivateRoute roles={["admin"]}>
      <AdminDashboard />
    </PrivateRoute>
  }
/>
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}
