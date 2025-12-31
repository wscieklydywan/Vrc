import { db } from "./firebase"
import {
  doc,
  setDoc,
  addDoc,
  collection,
  serverTimestamp,
  updateDoc,
  deleteDoc,
  getDocs,
  writeBatch,
} from "firebase/firestore"

export const ChatUtils = {
  // Create a new chat
  async createChat(
    chatId: string,
    userInfo: { contact: string },
    aiContext?: Array<{ role: string; content: string }>,
  ) {
    try {
      // Create the chat document first
      await setDoc(doc(db, "chats", chatId), {
        userInfo,
        status: "waiting",
        createdAt: serverTimestamp(),
        lastActivity: serverTimestamp(),
      })

      // Add AI context as messages with special flag for admin
      if (aiContext && aiContext.length > 0) {
        await addDoc(collection(db, "chats", chatId, "messages"), {
          text: "--- Kontekst rozmowy z AI ---",
          sender: "system",
          adminOnly: true,
          isAiContextHeader: true,
          createdAt: serverTimestamp(),
        })

        for (const msg of aiContext) {
          await addDoc(collection(db, "chats", chatId, "messages"), {
            text: msg.content,
            sender: msg.role === "user" ? "user" : "ai",
            adminOnly: true,
            isAiContext: true,
            createdAt: serverTimestamp(),
          })
        }

        await addDoc(collection(db, "chats", chatId, "messages"), {
          text: "Koniec rozmowy z konsultantem AI",
          sender: "system",
          adminOnly: true,
          isAiContextFooter: true,
          createdAt: serverTimestamp(),
        })
      }

      setTimeout(async () => {
        await setDoc(doc(db, "chats", chatId, "messages", "waiting_message"), {
          text: "Oczekiwanie na konsultanta",
          sender: "system",
          createdAt: serverTimestamp(),
        })
      }, 500)

      console.log("[v0] Chat created:", chatId)
    } catch (error) {
      console.error("[v0] Error creating chat:", error)
      throw error
    }
  },

  // Close chat
  async closeChat(chatId: string, closedBy: "admin" | "user" = "admin") {
    try {
      await updateDoc(doc(db, "chats", chatId), {
        status: "closed",
        closedBy,
        lastActivity: serverTimestamp(),
      })

      const systemMessage = "Czat został zamknięty"

      await addDoc(collection(db, "chats", chatId, "messages"), {
        text: systemMessage,
        sender: "system",
        createdAt: serverTimestamp(),
      })

      console.log("[v0] Chat closed:", chatId)
    } catch (error) {
      console.error("[v0] Error closing chat:", error)
      throw error
    }
  },

  // Delete chat
  async deleteChat(chatId: string) {
    try {
      console.log("[v0] ChatUtils.deleteChat: Starting immediate deletion for chat:", chatId)

      // Delete all messages first
      const messagesSnapshot = await getDocs(collection(db, "chats", chatId, "messages"))
      const batch = writeBatch(db)

      messagesSnapshot.docs.forEach((doc) => {
        batch.delete(doc.ref)
      })

      await batch.commit()

      console.log("[v0] ChatUtils.deleteChat: Messages deleted, now deleting chat document...")

      // Delete chat document
      await deleteDoc(doc(db, "chats", chatId))

      console.log("[v0] ChatUtils.deleteChat: Chat fully deleted:", chatId)
    } catch (error) {
      console.error("[v0] ChatUtils.deleteChat: Error deleting chat:", error)
      throw error
    }
  },

  // Save rating
  async saveRating(chatId: string, rating: number, feedback?: string) {
    try {
      await updateDoc(doc(db, "chats", chatId), {
        rating,
        feedback: feedback || null,
        lastActivity: serverTimestamp(),
      })

      console.log("[v0] Rating saved for chat:", chatId)
    } catch (error) {
      console.error("[v0] Error saving rating:", error)
      throw error
    }
  },

  // Generate chat ID
  generateChatId(): string {
    return `chat_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  },

  // Session management utilities
  getStoredChatId(): string | null {
    if (typeof window === "undefined") return null
    return localStorage.getItem("currentChatId") || localStorage.getItem("chatId")
  },

  setStoredChatId(chatId: string): void {
    if (typeof window === "undefined") return
    localStorage.setItem("currentChatId", chatId)
  },

  clearStoredChatData(): void {
    if (typeof window === "undefined") return

    const keysToRemove = ["currentChatId", "chatId", "nicknameEntered", "currentUserInfo"]

    keysToRemove.forEach((key) => {
      localStorage.removeItem(key)
    })
  },

  // Chat rating utilities
  hasUserRated(chatId: string): boolean {
    if (typeof window === "undefined") return false
    return localStorage.getItem(`chatRated_${chatId}`) === "true"
  },

  markChatAsRated(chatId: string): void {
    if (typeof window === "undefined") return
    localStorage.setItem(`chatRated_${chatId}`, "true")
  },

  // User info management
  getStoredUserInfo(): { contact: string } | null {
    if (typeof window === "undefined") return null

    try {
      const stored = localStorage.getItem("currentUserInfo")
      return stored ? JSON.parse(stored) : null
    } catch {
      return null
    }
  },

  setStoredUserInfo(userInfo: { contact: string }): void {
    if (typeof window === "undefined") return
    localStorage.setItem("currentUserInfo", JSON.stringify(userInfo))
    localStorage.setItem("nicknameEntered", "true")
  },

  // Connection retry utilities
  async retryOperation<T>(operation: () => Promise<T>, maxRetries = 3, delay = 1000): Promise<T> {
    let lastError: Error

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        return await operation()
      } catch (error) {
        lastError = error as Error
        console.warn(`[v0] Operation failed (attempt ${attempt}/${maxRetries}):`, error)

        if (attempt < maxRetries) {
          await new Promise((resolve) => setTimeout(resolve, delay * attempt))
        }
      }
    }

    throw lastError!
  },

  // Performance optimization utilities
  debounceFirestoreUpdate: (() => {
    const timeouts = new Map<string, NodeJS.Timeout>()

    return (key: string, operation: () => Promise<void>, delay = 200) => {
      if (timeouts.has(key)) {
        clearTimeout(timeouts.get(key)!)
      }

      const timeout = setTimeout(async () => {
        try {
          await operation()
        } catch (error) {
          console.error("[v0] Debounced operation failed:", error)
        } finally {
          timeouts.delete(key)
        }
      }, delay)

      timeouts.set(key, timeout)
    }
  })(),
}
