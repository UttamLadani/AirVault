
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Phone,
  Info,
  ShieldCheck,
} from "lucide-react";

import Button from "../components/common/Button";
import Modal from "../components/common/Modal";

const HomePage = () => {
  const navigate = useNavigate();

  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <main className="flex-1 bg-slate-50 flex flex-col items-center justify-center px-4 py-20 text-center">

      {/* Heading */}
      <h1 className="text-4xl md:text-5xl font-bold text-slate-900">
        Welcome to AirVault
      </h1>

      <p className="mt-4 text-base md:text-lg text-slate-600">
        Your Trusted HVAC Spare Parts Supplier
      </p>

      {/* Main Buttons */}
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">

        <Button
          variant="primary"
          size="lg"
          onClick={() => navigate("/products")}
        >
          Browse Products
          <ArrowRight size={18} />
        </Button>

        <Button
          variant="outline"
          size="lg"
          onClick={() => navigate("/contact")}
        >
          <Phone size={18} />
          Contact Us
        </Button>

      </div>

      {/* Open Modal Button */}
      <div className="mt-5">

        <Button
          variant="secondary"
          onClick={() => setIsModalOpen(true)}
        >
          <Info size={18} />
          Trade Account Information
        </Button>

      </div>

      {/* Trade Account Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Trade Account Information"
        size="md"
        footer={
          <>
            <Button
              label="Close"
              variant="secondary"
              onClick={() => setIsModalOpen(false)}
            />

            <Button
              label="Continue to Login"
              variant="primary"
              onClick={() => {
                setIsModalOpen(false);
                navigate("/login");
              }}
            />
          </>
        }
      >

        <div className="text-left">

          <div className="flex justify-center bg-blue-50 rounded-xl p-5 mb-5">
            <ShieldCheck
              size={48}
              className="text-blue-700"
            />
          </div>

          <p className="text-slate-700 leading-relaxed">
            AirVault supplies HVAC spare parts to licensed
            Australian tradespeople.
          </p>

          <p className="mt-4 text-slate-600 leading-relaxed">
            Sign in to your trade account to access trade
            pricing and self-service ordering.
          </p>

        </div>

      </Modal>

    </main>
  );
};

export default HomePage;
