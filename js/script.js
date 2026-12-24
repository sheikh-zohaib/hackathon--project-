import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyC1OO3mq1Ev0ns0oS-rQ0XPUqDQDzU1Lk4",
  authDomain: "data-base-5db50.firebaseapp.com",
  projectId: "data-base-5db50",
  storageBucket: "data-base-5db50.firebasestorage.app",
  messagingSenderId: "943643704670",
  appId: "1:943643704670:web:acfdd023428cc821be23cf",
  measurementId: "G-7CH1WZ0B2P"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

const form = document.getElementById("reportForm");

if (form) {
  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    const trackingId = "PB-" + Math.floor(1000 + Math.random() * 9000);

    const name = document.getElementById("name").value;
    const area = document.getElementById("area").value;
    const issue = document.getElementById("issue").value;
    const detail = document.getElementById("detail").value;

    try {
      await addDoc(collection(db, "complaints"), {
        trackingId: trackingId,
lat: Number(document.getElementById("lat").value),
lng: Number(document.getElementById("lng").value),
        name: name,
        area: area,
        issue: issue,
        detail: detail,
        status: "Pending",
        createdAt: serverTimestamp()
      });

      document.getElementById("msg").innerText =
        "Thank you! Your Tracking ID is " + trackingId;

      form.reset();

    } catch (error) {
      document.getElementById("msg").innerText =
        "Error: " + error.message;
    }
  });
}

const list = document.getElementById("list");

if (list) {
  const snapshot = await getDocs(collection(db, "complaints"));
  const areaCount = {};

  snapshot.forEach(function (doc) {
    const c = doc.data();
    areaCount[c.area] = (areaCount[c.area] || 0) + 1;

    list.innerHTML += `
      <div class="card">
        <h3>${c.area}</h3>
        <p>${c.issue}</p>
        <p>${c.detail || ""}</p>
        <p>Tracking ID: ${c.trackingId || "Old Report"}</p>
        <p>Status: ${c.status}</p>
      </div>
    `;
  });
}
