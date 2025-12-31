import type { Timestamp } from "firebase/firestore"

export interface User {
  unreadCount: number
  role: "user" | "admin"
  lastSeen: Timestamp
}

export interface Chat {
  status: "waiting" | "active" | "closed" | "deleted"
  createdAt: Timestamp
  lastActivity: Timestamp
  operatorId: string | null
  operatorJoinedAt: Timestamp | null
  userInfo: {
    contact: string
    email?: string
    phone?: string
    company?: string
  }
  userActive: boolean
  closedBy: "admin" | "user" | null
  rating: number | null
  feedback: string | null
  adminTyping: boolean
  adminUnread: number
  userUnread: number
  source?: "contact-form" | "contact-section" | "live-chat"
  category?: string
  service?: string
}

export interface Message {
  text: string
  sender: "user" | "admin" | "system"
  createdAt: Timestamp
  adminOnly?: boolean
  isAiContextHeader?: boolean
  isAiContext?: boolean
  isAiContextFooter?: boolean
  aiRole?: "user" | "assistant"
}

export interface ChatWithId extends Chat {
  id: string
}

export interface MessageWithId extends Message {
  id: string
}

export interface AIMessage {
  id: string
  content: string
  role: "user" | "assistant" | "system"
  timestamp: Timestamp
  isError?: boolean
}

export interface AIConversation {
  id: string
  sessionId: string
  userInfo?: { contact?: string }
  createdAt: Timestamp
  lastActivity: Timestamp
  messageCount: number
  status: "active" | "ended"
  searchableContent: string // For search functionality
  tags?: string[]
}

export interface AIConversationWithMessages extends AIConversation {
  messages: AIMessage[]
}

export interface AIMessageWithId extends AIMessage {
  conversationId: string
}
