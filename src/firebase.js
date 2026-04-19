import { initializeApp } from 'firebase/app'
import { getFirestore, doc, getDoc, setDoc, addDoc, collection } from 'firebase/firestore'

// Replace these values with your Firebase project config
// See SETUP.md for instructions
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)

export async function loadBoard(boardId) {
  const ref = doc(db, 'boards', boardId)
  const snap = await getDoc(ref)
  if (!snap.exists()) return null
  return snap.data()
}

export async function saveBoard(boardId, data) {
  const ref = doc(db, 'boards', boardId)
  await setDoc(ref, data, { merge: true })
}

export async function submitFeedback(boardId, text) {
  await addDoc(collection(db, 'boards', boardId, 'feedback'), {
    text,
    createdAt: new Date().toISOString(),
  })
}
