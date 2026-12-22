
import { PhoneCall } from "lucide-react";
import { Link } from "react-router-dom";
import { company } from "../../config/company";

const StickyCallButton = () => {
  const phone = company.phone?.trim();

  const buttonStyles = `
    fixed bottom-5 right-5 sm:bottom-6 sm:right-6
    z-40
    inline-flex items-center justify-center gap-2
    bg-green-600 hover:bg-green-700
    text-white
    rounded-full
    px-4 py-4 sm:px-5
    shadow-lg hover:shadow-xl
    transition-all duration-200
    focus-visible:outline-none
    focus-visible:ring-2
    focus-visible:ring-green-500
    focus-visible:ring-offset-2
  `;

  // Reusable button content
  const content = (
    <>
      <PhoneCall size={22} aria-hidden="true" />

      <span className="hidden sm:inline font-semibold text-sm">
        {phone ? "Call Us" : "Contact Us"}
      </span>
    </>
  );

  // If company phone number is available
  if (phone) {
    return (
      <a
        href={`tel:${phone.replace(/[^\d+]/g, "")}`}
        className={buttonStyles}
        aria-label="Call AirVault"
        title="Call AirVault"
      >
        {content}
      </a>
    );
  }

  // Fallback when phone number is unavailable
  return (
    <Link
      to="/contact"
      className={buttonStyles}
      aria-label="Contact AirVault"
      title="Contact AirVault"
    >
      {content}
    </Link>
  );
};

export default StickyCallButton;
