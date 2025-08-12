import React from "react";
import reactDOM from "react-dom/client";
import App from "./App";

console.log('API URL being used:', process.env.REACT_APP_API_URL || 'https://api.vi-santé.com/api');

const root = reactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
