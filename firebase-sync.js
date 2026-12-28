import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import {
  getDatabase,
  ref,
  get,
  set,
  onValue,
  serverTimestamp
} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js';
import {
  getStorage,
  ref as storageRef,
  uploadBytes,
  getDownloadURL,
  deleteObject
} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-storage.js';

const firebaseConfig = {
  apiKey: 'AIzaSyDMQqKYm-UsyXc1W1Ln9OQrBf4TL6Mzoeg',
  authDomain: 'halaal-constructions.firebaseapp.com',
  databaseURL: 'https://halaal-constructions-default-rtdb.firebaseio.com',
  projectId: 'halaal-constructions',
  storageBucket: 'halaal-constructions.firebasestorage.app',
  messagingSenderId: '368357172479',
  appId: '1:368357172479:web:277386c348230ec73858ca',
  measurementId: 'G-BLWKZR0BQ2'
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const storage = getStorage(app);

const CONFIG_REF = ref(db, 'halaal_construction_cms/site_config');
const MEDIA_REF = ref(db, 'halaal_construction_cms/media_library');

function sanitizeForRTDB(obj) {
  return JSON.parse(JSON.stringify(obj ?? null));
}

export async function saveOnlineConfig(payload) {
  await set(CONFIG_REF, {
    cms: sanitizeForRTDB(payload.cms || {}),
    appearance: sanitizeForRTDB(payload.appearance || {}),
    mediaHistory: sanitizeForRTDB(payload.mediaHistory || []),
    adminHash: payload.adminHash || '',
    updatedAt: serverTimestamp()
  });
}

export function subscribeOnlineConfig(onUpdate) {
  return onValue(CONFIG_REF, (snap) => {
    if (snap.exists()) onUpdate(snap.val());
  });
}

export async function fetchOnlineConfigOnce() {
  const snap = await get(CONFIG_REF);
  return snap.exists() ? snap.val() : null;
}

export async function uploadImageToFirebaseStorage(file) {
  const safeName = (file.name || 'image.jpg').replace(/[^a-zA-Z0-9._-]/g, '_');
  const filename = `${Date.now()}-${safeName}`;
  const path = `uploads/${filename}`;
  const objectRef = storageRef(storage, path);

  await uploadBytes(objectRef, file, {
    contentType: file.type || 'image/jpeg'
  });
  const url = await getDownloadURL(objectRef);

  return {
    id: `img-${Date.now()}`,
    name: filename,
    path,
    url,
    folder: 'uploads',
    sizeKB: Math.round(file.size / 1024),
    uploadedAt: new Date().toISOString()
  };
}

export async function recordUploadedMedia(entry) {
  const id = entry.id || `img-${Date.now()}`;
  const record = {
    id,
    name: entry.name,
    path: entry.path || `uploads/${entry.name}`,
    url: entry.url,
    folder: entry.folder || 'uploads',
    sizeKB: entry.sizeKB || 0,
    uploadedAt: entry.uploadedAt || new Date().toISOString(),
    serverTs: serverTimestamp()
  };
  await set(ref(db, `halaal_construction_cms/media_library/${id}`), record);
  return record;
}

export async function deleteMediaRecord(id, storagePath) {
  await set(ref(db, `halaal_construction_cms/media_library/${id}`), null);
  if (storagePath) {
    try {
      await deleteObject(storageRef(storage, storagePath));
    } catch (_) {
      // Ignore if file was already removed from Storage
    }
  }
}

export function subscribeMediaLibrary(onUpdate) {
  return onValue(MEDIA_REF, (snap) => {
    const val = snap.val() || {};
    const list = Object.values(val).sort((a, b) =>
      String(b.uploadedAt || '').localeCompare(String(a.uploadedAt || ''))
    );
    onUpdate(list);
  });
}
