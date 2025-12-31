let firebasePromise: Promise<typeof import("@/lib/firebase")> | null = null

export async function getFirebase() {
  if (!firebasePromise) {
    firebasePromise = import("@/lib/firebase")
  }
  return firebasePromise
}

let firestorePromise: Promise<typeof import("firebase/firestore")> | null = null

export async function getFirestore() {
  if (!firestorePromise) {
    firestorePromise = import("firebase/firestore")
  }
  return firestorePromise
}

// Funkcja do lazy inicjalizacji Firebase z cache
export async function initFirebase() {
  const [firebase, firestore] = await Promise.all([getFirebase(), getFirestore()])
  return { db: firebase.db, auth: firebase.auth, firestore }
}
