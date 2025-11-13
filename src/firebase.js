import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyAEk-uqq8NnybilLw7V96xttPdG3YgRW4Y",
    authDomain: "billaweb-78ff5.firebaseapp.com",
    projectId: "billaweb-78ff5",
    storageBucket: "billaweb-78ff5.firebasestorage.app",
    messagingSenderId: "128402183946",
    appId: "1:128402183946:web:d3060f6e8030fb82688cf3",
    measurementId: "G-MM2YJPGVEN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };
