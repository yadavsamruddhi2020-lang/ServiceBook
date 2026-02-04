// js/auth.js

import { auth, db } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import {
  doc,
  setDoc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// REGISTER
async function registerUser(name, email, password, role) {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    await setDoc(doc(db, "users", user.uid), {
      name,
      email,
      role
    });

    alert("Registration successful");
    window.location.href = "login.html";

  } catch (error) {
    alert(error.message);
  }
}

// LOGIN WITH ROLE CHECK
async function loginUser(email, password) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    const docRef = doc(db, "users", user.uid);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      alert("User data not found");
      return;
    }

    const role = docSnap.data().role;

    if (role === "USER") {
      window.location.href = "dashboard/user.html";
    } else if (role === "PROVIDER") {
      window.location.href = "dashboard/provider.html";
    } else if (role === "ADMIN") {
      window.location.href = "dashboard/admin.html";
    } else {
      alert("Invalid role");
    }

  } catch (error) {
    alert(error.message);
  }
}

// LOGOUT
async function logoutUser() {
  await signOut(auth);
  window.location.href = "../login.html";
}

export { registerUser, loginUser, logoutUser };
