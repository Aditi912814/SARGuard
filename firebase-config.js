// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = {
        apiKey: "AIzaSyCjylr91FLNs-V6I_l3bJml72tevPfh-eE",
        authDomain: "college-fee-management-cba9f.firebaseapp.com",
        projectId: "college-fee-management-cba9f",
        storageBucket: "college-fee-management-cba9f.firebasestorage.app",
        messagingSenderId: "133120883601",
        appId: "1:133120883601:web:791157daae08fc1bacf830",
    };

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export the services so other files can use them
export const auth = getAuth(app);
export const db = getFirestore(app);