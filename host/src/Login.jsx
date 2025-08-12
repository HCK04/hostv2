import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaLock, FaUser } from "react-icons/fa";
import { authService } from "./services/api";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      let response;
      
      if (isRegister) {
        // Register new user
        response = await authService.register(username, password);
        
        if (response.token) {
          // Save token to localStorage
          localStorage.setItem("auth_token", response.token);
          localStorage.setItem("user", JSON.stringify(response.user));
          localStorage.setItem("authenticated", "true");
          navigate("/acceuil");
        }
      } else {
        // Try simple login first (for testing)
        try {
          response = await authService.simpleLogin(username, password);
          
          if (response.user) {
            // For simple login without token
            localStorage.setItem("user", JSON.stringify(response.user));
            localStorage.setItem("authenticated", "true");
            navigate("/acceuil");
          }
        } catch (simpleLoginError) {
          // If simple login fails, try regular login
          response = await authService.login(username, password);
          
          if (response.token) {
            localStorage.setItem("auth_token", response.token);
            localStorage.setItem("user", JSON.stringify(response.user));
            localStorage.setItem("authenticated", "true");
            navigate("/acceuil");
          }
        }
      }
    } catch (error) {
      console.error("Login Error:", error);
      
      if (error.response && error.response.data) {
        // Handle validation errors
        if (error.response.data.errors) {
          const errorMessages = Object.values(error.response.data.errors).flat();
          setError(errorMessages.join(", "));
        } else if (error.response.data.message) {
          setError(error.response.data.message);
        } else {
          setError("Une erreur est survenue");
        }
      } else {
        setError("Erreur de connexion au serveur. Assurez-vous que Laravel est en cours d'exécution.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center px-4">
      {/* Test environment label - made more prominent */}
      <div className="fixed top-0 left-0 right-0 text-center py-3 bg-blue-100 shadow-sm z-10">
        <div className="text-blue-700 font-medium">visanté prod test</div>
      </div>

      {/* Login card container */}
      <div className="w-full max-w-md bg-white rounded-lg shadow-md p-6 sm:p-8 mt-12">
        <div className="flex justify-center mb-5">
          <img src="/visante.png" alt="Vi-santé logo" className="h-10 w-auto" />
        </div>

        <h2 className="text-xl font-bold text-center mb-6 text-gray-800">
          {isRegister ? "Inscription" : "Connexion"}
        </h2>

        {error && (
          <div className="mb-6 p-3 bg-red-50 text-red-600 border border-red-200 rounded-md text-center text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="username"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Nom d'utilisateur
            </label>
            <div className="relative">
              <div className="absolute left-3 top-3 text-gray-400">
                <FaUser />
              </div>
              <input
                id="username"
                name="username"
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="pl-10 w-full py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Entrez votre nom d'utilisateur"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Mot de passe
            </label>
            <div className="relative">
              <div className="absolute left-3 top-3 text-gray-400">
                <FaLock />
              </div>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 w-full py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Entrez votre mot de passe"
              />
            </div>
          </div>

          <div className="pt-3">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 px-4 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  {isRegister ? "Inscription en cours..." : "Connexion en cours..."}
                </span>
              ) : (
                isRegister ? "S'inscrire" : "Se connecter"
              )}
            </button>
          </div>
        </form>

        <div className="mt-5 text-center">
          <button 
            onClick={() => setIsRegister(!isRegister)}
            className="text-sm text-blue-600 hover:text-blue-800 transition-colors"
          >
            {isRegister ? "Déjà inscrit ? Se connecter" : "Pas encore de compte ? S'inscrire"}
          </button>
        </div>
      </div>

      <div className="mt-6 text-sm text-gray-500">
        © 2025 Vi-santé. Tous droits réservés.
      </div>
    </div>
  );
}

export default Login;
