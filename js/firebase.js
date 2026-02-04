import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "AIzaSyC14OOnsyFmulXYAoPY1FfWEuH3jtDePeE",
  authDomain: "local-service-booking-platform.firebaseapp.com",
  projectId: "local-service-booking-platform",
  storageBucket: "local-service-booking-platform.firebasestorage.app",
  messagingSenderId: "948561661533",
  appId: "1:948561661533:web:499f41a8f8827a6b1047b4",
  measurementId: "G-9C5ZKPJB9Y"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firebase services
const auth = getAuth(app);
const db = getFirestore(app);
const analytics = getAnalytics(app);

// Export services
export { auth, db, analytics };

