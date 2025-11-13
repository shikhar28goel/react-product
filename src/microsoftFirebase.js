import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, OAuthProvider } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyAEk-uqq8NnybilLw7V96xttPdG3YgRW4Y",
    authDomain: "billaweb-78ff5.firebaseapp.com",
    projectId: "billaweb-78ff5",
    storageBucket: "billaweb-78ff5.firebasestorage.app",
    messagingSenderId: "128402183946",
    appId: "1:128402183946:web:d3060f6e8030fb82688cf3",
    measurementId: "G-MM2YJPGVEN"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const microsoftProvider = new OAuthProvider('microsoft.com');
