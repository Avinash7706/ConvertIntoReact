import React, { useState } from "react";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";

export default function CookiePolicy() {
  const [showModal, setShowModal] = useState(true);
  const [showPreferences, setShowPreferences] = useState(false);
  const [preferences, setPreferences] = useState({
    essential: true,
    analytics: false,
    marketing: false,
  });

  const navigate = useNavigate();

  const handleAccept = () => {
    localStorage.setItem("cookieConsent", "accepted");
    setShowModal(false);
    navigate("/");
  };

  const handleSubmitPreferences = () => {
    localStorage.setItem("cookiePreferences", JSON.stringify(preferences));
    setShowModal(false);
    navigate("/");
  };

  const togglePreference = (type) => {
    if (type === "essential") return; // Essential is always true
    setPreferences((prev) => ({
      ...prev,
      [type]: !prev[type],
    }));
  };

  return (
    <>
      <Header />

      {showModal && (
        <div className="flex items-center justify-center h-[80vh] p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6 relative shadow-lg">
            <button
              aria-label="Close"
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-900 text-2xl font-bold focus:outline-none hover:text-red-500 transition"
            >
              ×
            </button>

            <h2 className="text-gray-900 font-bold text-xl mb-3">Cookies Settings</h2>
            <p className="text-gray-900 text-sm mb-6 leading-relaxed">
              We use cookies to personalize content, measure ads, and improve user experience. You can manage your preferences below or accept all cookies.
            </p>

            {!showPreferences ? (
              <div className="flex gap-4">
                <button
                  onClick={handleAccept}
                  className="bg-gray-900 text-white font-semibold py-3 px-8 rounded w-1/2 hover:bg-gray-800 transition"
                >
                  Accept
                </button>
                <button
                  onClick={() => setShowPreferences(true)}
                  className="bg-gray-100 text-gray-900 font-semibold py-3 px-8 rounded w-1/2 hover:bg-gray-200 transition"
                >
                  Preferences
                </button>
              </div>
            ) : (
              <>
                <div className="mb-4">
                  <label className="flex justify-between items-center text-sm mb-2">
                    <span>Essential Cookies (required)</span>
                    <input
                      type="checkbox"
                      checked
                      disabled
                      className="form-checkbox h-4 w-4 text-blue-600"
                    />
                  </label>
                  <label className="flex justify-between items-center text-sm mb-2">
                    <span>Analytics Cookies</span>
                    <input
                      type="checkbox"
                      checked={preferences.analytics}
                      onChange={() => togglePreference("analytics")}
                      className="form-checkbox h-4 w-4 text-blue-600"
                    />
                  </label>
                  <label className="flex justify-between items-center text-sm">
                    <span>Marketing Cookies</span>
                    <input
                      type="checkbox"
                      checked={preferences.marketing}
                      onChange={() => togglePreference("marketing")}
                      className="form-checkbox h-4 w-4 text-blue-600"
                    />
                  </label>
                </div>
                <button
                  onClick={handleSubmitPreferences}
                  className="bg-gray-900 text-white font-semibold py-3 px-8 rounded w-full hover:bg-gray-800 transition"
                >
                  Submit Preferences
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
