
import { Routes, Route, useNavigate } from "react-router-dom";

import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import StickyCallButton from "./components/layout/StickyCallButton";

import Button from "./components/common/Button";

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";

import { navigation } from "./config/navigation";

// Reusable Page Component
function Page({ title, description }) {
  const navigate = useNavigate();

  return (
    <main className="flex-1 bg-slate-50 flex flex-col items-center justify-center px-4 py-20 text-center">

      <h1 className="text-4xl md:text-5xl font-bold text-slate-900">
        {title}
      </h1>

      <p className="mt-4 text-base md:text-lg text-slate-600">
        {description}
      </p>

      <div className="mt-8">
        <Button
          label="Back to Home"
          variant="secondary"
          onClick={() => navigate("/")}
        />
      </div>

    </main>
  );
}

function App() {
  return (
    <div className="min-h-screen flex flex-col">

      {/* Common Header */}
      <Header navigation={navigation} />

      {/* Page Routes */}
      <Routes>

        <Route
          path="/"
          element={<HomePage />}
        />

        <Route
          path="/products"
          element={
            <Page
              title="Products"
              description="Explore our residential, commercial and industrial HVAC spare parts."
            />
          }
        />

        <Route
          path="/about"
          element={
            <Page
              title="About Us"
              description="Advanced Air Parts Pty Ltd"
            />
          }
        />

        <Route
          path="/contact"
          element={
            <Page
              title="Contact Us"
              description="Guildford, NSW 2161, Australia"
            />
          }
        />

        <Route
          path="/login"
          element={<LoginPage />}
        />

        <Route
          path="*"
          element={
            <Page
              title="404 - Page Not Found"
              description="The requested page does not exist."
            />
          }
        />

      </Routes>

      {/* Common Footer */}
      <Footer navigation={navigation} />

      {/* Global Sticky Call Button */}
      <StickyCallButton />

    </div>
  );
}

export default App;
