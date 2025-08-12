import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  FaUserMd,
  FaHospital,
  FaShieldAlt,
  FaPills,
  FaUserCheck,
  FaStar,
  FaArrowRight,
} from "react-icons/fa";
import { RxHamburgerMenu } from "react-icons/rx";

//Scrolling behavior from nav to specefied area
function scrollToServices() {
  document.getElementById("services").scrollIntoView({ behavior: "smooth" });
}

function scrollToTarifs() {
  document.getElementById("tarifs").scrollIntoView({ behavior: "smooth" });
}

function scrollToContact() {
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
}

function scrollToHowItWorks() {
  document.getElementById("howItWorks").scrollIntoView({ behavior: "smooth" });
}

function Acceuil() {
  const [navOpen, setNavOpen] = useState(false);
  const [patientCount, setPatientCount] = useState(12000);
  const patientCountRef = useRef(null);
  const [isAnimating, setIsAnimating] = useState(false);

  // Increment patient count every 10 seconds
  useEffect(() => {
    const intervalId = setInterval(() => {
      setPatientCount((prevCount) => prevCount + 1);
      setIsAnimating(true);

      // Reset animation after it completes
      setTimeout(() => {
        setIsAnimating(false);
      }, 2000);
    }, 10000);

    return () => clearInterval(intervalId);
  }, []);

  // Format the patient count with a "+" prefix and thousands separator
  const formatPatientCount = (count) => {
    return "+" + count.toLocaleString("fr-FR");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white sticky top-0 z-50 shadow-xl rounded-b-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <img
                src="/visante.png"
                alt="Vi-santé logo"
                className="h-8 w-auto"
              />
              <span className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 to-green-400 bg-clip-text text-transparent">
                Vi-santé
              </span>
            </div>
            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-4 lg:gap-6">
              <button
                className="px-3 py-2 rounded-lg text-gray-600 font-semibold hover:text-white hover:bg-gradient-to-r hover:from-blue-600 hover:to-green-400 transition-all duration-200 hover:scale-105 shadow-sm text-sm md:text-base"
                onClick={scrollToServices}
              >
                Services
              </button>
              <button
                className="px-3 py-2 rounded-lg text-gray-600 font-semibold hover:text-white hover:bg-gradient-to-r hover:from-blue-600 hover:to-green-400 transition-all duration-200 hover:scale-105 shadow-sm text-sm md:text-base"
                onClick={scrollToTarifs}
              >
                Tarifs
              </button>
              <button
                className="px-3 py-2 rounded-lg text-gray-600 font-semibold hover:text-white hover:bg-gradient-to-r hover:from-blue-600 hover:to-green-400 transition-all duration-200 hover:scale-105 shadow-sm text-sm md:text-base"
                onClick={scrollToHowItWorks}
              >
                Comment ça marche
              </button>
              <button
                className="px-3 py-2 rounded-lg text-gray-600 font-semibold hover:text-white hover:bg-gradient-to-r hover:from-blue-600 hover:to-green-400 transition-all duration-200 hover:scale-105 shadow-sm text-sm md:text-base"
                onClick={scrollToContact}
              >
                Contact
              </button>
            </nav>
            {/* Desktop Buttons */}
            <div className="hidden md:flex items-center gap-2 md:gap-3">
              <Link
                to="/"
                className="px-4 py-2 rounded-xl border border-blue-600 bg-white text-blue-600 font-semibold transition-all duration-200 shadow-sm hover:bg-blue-600 hover:text-white hover:scale-105 text-sm md:text-base"
              >
                Se connecter
              </Link>
              <Link
                to="/"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-green-500 text-white font-semibold hover:from-blue-700 hover:to-green-600 transition-all duration-200 shadow-lg hover:scale-105 text-sm md:text-base"
              >
                S'inscrire
              </Link>
            </div>
            {/* Hamburger for mobile */}
            <button
              className="md:hidden flex items-center justify-center p-2 rounded-lg border border-gray-200 hover:bg-gray-100 transition"
              onClick={() => setNavOpen(!navOpen)}
              aria-label="Ouvrir le menu"
            >
              {navOpen ? (
                <svg
                  className="w-7 h-7 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <RxHamburgerMenu className="w-7 h-7 text-blue-600" />
              )}
            </button>
          </div>
        </div>
        {/* Mobile Nav Dropdown */}
        {navOpen && (
          <div className="md:hidden bg-white shadow-lg border-t border-gray-100 px-4 py-3 animate-in fade-in duration-300">
            <nav className="flex flex-col gap-2">
              <button
                className="px-3 py-2 rounded-lg text-gray-700 font-semibold hover:text-white hover:bg-gradient-to-r hover:from-blue-600 hover:to-green-400 transition-all duration-200 shadow-sm"
                onClick={() => {
                  setNavOpen(false);
                  scrollToServices();
                }}
              >
                Services
              </button>
              <button
                className="px-3 py-2 rounded-lg text-gray-700 font-semibold hover:text-white hover:bg-gradient-to-r hover:from-blue-600 hover:to-green-400 transition-all duration-200 shadow-sm"
                onClick={() => {
                  setNavOpen(false);
                  scrollToTarifs();
                }}
              >
                Tarifs
              </button>
              <button
                className="px-3 py-2 rounded-lg text-gray-700 font-semibold hover:text-white hover:bg-gradient-to-r hover:from-blue-600 hover:to-green-400 transition-all duration-200 shadow-sm"
                onClick={() => {
                  setNavOpen(false);
                  scrollToHowItWorks();
                }}
              >
                Comment ça marche
              </button>
              <button
                className="px-3 py-2 rounded-lg text-gray-700 font-semibold hover:text-white hover:bg-gradient-to-r hover:from-blue-600 hover:to-green-400 transition-all duration-200 shadow-sm"
                onClick={() => {
                  setNavOpen(false);
                  scrollToContact();
                }}
              >
                Contact
              </button>
              <Link
                to="/auth"
                className="mt-2 px-4 py-2 rounded-xl border border-blue-600 bg-white text-blue-600 font-semibold transition-all duration-200 shadow-sm hover:bg-blue-600 hover:text-white"
                onClick={() => setNavOpen(false)}
              >
                Se connecter
              </Link>
              <Link
                to="/auth?sinscrire"
                className="mt-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-green-500 text-white font-semibold hover:from-blue-700 hover:to-green-600 transition-all duration-200 shadow-lg"
                onClick={() => setNavOpen(false)}
              >
                S'inscrire
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="py-12 sm:py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center bg-blue-100 text-blue-700 px-3 py-1 rounded-full mb-4 sm:mb-6 font-semibold text-xs sm:text-base">
            <FaStar className="h-4 w-4 mr-2" />
            Plateforme médicale N°1 au Maroc
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-blue-600 to-green-400 bg-clip-text text-transparent">
            Votre santé, notre priorité
          </h1>
          <p className="text-base sm:text-xl text-gray-600 mb-6 sm:mb-8 max-w-3xl mx-auto">
            Abonnez-vous à partir de{" "}
            <span className="font-semibold text-blue-600">49 DH/mois</span> et
            bénéficiez de réductions exceptionnelles sur tous nos services
            médicaux, pharmacies et parapharmacies partenaires.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
            <Link to="/auth?sinscrire">
              <button className="px-6 sm:px-8 py-3 rounded bg-blue-600 text-white font-bold text-base sm:text-lg flex items-center justify-center hover:bg-blue-700 transition w-full sm:w-auto">
                Commencer maintenant
                <FaArrowRight className="ml-2 h-5 w-5" />
              </button>
            </Link>
            <button
              className="px-6 sm:px-8 py-3 rounded border border-blue-600 text-blue-600 font-bold text-base sm:text-lg hover:bg-blue-50 transition w-full sm:w-auto"
              onClick={scrollToTarifs}
            >
              Découvrir nos tarifs
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 sm:py-20" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-4">
              Nos services partenaires
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
              Accédez à un réseau complet de professionnels de santé avec des
              tarifs préférentiels
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {/* Médecins */}
            <div className="group hover:shadow-lg transition-all duration-300 border-2 rounded-xl hover:border-blue-200 bg-white">
              <div className="text-center p-4 sm:p-6">
                <div className="mx-auto mb-3 sm:mb-4 p-2 sm:p-3 bg-blue-100 rounded-full w-fit">
                  <FaUserCheck className="h-7 w-7 sm:h-8 sm:w-8 text-blue-600" />
                </div>
                <div className="text-lg sm:text-xl font-bold mb-1 sm:mb-2">
                  Médecins
                </div>
                <div className="text-gray-500 mb-2 sm:mb-4 text-sm sm:text-base">
                  Consultations avec des spécialistes qualifiés
                </div>
                <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-500">
                  <li>• Consultation générale</li>
                  <li>• Spécialistes</li>
                  <li>• Téléconsultation</li>
                </ul>
              </div>
            </div>
            {/* Cliniques */}
            <div className="group hover:shadow-lg transition-all duration-300 border-2 rounded-xl hover:border-green-200 bg-white">
              <div className="text-center p-4 sm:p-6">
                <div className="mx-auto mb-3 sm:mb-4 p-2 sm:p-3 bg-green-100 rounded-full w-fit">
                  <FaHospital className="h-7 w-7 sm:h-8 sm:w-8 text-green-600" />
                </div>
                <div className="text-lg sm:text-xl font-bold mb-1 sm:mb-2">
                  Cliniques
                </div>
                <div className="text-gray-500 mb-2 sm:mb-4 text-sm sm:text-base">
                  Soins spécialisés dans nos cliniques partenaires
                </div>
                <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-500">
                  <li>• Examens médicaux</li>
                  <li>• Chirurgie</li>
                  <li>• Hospitalisation</li>
                </ul>
              </div>
            </div>
            {/* Pharmacies */}
            <div className="group hover:shadow-lg transition-all duration-300 border-2 rounded-xl hover:border-pink-200 bg-white">
              <div className="text-center p-4 sm:p-6">
                <div className="mx-auto mb-3 sm:mb-4 p-2 sm:p-3 bg-pink-100 rounded-full w-fit">
                  <FaPills className="h-7 w-7 sm:h-8 sm:w-8 text-pink-600" />
                </div>
                <div className="text-lg sm:text-xl font-bold mb-1 sm:mb-2">
                  Pharmacies
                </div>
                <div className="text-gray-500 mb-2 sm:mb-4 text-sm sm:text-base">
                  Médicaments à prix réduits dans notre réseau
                </div>
                <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-500">
                  <li>• Médicaments prescrits</li>
                  <li>• Médicaments sans ordonnance</li>
                  <li>• Produits dermatologiques</li>
                </ul>
              </div>
            </div>
            {/* Parapharmacies */}
            <div className="group hover:shadow-lg transition-all duration-300 border-2 rounded-xl hover:border-yellow-200 bg-white">
              <div className="text-center p-4 sm:p-6">
                <div className="mx-auto mb-3 sm:mb-4 p-2 sm:p-3 bg-yellow-100 rounded-full w-fit">
                  <FaShieldAlt className="h-7 w-7 sm:h-8 sm:w-8 text-yellow-600" />
                </div>
                <div className="text-lg sm:text-xl font-bold mb-1 sm:mb-2">
                  Parapharmacies
                </div>
                <div className="text-gray-500 mb-2 sm:mb-4 text-sm sm:text-base">
                  Produits de bien-être et cosmétiques
                </div>
                <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-500">
                  <li>• Produits de beauté</li>
                  <li>• Compléments alimentaires</li>
                  <li>• Matériel médical</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-12 sm:py-20 bg-gray-100" id="tarifs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-4">
              Choisissez votre abonnement
            </h2>
            <p className="text-base sm:text-lg text-gray-600">
              Des tarifs transparents adaptés à vos besoins
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8 max-w-5xl mx-auto">
            {/* Mensuel */}
            <div className="relative border-2 rounded-xl bg-white p-4 sm:p-6">
              <div className="text-center">
                <div className="text-lg sm:text-2xl font-bold mb-1 sm:mb-2">
                  Mensuel
                </div>
                <div className="mt-2 sm:mt-4 mb-2 sm:mb-4">
                  <span className="text-2xl sm:text-4xl font-bold text-blue-600">
                    49 DH
                  </span>
                  <span className="text-gray-500 text-xs sm:text-base">
                    /mois
                  </span>
                </div>
              </div>
              <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6 text-xs sm:text-base">
                <li className="flex items-center gap-2">
                  <div className="h-2 w-2 bg-blue-600 rounded-full"></div>
                  <span>Accès à tous les services</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-2 w-2 bg-blue-600 rounded-full"></div>
                  <span>Réductions de 5% à 15%</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-2 w-2 bg-blue-600 rounded-full"></div>
                  <span>Support 24/7</span>
                </li>
              </ul>
              <button className="w-full py-2 rounded bg-blue-600 text-white font-bold hover:bg-blue-700 transition mt-2">
                Choisir ce plan
              </button>
            </div>
            {/* Annuel */}
            <div className="relative border-2 border-blue-600 shadow-lg scale-105 rounded-xl bg-white p-4 sm:p-6">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-blue-600 text-white px-2 sm:px-3 py-1 rounded-full text-xs font-bold">
                  Le plus populaire
                </span>
              </div>
              <div className="text-center">
                <div className="text-lg sm:text-2xl font-bold mb-1 sm:mb-2">
                  Annuel
                </div>
                <div className="mt-2 sm:mt-4 mb-1 sm:mb-2">
                  <span className="text-2xl sm:text-4xl font-bold text-blue-600">
                    480 DH
                  </span>
                  <span className="text-gray-500 text-xs sm:text-base">
                    /an
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-green-600 font-medium mb-2 sm:mb-4">
                  Économisez 108 DH
                </p>
              </div>
              <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6 text-xs sm:text-base">
                <li className="flex items-center gap-2">
                  <div className="h-2 w-2 bg-blue-600 rounded-full"></div>
                  <span>Accès à tous les services</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-2 w-2 bg-blue-600 rounded-full"></div>
                  <span>Réductions de 5% à 20%</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-2 w-2 bg-blue-600 rounded-full"></div>
                  <span>Support prioritaire</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-2 w-2 bg-blue-600 rounded-full"></div>
                  <span>Bilan de santé gratuit</span>
                </li>
              </ul>
              <button className="w-full py-2 rounded bg-blue-600 text-white font-bold hover:bg-blue-700 transition mt-2">
                Choisir ce plan
              </button>
            </div>
            {/* Famille */}
            <div className="relative border-2 rounded-xl bg-white p-4 sm:p-6">
              <div className="text-center">
                <div className="text-lg sm:text-2xl font-bold mb-1 sm:mb-2">
                  Famille
                </div>
                <div className="mt-2 sm:mt-4 mb-1 sm:mb-2">
                  <span className="text-2xl sm:text-4xl font-bold text-blue-600">
                    980 DH
                  </span>
                  <span className="text-gray-500 text-xs sm:text-base">
                    /an
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-500 mb-2 sm:mb-4">
                  Jusqu'à 5 personnes
                </p>
              </div>
              <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6 text-xs sm:text-base">
                <li className="flex items-center gap-2">
                  <div className="h-2 w-2 bg-blue-600 rounded-full"></div>
                  <span>Tous les avantages annuels</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-2 w-2 bg-blue-600 rounded-full"></div>
                  <span>Couverture familiale</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-2 w-2 bg-blue-600 rounded-full"></div>
                  <span>Réductions de 5% à 20%</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-2 w-2 bg-blue-600 rounded-full"></div>
                  <span>Conseiller personnel</span>
                </li>
              </ul>
              <button className="w-full py-2 rounded bg-blue-600 text-white font-bold hover:bg-blue-700 transition mt-2">
                Choisir ce plan
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-4">
              Nos chiffres clés
            </h2>
            <p className="text-base sm:text-lg text-gray-600">
              Vi-santé en quelques statistiques
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 text-center">
            <div className="bg-blue-50 rounded-xl p-6 sm:p-8 shadow hover:shadow-lg transition relative overflow-hidden">
              {/* Animated pulse effect */}
              <div
                className={`absolute inset-0 bg-blue-200 rounded-xl transform scale-0 origin-center transition-transform duration-1000 ${
                  isAnimating ? "scale-100 opacity-0" : "opacity-0"
                }`}
              ></div>
              <div
                ref={patientCountRef}
                className={`text-3xl sm:text-5xl font-bold text-blue-600 mb-1 sm:mb-2 transition-all duration-500 ${
                  isAnimating ? "scale-110 text-blue-700" : ""
                }`}
              >
                {formatPatientCount(patientCount)}
              </div>
              <div className="text-gray-700 font-semibold text-sm sm:text-base">
                Patients inscrits
              </div>
            </div>
            <div className="bg-green-50 rounded-xl p-6 sm:p-8 shadow hover:shadow-lg transition">
              <div className="text-3xl sm:text-5xl font-bold text-green-600 mb-1 sm:mb-2">
                +350
              </div>
              <div className="text-gray-700 font-semibold text-sm sm:text-base">
                Médecins partenaires
              </div>
            </div>
            <div className="bg-pink-50 rounded-xl p-6 sm:p-8 shadow hover:shadow-lg transition">
              <div className="text-3xl sm:text-5xl font-bold text-pink-600 mb-1 sm:mb-2">
                +90
              </div>
              <div className="text-gray-700 font-semibold text-sm sm:text-base">
                Pharmacies & parapharmacies
              </div>
            </div>
            <div className="bg-yellow-50 rounded-xl p-6 sm:p-8 shadow hover:shadow-lg transition">
              <div className="text-3xl sm:text-5xl font-bold text-yellow-600 mb-1 sm:mb-2">
                4.8/5
              </div>
              <div className="text-gray-700 font-semibold text-sm sm:text-base">
                Satisfaction client
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section - Rearrange to have icons and numbers side by side */}
      <section className="py-12 sm:py-20 bg-white" id="howItWorks">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-4">
              Comment fonctionne Vi-santé ?
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
              Une solution simple pour réduire vos dépenses de santé
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {/* Step 1 */}
            <div className="border-2 rounded-xl bg-white p-6 shadow hover:shadow-lg transition-all duration-300">
              <div className="flex items-center mb-4">
                <div className="rounded-full bg-blue-600 text-white w-12 h-12 flex items-center justify-center text-xl font-bold shadow flex-shrink-0">
                  1
                </div>
                <div className="ml-4 p-3 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8 text-blue-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-lg sm:text-xl font-bold mb-2">
                  Abonnez-vous
                </h3>
                <p className="text-sm sm:text-base text-gray-600">
                  Choisissez votre formule d'abonnement mensuel, annuel ou
                  familial selon vos besoins.
                </p>
                <div className="mt-4 pt-4 border-t border-gray-100 w-full">
                  <span className="text-blue-600 font-medium text-sm">
                    À partir de 49 DH/mois
                  </span>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="border-2 rounded-xl bg-white p-6 shadow hover:shadow-lg transition-all duration-300">
              <div className="flex items-center mb-4">
                <div className="rounded-full bg-green-600 text-white w-12 h-12 flex items-center justify-center text-xl font-bold shadow flex-shrink-0">
                  2
                </div>
                <div className="ml-4 p-3 bg-green-100 rounded-full flex items-center justify-center">
                  <FaUserMd className="h-8 w-8 text-green-600" />
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-lg sm:text-xl font-bold mb-2">
                  Consultez nos partenaires
                </h3>
                <p className="text-sm sm:text-base text-gray-600">
                  Accédez à notre réseau de professionnels de santé et
                  établissements partenaires.
                </p>
                <div className="mt-4 pt-4 border-t border-gray-100 w-full">
                  <span className="text-green-600 font-medium text-sm">
                    Plus de 500 partenaires
                  </span>
                </div>
              </div>
            </div>
            {/* Step 3 */}
            <div className="border-2 rounded-xl bg-white p-6 shadow hover:shadow-lg transition-all duration-300">
              <div className="flex items-center mb-4">
                <div className="rounded-full bg-pink-600 text-white w-12 h-12 flex items-center justify-center text-xl font-bold shadow flex-shrink-0">
                  3
                </div>
                <div className="ml-4 p-3 bg-pink-100 rounded-full flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8 text-pink-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                    />
                  </svg>
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-lg sm:text-xl font-bold mb-2">
                  Économisez
                </h3>
                <p className="text-sm sm:text-base text-gray-600">
                  Bénéficiez automatiquement de 5% à 20% de réduction sur tous
                  vos frais médicaux.
                </p>
                <div className="mt-4 pt-4 border-t border-gray-100 w-full">
                  <span className="text-pink-600 font-medium text-sm">
                    Sans démarche supplémentaire
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer with Contact Section */}
      <footer className="bg-white border-t py-8 sm:py-12" id="contact">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-4">
              Contactez-nous
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
              Notre équipe est à votre disposition pour répondre à toutes vos
              questions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 sm:gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img
                  src="/visante.png"
                  alt="Vi-santé logo"
                  className="h-6 w-auto"
                />
                <span className="text-xl font-bold">Vi-santé</span>
              </div>
              <p className="text-gray-500 text-sm sm:text-base">
                Votre plateforme médicale de confiance pour des soins de qualité
                à prix accessible.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2 sm:mb-4">Services</h3>
              <ul className="space-y-1 sm:space-y-2 text-gray-500 text-sm sm:text-base">
                <li>Médecins</li>
                <li>Cliniques</li>
                <li>Pharmacies</li>
                <li>Parapharmacies</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2 sm:mb-4">Support</h3>
              <ul className="space-y-1 sm:space-y-2 text-gray-500 text-sm sm:text-base">
                <li>Centre d'aide</li>
                <li>Contact</li>
                <li>FAQ</li>
                <li>Conditions d'utilisation</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2 sm:mb-4">Contact</h3>
              <ul className="space-y-1 sm:space-y-2 text-gray-500 text-sm sm:text-base">
                <li>+212 5XX XX XX XX</li>
                <li>contact@vi-santé.com</li>
                <li>Casablanca, Maroc</li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-6 sm:mt-8 pt-6 sm:pt-8 text-center text-gray-400 text-xs sm:text-base">
            <p>&copy; 2025 Vi-santé. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Acceuil;
