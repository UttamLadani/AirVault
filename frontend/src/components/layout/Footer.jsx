
import { Link } from "react-router-dom";
import { Wind, MapPin, Phone, Mail } from "lucide-react";
import { company } from "../../config/company";

const Footer = ({ navigation = [] }) => {
  return (
    <footer className="bg-slate-900 text-white">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

          {/* Brand Section */}
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 mb-5"
            >
              <div className="bg-blue-700 text-white p-2 rounded-lg">
                <Wind size={26} />
              </div>

              <span className="text-2xl font-bold">
                Air<span className="text-blue-400">Vault</span>
              </span>
            </Link>

            <p className="text-slate-300 text-sm leading-relaxed max-w-sm">
              {company.description}
            </p>

            <p className="text-slate-400 text-sm mt-4">
              Serving licensed Australian tradespeople.
            </p>
          </div>

          {/* Quick Links Section */}
          <div>
            <h2 className="text-lg font-semibold mb-5">
              Quick Links
            </h2>

            <nav aria-label="Footer navigation">
              <ul className="space-y-3">

                {navigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      className="text-slate-300 hover:text-blue-400 text-sm transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}

                <li>
                  <Link
                    to="/login"
                    className="text-slate-300 hover:text-blue-400 text-sm transition-colors"
                  >
                    Trade Login
                  </Link>
                </li>

              </ul>
            </nav>
          </div>

          {/* Company Details Section */}
          <div>
            <h2 className="text-lg font-semibold mb-5">
              Company Details
            </h2>

            <div className="space-y-4 text-sm text-slate-300">

              <p className="font-medium text-white">
                {company.legalName}
              </p>

              <div className="flex items-start gap-3">
                <MapPin
                  size={19}
                  className="text-blue-400 shrink-0"
                />
                <span>{company.address}</span>
              </div>

              {company.phone && (
                <a
                  href={`tel:${company.phone}`}
                  className="flex items-center gap-3 hover:text-blue-400"
                >
                  <Phone size={18} className="text-blue-400" />
                  {company.phone}
                </a>
              )}

              {company.email && (
                <a
                  href={`mailto:${company.email}`}
                  className="flex items-center gap-3 hover:text-blue-400"
                >
                  <Mail size={18} className="text-blue-400" />
                  {company.email}
                </a>
              )}

              <p>
                <span className="font-semibold">ABN: </span>
                {company.abn || "Pending confirmation"}
              </p>

            </div>
          </div>

        </div>
      </div>

      {/* Copyright Section */}
      <div className="border-t border-slate-700">
        <div className="max-w-7xl mx-auto px-4 py-5 text-center">
          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} {company.brandName}.
            All rights reserved.
          </p>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
