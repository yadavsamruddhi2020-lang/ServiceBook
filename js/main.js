import { auth, db } from "./firebase.js";
import { onAuthStateChanged }
  from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { doc, getDoc }
  from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

function protectPage(requiredRole) {
  onAuthStateChanged(auth, async (user) => {

    if (!user) {
      window.location.href = "../login.html";
      return;
    }

    const snap = await getDoc(doc(db, "users", user.uid));

    if (!snap.exists() || snap.data().role !== requiredRole) {
      alert("Access denied!");
      window.location.href = "../login.html";
    }
  });
}

export { protectPage };
