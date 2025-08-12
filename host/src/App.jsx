import React from "react";
import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import Acceuil from "./Acceuil";
import Login from "./Login";

function App() {
  // Simple auth check function 
  const isAuthenticated = () => {
    return localStorage.getItem("authenticated") === "true";
  };

  // Create protected route component
  const ProtectedRoute = ({ children }) => {
    if (!isAuthenticated()) {
      // Redirect to login if not authenticated
      return <Navigate to="/" replace />;
    }
    
    return children;
  };

  return (
    <HashRouter>
      <Routes>
        {/* Login route */}
        <Route path="/" element={<Login />} />
        
        {/* Protected routes with proper protection */}
        <Route 
          path="/acceuil" 
          element={
            <ProtectedRoute>
              <Acceuil />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/accueil" 
          element={
            <ProtectedRoute>
              <Acceuil />
            </ProtectedRoute>
          } 
        />
        
        {/* Handle external redirects - using your exact URL */}
        <Route path="*" element={
          <ExternalRedirect url="https://www.vi-santé.com/accueil" />
        } />
      </Routes>
    </HashRouter>
  );
}

// Component to handle external redirects
function ExternalRedirect({ url }) {
  React.useEffect(() => {
    // Use encodeURI to properly handle special characters like é
    window.location.href = encodeURI(url);
  }, [url]);
  
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
      <h2 className="text-xl font-medium text-gray-700 mb-2">Redirection en cours...</h2>
      <p className="text-sm text-gray-500">Vous allez être redirigé vers {url}</p>
    </div>
  );
}

export default App;
