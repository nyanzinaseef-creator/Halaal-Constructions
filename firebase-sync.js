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

export const CMS_STORAGE_KEY = "halaal_cms_v1";
export const APPEARANCE_STORAGE_KEY = "halaal_appearance_v1";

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

export function writeLocalCache(data) {
  if (!data) return;
  if (data.cms !== undefined) {
    localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(data.cms));
  }
  if (data.appearance !== undefined) {
    localStorage.setItem(APPEARANCE_STORAGE_KEY, JSON.stringify(data.appearance));
  }
}

export async function fetchSiteConfigOnce() {
  const snap = await getDoc(configRef);
  if (!snap.exists()) return null;
  const data = snap.data();
  writeLocalCache(data);
  return data;
}

export function watchSiteConfig(onRemoteUpdate, onError) {
  return onSnapshot(
    configRef,
    (snap) => {
      if (!snap.exists()) return;
      const data = snap.data();
      writeLocalCache(data);
      if (typeof onRemoteUpdate === "function") onRemoteUpdate(data);
    },
    (err) => {
      if (typeof onError === "function") onError(err);
      else console.error("Firestore watch error:", err);
    }
  );
}

export async function publishSiteConfig(cms, appearance) {
  if (!auth.currentUser) {
    throw new Error("Sign in with your Firebase admin email and password first.");
  }
  const payload = {
    cms,
    appearance,
    updatedAt: new Date().toISOString(),
    updatedBy: auth.currentUser.email || ""
  };
  await setDoc(configRef, payload, { merge: true });
  writeLocalCache(payload);
  return payload;
}

export function signInAdmin(email, password) {
  return signInWithEmailAndPassword(auth, email.trim(), password);
}

export function signOutAdmin() {
  return signOut(auth);
}

export function observeAdminAuth(callback) {
  return onAuthStateChanged(auth, callback);
}
