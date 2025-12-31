"use client"

import type React from "react"
import { useEffect, useState, useImperativeHandle, forwardRef, useRef } from "react"
import { db } from "@/lib/firebase"
import {
  doc,
  setDoc,
  addDoc,
  collection,
  serverTimestamp,
  onSnapshot,
  query,
  orderBy,
  limit,
  updateDoc,
  increment,
} from "firebase/firestore"
import { Bot, User, UserIcon, Clock, MessageSquare, MessageCircle } from "lucide-react"
import { ChatUtils } from "@/lib/chat-utils"
import type { ChatWithId, MessageWithId } from "@/lib/chat-types"

export interface LiveChatRef {
  sendMessage: (message: string) => Promise<void>
  handleTypingStart: () => void
  handleTypingStop: () => void
  isLoading: boolean
  chatStatus: string
  unreadCount: number
}

interface LiveChatProps {
  isOpen?: boolean
  onSwitchToAI?: () => void
}

const LiveChat = forwardRef<LiveChatRef, LiveChatProps>(({ isOpen = true, onSwitchToAI }, ref) => {
  // State management
  const [messages, setMessages] = useState<MessageWithId[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [chatId, setChatId] = useState<string | null>(null)
  const [chatStatus, setChatStatus] = useState<"waiting" | "active" | "closed" | "deleted">("waiting")
  const [adminTyping, setAdminTyping] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [showCommentField, setShowCommentField] = useState(false)

  // User info form state
  const [showUserInfoForm, setShowUserInfoForm] = useState(true)
  const [userInfo, setUserInfo] = useState<{ contact: string } | null>(null)
  const [formData, setFormData] = useState({ contact: "" })
  const [formError, setFormError] = useState("")

  // Rating system state
  const [showRatingForm, setShowRatingForm] = useState(false)
  const [rating, setRating] = useState(0)
  const [feedback, setFeedback] = useState("")
  const [hasRated, setHasRated] = useState(false)

  // Refs for cleanup
  const messagesUnsubRef = useRef<(() => void) | null>(null)
  const chatUnsubRef = useRef<(() => void) | null>(null)
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // localStorage keys
  const STORAGE_KEYS = {
    CHAT_ID: "currentChatId",
    NICKNAME_ENTERED: "nicknameEntered",
    USER_INFO: "currentUserInfo",
    CHAT_RATED: "chatRated",
  }

  // Initialize chat on component mount
  useEffect(() => {
    initializeChat()
    return cleanup
  }, [])

  const initializeChat = async () => {
    try {
      let storedChatId = null
      let storedNickname = null
      let storedUserInfo = null

      if (typeof window !== "undefined") {
        storedChatId = localStorage.getItem(STORAGE_KEYS.CHAT_ID)
        storedNickname = localStorage.getItem(STORAGE_KEYS.NICKNAME_ENTERED)
        storedUserInfo = localStorage.getItem(STORAGE_KEYS.USER_INFO)
      }

      // Generate new chat ID if none exists
      if (!storedChatId) {
        storedChatId = ChatUtils.generateChatId()
        if (typeof window !== "undefined") {
          localStorage.setItem(STORAGE_KEYS.CHAT_ID, storedChatId)
        }
      }

      setChatId(storedChatId)

      // Check if user info already entered
      if (storedNickname === "true" && storedUserInfo) {
        try {
          const parsedUserInfo = JSON.parse(storedUserInfo)
          setUserInfo(parsedUserInfo)
          setShowUserInfoForm(false)

          // Setup chat listeners
          setupChatListeners(storedChatId)
        } catch (error) {
          console.error("[v0] Error parsing stored user info:", error)
          clearChatStorage()
        }
      }

      // Check if chat was already rated
      if (typeof window !== "undefined") {
        const ratedKey = `${STORAGE_KEYS.CHAT_RATED}_${storedChatId}`
        setHasRated(localStorage.getItem(ratedKey) === "true")
      }
    } catch (error) {
      console.error("[v0] Error initializing chat:", error)
      setError("Błąd inicjalizacji czatu")
    }
  }

  const setupChatListeners = (chatId: string) => {
    // Listen to chat status changes
    const chatUnsub = onSnapshot(
      doc(db, "chats", chatId),
      (doc) => {
        if (doc.exists()) {
          const chatData = doc.data() as ChatWithId
          const newStatus = chatData.status
          const previousStatus = chatStatus

          // Handle status changes
          if (previousStatus !== newStatus) {
            setChatStatus(newStatus)

            if (newStatus === "closed" && chatData.closedBy === "admin" && !hasRated) {
              console.log("[v0] Admin closed chat, showing rating form")
              setTimeout(() => setShowRatingForm(true), 1000)
            }
          }

          setAdminTyping(chatData.adminTyping || false)
          setUnreadCount(chatData.userUnread || 0)
        }
      },
      (error) => {
        console.error("[v0] Chat listener error:", error)
        setError("Błąd połączenia z czatem")
      },
    )

    // Listen to messages
    const messagesQuery = query(collection(db, "chats", chatId, "messages"), orderBy("createdAt", "asc"), limit(50))

    const messagesUnsub = onSnapshot(
      messagesQuery,
      (snapshot) => {
        const messagesList = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as MessageWithId[]

        setMessages(messagesList)
      },
      (error) => {
        console.error("[v0] Messages listener error:", error)
        setError("Błąd pobierania wiadomości")
      },
    )

    chatUnsubRef.current = chatUnsub
    messagesUnsubRef.current = messagesUnsub
  }

  const handleUserInfoSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.contact.trim()) {
      setFormError("Proszę podać swoje imię")
      return
    }

    try {
      setFormError("")
      setUserInfo(formData)
      setShowUserInfoForm(false)

      if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEYS.NICKNAME_ENTERED, "true")
        localStorage.setItem(STORAGE_KEYS.USER_INFO, JSON.stringify(formData))
      }

      if (chatId) {
        // Create chat in Firebase
        await ChatUtils.createChat(chatId, formData)

        // Setup listeners
        setupChatListeners(chatId)
      }
    } catch (error) {
      console.error("[v0] Error submitting user info:", error)
      setFormError("Błąd podczas tworzenia czatu")
    }
  }

  const sendMessage = async (messageText: string) => {
    if (!messageText.trim() || !chatId || isLoading || chatStatus === "closed") {
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      await addDoc(collection(db, "chats", chatId, "messages"), {
        text: messageText.trim(),
        sender: "user",
        createdAt: serverTimestamp(),
      })

      await updateDoc(doc(db, "chats", chatId), {
        lastActivity: serverTimestamp(),
        userActive: true,
        adminUnread: increment(1),
      })

      console.log("[v0] User sent message, incremented adminUnread")
      setNewMessage("")
    } catch (error) {
      console.error("[v0] Error sending message:", error)
      setError("Nie udało się wysłać wiadomości")
    } finally {
      setIsLoading(false)
    }
  }

  const handleTypingStart = async () => {
    if (!chatId) return

    try {
      await setDoc(
        doc(db, "chats", chatId),
        {
          userTyping: true,
          lastActivity: serverTimestamp(),
        },
        { merge: true },
      )
    } catch (error) {
      console.error("[v0] Error setting typing indicator:", error)
    }
  }

  const handleTypingStop = async () => {
    if (!chatId) return

    try {
      await setDoc(
        doc(db, "chats", chatId),
        {
          userTyping: false,
        },
        { merge: true },
      )
    } catch (error) {
      console.error("[v0] Error clearing typing indicator:", error)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNewMessage(e.target.value)

    // Handle typing indicators
    handleTypingStart()

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current)
    }

    typingTimeoutRef.current = setTimeout(() => {
      handleTypingStop()
    }, 2000)
  }

  const handleSubmitRating = async () => {
    if (!chatId || rating === 0) return

    try {
      await ChatUtils.saveRating(chatId, rating, feedback)

      if (typeof window !== "undefined") {
        const ratedKey = `${STORAGE_KEYS.CHAT_RATED}_${chatId}`
        localStorage.setItem(ratedKey, "true")
      }

      setHasRated(true)
      setShowRatingForm(false)
    } catch (error) {
      console.error("[v0] Error submitting rating:", error)
    }
  }

  const clearChatStorage = () => {
    if (typeof window !== "undefined") {
      Object.values(STORAGE_KEYS).forEach((key) => {
        localStorage.removeItem(key)
      })
      if (chatId) {
        localStorage.removeItem(`${STORAGE_KEYS.CHAT_RATED}_${chatId}`)
      }
    }
  }

  const startNewChat = () => {
    clearChatStorage()
    window.location.reload()
  }

  const cleanup = () => {
    if (messagesUnsubRef.current) {
      messagesUnsubRef.current()
    }
    if (chatUnsubRef.current) {
      chatUnsubRef.current()
    }
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current)
    }
  }

  useEffect(() => {
    if (isOpen && unreadCount > 0 && chatId) {
      console.log("[v0] Chat opened, resetting userUnread count")
      updateDoc(doc(db, "chats", chatId), {
        userUnread: 0,
      })
    }
  }, [isOpen, unreadCount, chatId])

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages])

  useImperativeHandle(ref, () => ({
    sendMessage,
    handleTypingStart,
    handleTypingStop,
    isLoading,
    chatStatus,
    unreadCount,
  }))

  const formatTime = (timestamp: any) => {
    if (!timestamp) return ""
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp)
    return date.toLocaleString("pl-PL", {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className="flex flex-col h-full">
      {unreadCount > 0 && !isOpen && (
        <div className="absolute top-2 right-2 z-50">
          <div className="bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center font-medium shadow-lg animate-pulse">
            {unreadCount > 9 ? "9+" : unreadCount}
          </div>
        </div>
      )}

      {/* Error display */}
      {error && (
        <div className="bg-red-50 border-l-4 border-red-400 p-3 mx-4 mt-2 rounded">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {/* Chat closed/deleted notice */}
      {(chatStatus === "closed" || chatStatus === "deleted") && (
        <div className="bg-orange-50 border-l-4 border-orange-400 p-3 mx-4 mt-2 rounded">
          <div className="flex items-center justify-between">
            <p className="text-sm text-orange-700">
              {chatStatus === "deleted" ? "Ten czat został usunięty" : "Czat został zamknięty"}
            </p>
            <button
              onClick={startNewChat}
              className="text-xs bg-orange-100 hover:bg-orange-200 text-orange-800 px-2 py-1 rounded"
            >
              Nowy czat
            </button>
          </div>
        </div>
      )}

      {/* User info form */}
      {showUserInfoForm && (
        <div className="absolute inset-0 bg-white/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-6 w-full max-w-sm">
            <div className="text-center mb-6">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-emerald-50 flex items-center justify-center">
                <UserIcon className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Witaj!</h3>
              <p className="text-sm text-gray-600">Podaj swoje imię, aby rozpocząć rozmowę z konsultantem</p>
            </div>

            <form onSubmit={handleUserInfoSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  value={formData.contact}
                  onChange={(e) => setFormData({ contact: e.target.value })}
                  className={`w-full px-4 py-3 border rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm bg-gray-50 transition-all ${
                    formError ? "border-red-300 bg-red-50" : "border-gray-200"
                  }`}
                  placeholder="Twoje imię"
                  autoFocus
                />
                {formError && <p className="text-xs text-red-500 mt-2">{formError}</p>}
              </div>

              <button
                type="submit"
                className="w-full px-5 py-3 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-2xl transition-all duration-200"
              >
                Rozpocznij czat
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Rating form */}
      {showRatingForm && !hasRated && (
        <div className="absolute inset-0 bg-white/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-6 w-full max-w-sm">
            <div className="text-center mb-6">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-emerald-50 flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Oceń rozmowę</h3>
              <p className="text-sm text-gray-600">Jak oceniasz jakość obsługi?</p>
            </div>

            <div className="flex justify-center gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className={`p-1 transition-all duration-200 hover:scale-110 ${
                    star <= rating ? "text-yellow-400" : "text-gray-300 hover:text-yellow-300"
                  }`}
                >
                  <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                </button>
              ))}
            </div>

            {rating > 0 && (
              <div className="text-center mb-3">
                <span className="text-sm font-medium text-gray-700">
                  {rating === 1 && "😞 Bardzo słabo"}
                  {rating === 2 && "😐 Słabo"}
                  {rating === 3 && "🙂 W porządku"}
                  {rating === 4 && "😊 Dobrze"}
                  {rating === 5 && "🤩 Świetnie!"}
                </span>
              </div>
            )}

            <div className="mb-4">
              <button
                type="button"
                onClick={() => setShowCommentField(!showCommentField)}
                className="flex items-center justify-center gap-2 w-full py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors"
              >
                <span>Dodaj komentarz (opcjonalnie)</span>
                <svg
                  className={`w-4 h-4 transition-transform ${showCommentField ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {showCommentField && (
                <div className="mt-2 animate-in slide-in-from-top-2 duration-200">
                  <textarea
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm bg-gray-50 transition-all resize-none"
                    placeholder="Podziel się swoimi uwagami..."
                    rows={3}
                  />
                </div>
              )}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setShowRatingForm(false)}
                className="flex-1 px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl transition-all duration-200"
              >
                Pomiń
              </button>
              <button
                type="button"
                onClick={handleSubmitRating}
                disabled={rating === 0}
                className="flex-1 px-4 py-2 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-300 disabled:cursor-not-allowed rounded-xl transition-all duration-200"
              >
                Wyślij
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Waiting for consultant message */}
      {userInfo && chatStatus === "waiting" && (
        <div className="bg-emerald-50/50 border border-emerald-100/50 rounded-xl p-3 mx-4 mt-2 mb-2">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-3 h-3 text-emerald-600" />
            <span className="text-xs font-medium text-emerald-700">Oczekiwanie na konsultanta</span>
          </div>
          <p className="text-xs text-emerald-600 mb-2 leading-relaxed">
            Opisz swoje potrzeby, a nasz specjalista wkrótce się z Tobą skontaktuje.
          </p>
          {onSwitchToAI && (
            <button
              onClick={onSwitchToAI}
              className="w-full px-3 py-1.5 text-xs font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-all duration-200 flex items-center justify-center gap-1.5"
            >
              <Bot className="w-3 h-3" />
              Przełącz na AI
            </button>
          )}
        </div>
      )}

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {userInfo &&
          messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.sender === "admin"
                  ? "justify-start"
                  : message.sender === "system"
                    ? "justify-center"
                    : "justify-end"
              }`}
            >
              {message.sender === "system" && (
                <div className="flex items-center justify-center gap-2 my-2">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 text-gray-600">
                    <div className="w-4 h-4 rounded-full bg-gray-400 flex items-center justify-center flex-shrink-0">
                      <Bot className="h-2.5 w-2.5 text-white" />
                    </div>
                    <span className="text-xs font-medium">{message.text}</span>
                    <span className="text-xs text-gray-500">{formatTime(message.createdAt)}</span>
                  </div>
                </div>
              )}

              {message.sender === "admin" && (
                <div className="flex items-start gap-2 max-w-xs">
                  <div className="w-6 h-6 rounded-full bg-emerald-600 flex items-center justify-center flex-shrink-0 mt-1">
                    <MessageCircle className="h-3 w-3 text-white" />
                  </div>
                  <div>
                    <div className="px-4 py-2 rounded-2xl bg-white text-gray-800 shadow-sm border">
                      <div className="text-xs text-emerald-600 font-medium mb-1">Konsultant</div>
                      <div className="text-sm break-words leading-relaxed">{message.text}</div>
                    </div>
                    <div className="text-xs text-gray-500 mt-1 ml-1">{formatTime(message.createdAt)}</div>
                  </div>
                </div>
              )}

              {message.sender === "user" && (
                <div className="flex items-start gap-2 max-w-xs">
                  <div>
                    <div className="px-4 py-2 rounded-2xl bg-emerald-600 text-white">
                      <div className="text-sm break-words leading-relaxed">{message.text}</div>
                    </div>
                    <div className="text-xs text-gray-400 mt-1 mr-1 text-right">{formatTime(message.createdAt)}</div>
                  </div>
                  <div className="w-6 h-6 rounded-full bg-gray-400 flex items-center justify-center flex-shrink-0 mt-1">
                    <User className="h-3 w-3 text-white" />
                  </div>
                </div>
              )}
            </div>
          ))}

        {adminTyping && (
          <div className="flex justify-start">
            <div className="flex items-center gap-2 px-3 py-2">
              <div className="w-6 h-6 rounded-full bg-emerald-600/10 flex items-center justify-center">
                <MessageCircle className="h-3 w-3 text-emerald-600" />
              </div>
              <div className="text-sm text-gray-500 italic">Konsultant pisze...</div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>
    </div>
  )
})

LiveChat.displayName = "LiveChat"

export default LiveChat
