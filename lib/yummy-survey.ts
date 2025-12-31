import { db } from "@/lib/firebase"
import { collection, addDoc, serverTimestamp } from "firebase/firestore"

export interface SurveyResponse {
  answers: Record<string, string>
  completedAt?: any
}

export async function submitYummySurvey(answers: Record<string, string>) {
  try {
    const docRef = await addDoc(collection(db, "surveys"), {
      answers,
      completedAt: serverTimestamp(),
    })
    return { success: true, id: docRef.id }
  } catch (error) {
    console.error("Error submitting survey:", error)
    throw error
  }
}
