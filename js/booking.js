// ================= IMPORTS (ONLY ONCE, AT TOP) =================
import { auth, db } from "./firebase.js";

import {
  collection,
  query,
  where,
  getDocs,
  doc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

import {
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";


// ================= PROVIDER: VIEW BOOKINGS =================
function getProviderBookings() {
  return new Promise((resolve) => {
    onAuthStateChanged(auth, async (user) => {
      if (!user) {
        resolve([]);
        return;
      }

      const q = query(
        collection(db, "bookings"),
        where("providerId", "==", user.uid)
      );

      const snapshot = await getDocs(q);

      resolve(
        snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }))
      );
    });
  });
}


// ================= PROVIDER: ACCEPT / REJECT =================
async function updateBookingStatus(bookingId, status) {
  const bookingRef = doc(db, "bookings", bookingId);
  await updateDoc(bookingRef, { status });
  alert("Booking " + status);
  location.reload();
}


// ================= USER: VIEW OWN BOOKINGS =================
function getUserBookings() {
  return new Promise((resolve) => {
    onAuthStateChanged(auth, async (user) => {
      if (!user) {
        resolve([]);
        return;
      }

      const q = query(
        collection(db, "bookings"),
        where("userId", "==", user.uid)
      );

      const snapshot = await getDocs(q);

      resolve(
        snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }))
      );
    });
  });
}


// ================= EXPORTS =================
export {
  getProviderBookings,
  updateBookingStatus,
  getUserBookings
};
