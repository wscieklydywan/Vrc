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
  query,
  orderBy,
  limit,
  where,
  getDoc,
} from "firebase/firestore"
import type { AIConversation, AIMessage, AIConversationWithMessages } from "./chat-types"

export const AIConversationUtils = {
  // Generate unique session ID
  generateSessionId(): string {
    return `ai_session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  },

  // Create new AI conversation
  async createConversation(sessionId: string, userInfo?: { contact?: string }): Promise<void> {
    try {
      const conversationData: Omit<AIConversation, "id"> = {
        sessionId,
        userInfo,
        createdAt: serverTimestamp() as any,
        lastActivity: serverTimestamp() as any,
        messageCount: 0,
        status: "active",
        searchableContent: "",
        tags: [],
      }

      await setDoc(doc(db, "ai_conversations", sessionId), conversationData)
      console.log("[v0] AI conversation created:", sessionId)
    } catch (error) {
      console.error("[v0] Error creating AI conversation:", error)
      throw error
    }
  },

  // Add message to conversation
  async addMessage(
    sessionId: string,
    message: {
      content: string
      role: "user" | "assistant" | "system"
      isError?: boolean
    },
  ): Promise<void> {
    try {
      const messageData: Omit<AIMessage, "id"> = {
        content: message.content,
        role: message.role,
        timestamp: serverTimestamp() as any,
        isError: message.isError || false,
      }

      // Add message to subcollection
      await addDoc(collection(db, "ai_conversations", sessionId, "messages"), messageData)

      // Update conversation metadata
      const conversationRef = doc(db, "ai_conversations", sessionId)
      const conversationDoc = await getDoc(conversationRef)

      if (conversationDoc.exists()) {
        const currentData = conversationDoc.data()
        const currentSearchableContent = currentData.searchableContent || ""
        const newSearchableContent = `${currentSearchableContent} ${message.content}`.trim()

        await updateDoc(conversationRef, {
          lastActivity: serverTimestamp(),
          messageCount: (currentData.messageCount || 0) + 1,
          searchableContent: newSearchableContent,
        })
      }

      console.log("[v0] AI message added to conversation:", sessionId)
    } catch (error) {
      console.error("[v0] Error adding AI message:", error)
      throw error
    }
  },

  // End conversation
  async endConversation(sessionId: string): Promise<void> {
    try {
      await updateDoc(doc(db, "ai_conversations", sessionId), {
        status: "ended",
        lastActivity: serverTimestamp(),
      })

      console.log("[v0] AI conversation ended:", sessionId)
    } catch (error) {
      console.error("[v0] Error ending AI conversation:", error)
      throw error
    }
  },

  // Delete conversation and all messages
  async deleteConversation(sessionId: string): Promise<void> {
    try {
      // Delete all messages first
      const messagesSnapshot = await getDocs(collection(db, "ai_conversations", sessionId, "messages"))
      const batch = writeBatch(db)

      messagesSnapshot.docs.forEach((doc) => {
        batch.delete(doc.ref)
      })

      await batch.commit()

      // Delete conversation document
      await deleteDoc(doc(db, "ai_conversations", sessionId))

      console.log("[v0] AI conversation deleted:", sessionId)
    } catch (error) {
      console.error("[v0] Error deleting AI conversation:", error)
      throw error
    }
  },

  // Get conversation with messages
  async getConversationWithMessages(sessionId: string): Promise<AIConversationWithMessages | null> {
    try {
      const conversationDoc = await getDoc(doc(db, "ai_conversations", sessionId))

      if (!conversationDoc.exists()) {
        return null
      }

      const conversationData = { id: conversationDoc.id, ...conversationDoc.data() } as AIConversation

      // Get messages
      const messagesQuery = query(
        collection(db, "ai_conversations", sessionId, "messages"),
        orderBy("timestamp", "asc"),
      )
      const messagesSnapshot = await getDocs(messagesQuery)

      const messages: AIMessage[] = messagesSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as AIMessage[]

      return {
        ...conversationData,
        messages,
      }
    } catch (error) {
      console.error("[v0] Error getting AI conversation:", error)
      throw error
    }
  },

  // Search conversations
  async searchConversations(searchTerm: string, limitCount = 50): Promise<AIConversation[]> {
    try {
      // Note: Firestore doesn't support full-text search natively
      // This is a basic implementation - for production, consider using Algolia or similar
      const conversationsQuery = query(
        collection(db, "ai_conversations"),
        orderBy("lastActivity", "desc"),
        limit(limitCount),
      )

      const snapshot = await getDocs(conversationsQuery)
      const conversations = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as AIConversation[]

      // Filter by search term in searchableContent
      if (searchTerm.trim()) {
        const searchTermLower = searchTerm.toLowerCase()
        return conversations.filter(
          (conv) =>
            conv.searchableContent?.toLowerCase().includes(searchTermLower) ||
            conv.userInfo?.contact?.toLowerCase().includes(searchTermLower),
        )
      }

      return conversations
    } catch (error) {
      console.error("[v0] Error searching AI conversations:", error)
      throw error
    }
  },

  // Get recent conversations
  async getRecentConversations(limitCount = 50): Promise<AIConversation[]> {
    try {
      const conversationsQuery = query(
        collection(db, "ai_conversations"),
        orderBy("lastActivity", "desc"),
        limit(limitCount),
      )

      const snapshot = await getDocs(conversationsQuery)
      return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as AIConversation[]
    } catch (error) {
      console.error("[v0] Error getting recent AI conversations:", error)
      throw error
    }
  },

  // Get conversations by status
  async getConversationsByStatus(status: "active" | "ended", limitCount = 50): Promise<AIConversation[]> {
    try {
      const conversationsQuery = query(
        collection(db, "ai_conversations"),
        where("status", "==", status),
        orderBy("lastActivity", "desc"),
        limit(limitCount),
      )

      const snapshot = await getDocs(conversationsQuery)
      return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as AIConversation[]
    } catch (error) {
      console.error("[v0] Error getting AI conversations by status:", error)
      throw error
    }
  },

  // Update conversation tags
  async updateConversationTags(sessionId: string, tags: string[]): Promise<void> {
    try {
      await updateDoc(doc(db, "ai_conversations", sessionId), {
        tags,
        lastActivity: serverTimestamp(),
      })

      console.log("[v0] AI conversation tags updated:", sessionId)
    } catch (error) {
      console.error("[v0] Error updating AI conversation tags:", error)
      throw error
    }
  },

  // Get conversation statistics
  async getConversationStats(): Promise<{
    total: number
    active: number
    ended: number
    todayCount: number
  }> {
    try {
      const allConversationsSnapshot = await getDocs(collection(db, "ai_conversations"))
      const conversations = allConversationsSnapshot.docs.map((doc) => doc.data()) as AIConversation[]

      const today = new Date()
      today.setHours(0, 0, 0, 0)

      const stats = {
        total: conversations.length,
        active: conversations.filter((conv) => conv.status === "active").length,
        ended: conversations.filter((conv) => conv.status === "ended").length,
        todayCount: conversations.filter((conv) => {
          const createdAt = conv.createdAt?.toDate?.() || new Date(conv.createdAt as any)
          return createdAt >= today
        }).length,
      }

      return stats
    } catch (error) {
      console.error("[v0] Error getting AI conversation stats:", error)
      return { total: 0, active: 0, ended: 0, todayCount: 0 }
    }
  },

  // Check if conversation exists
  async conversationExists(sessionId: string): Promise<boolean> {
    try {
      const conversationDoc = await getDoc(doc(db, "ai_conversations", sessionId))
      return conversationDoc.exists()
    } catch (error) {
      console.error("[v0] Error checking if AI conversation exists:", error)
      return false
    }
  },
}
