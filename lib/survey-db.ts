import { db } from "@/lib/firebase"
import { collection, doc, getDocs, addDoc, deleteDoc, serverTimestamp, query, where } from "firebase/firestore"
import type { SurveyConfig, SurveyResponse } from "./survey-config"

// Get survey config by slug
export async function getSurveyConfig(slug: string): Promise<SurveyConfig | null> {
  try {
    const surveysRef = collection(db, "survey_configs")
    const q = query(surveysRef, where("slug", "==", slug), where("active", "==", true))
    const querySnapshot = await getDocs(q)

    if (querySnapshot.empty) {
      return null
    }

    const docData = querySnapshot.docs[0].data()
    return {
      id: querySnapshot.docs[0].id,
      ...docData,
    } as SurveyConfig
  } catch (error) {
    console.error("[v0] Error fetching survey config:", error)
    return null
  }
}

// Get all survey configs (for admin panel)
export async function getAllSurveyConfigs(): Promise<SurveyConfig[]> {
  try {
    const surveysRef = collection(db, "survey_configs")
    const querySnapshot = await getDocs(surveysRef)

    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as SurveyConfig[]
  } catch (error) {
    console.error("[v0] Error fetching all survey configs:", error)
    return []
  }
}

// Submit survey response
export async function submitSurveyResponse(
  surveySlug: string,
  companyName: string,
  answers: Record<string, string>,
  userInfo?: { name?: string; email?: string; phone?: string },
): Promise<boolean> {
  try {
    const responsesRef = collection(db, "surveys")

    await addDoc(responsesRef, {
      surveySlug,
      companyName,
      answers,
      userInfo: userInfo || null,
      submittedAt: serverTimestamp(),
    })

    return true
  } catch (error) {
    console.error("[v0] Error submitting survey:", error)
    return false
  }
}

// Get survey responses by slug (for admin panel)
export async function getSurveyResponses(slug?: string): Promise<SurveyResponse[]> {
  try {
    const responsesRef = collection(db, "surveys")
    let q = query(responsesRef)

    if (slug) {
      q = query(responsesRef, where("surveySlug", "==", slug))
    }

    const querySnapshot = await getDocs(q)

    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as SurveyResponse[]
  } catch (error) {
    console.error("[v0] Error fetching survey responses:", error)
    return []
  }
}

// Delete survey response
export async function deleteSurveyResponse(responseId: string): Promise<boolean> {
  try {
    await deleteDoc(doc(db, "surveys", responseId))
    return true
  } catch (error) {
    console.error("[v0] Error deleting survey response:", error)
    return false
  }
}
