import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDMQqKYm-UsyXc1W1Ln9OQrBf4TL6Mzoeg",
  authDomain: "halaal-constructions.firebaseapp.com",
  projectId: "halaal-constructions",
  storageBucket: "halaal-constructions.firebasestorage.app",
  messagingSenderId: "368357172479",
  appId: "1:368357172479:web:277386c348230ec73858ca",
  measurementId: "G-BLWKZR0BQ2"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const configRef = doc(db, "site_config", "main");

export function watchSiteConfig(onRemoteUpdate) {
  return onSnapshot(configRef, (snap) => {
    if (!snap.exists()) return;
    const data = snap.data();
    if (data.cms) localStorage.setItem("halaal_cms_v1", JSON.stringify(data.cms));
    if (data.appearance) localStorage.setItem("halaal_appearance_v1", JSON.stringify(data.appearance));
    onRemoteUpdate(data);
  });
}

export async function fetchSiteConfigOnce() {
  const snap = await getDoc(configRef);
  return snap.exists() ? snap.data() : null;
}

export async function publishSiteConfig(cms, appearance) {
  if (!auth.currentUser) throw new Error("Sign in as admin before publishing.");
  await setDoc(
    configRef,
    { cms, appearance, updatedAt: new Date().toISOString() },
    { merge: true }
  );
}

export const signInAdmin = (email, password) =>
  signInWithEmailAndPassword(auth, email, password);
export const signOutAdmin = () => signOut(auth);
export const observeAdminAuth = (cb) => onAuthStateChanged(auth, cb);
