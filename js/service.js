import { auth, db } from "./firebase.js";
import {
  addDoc,
  collection,
  getDocs,
  doc,
  getDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

/* ================================
   GET SERVICES (FOR USER DASHBOARD)
================================ */
async function getServices() {
  const snapshot = await getDocs(collection(db, "services"));

  return snapshot.docs.map(doc => ({
    id: doc.id,          // ⭐ REQUIRED for Book button
    ...doc.data()
  }));
}

/* ================================
   BOOK SERVICE (USER)
================================ */
async function bookService(serviceId) {
  try {
    const serviceRef = doc(db, "services", serviceId);
    const serviceSnap = await getDoc(serviceRef);

    if (!serviceSnap.exists()) {
      alert("Service not found");
      return;
    }

    const service = serviceSnap.data();

    await addDoc(collection(db, "bookings"), {
      serviceId: serviceId,
      serviceName: service.name,
      providerId: service.providerId,
      userId: auth.currentUser.uid,
      status: "PENDING",
      createdAt: serverTimestamp()
    });

    alert("Booking request sent!");

  } catch (error) {
    alert(error.message);
  }
}

export { getServices, bookService };
