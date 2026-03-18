import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCLUEidsj9eZGTcuo4YTznMIWz94MFjjG4",
  authDomain: "react-auth-app-45e01.firebaseapp.com",
  projectId: "react-auth-app-45e01",
  storageBucket: "react-auth-app-45e01.firebasestorage.app",
  messagingSenderId: "1099345391845",
  appId: "1:1099345391845:web:794feaa70e3a7a0a0da40c"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);