"use client"

import type React from "react"
import { useEffect, useState, useRef } from "react"
import { db } from "@/lib/firebase"
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  doc,
  addDoc,
  serverTimestamp,
  limit,
  setDoc,
  updateDoc,
  increment,
  deleteDoc,
  getDocs,
} from "firebase/firestore"
import { MessageCircle, ArrowLeft, Filter, Bot, User, Smile, Paperclip, ClipboardList, Mail } from "lucide-react"
import { ChatUtils } from "@/lib/chat-utils"
import type { ChatWithId, MessageWithId } from "@/lib/chat-types"
import AIConversationsPanel from "./ai-conversations-panel"
import { SurveysAdminPanel } from "./surveys-admin-panel"
import ContactFormsPanel from "./contact-forms-panel"
import { useKeyboardOffset } from "@/hooks/use-keyboard-offset"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState<"live-chats" | "ai-conversations" | "surveys" | "contact-forms">(
    "live-chats",
  )

  const [statusFilter, setStatusFilter] = useState<"all" | "waiting" | "active" | "closed">("all")
  const [allChats, setAllChats] = useState<ChatWithId[]>([])
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null)
  const [messages, setMessages] = useState<MessageWithId[]>([])
  const [reply, setReply] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [userTyping, setUserTyping] = useState(false)
  const [showChatList, setShowChatList] = useState(true)
  const [emojiOpen, setEmojiOpen] = useState(false)

  const chatsUnsubRef = useRef<(() => void) | null>(null)
  const messagesUnsubRef = useRef<(() => void) | null>(null)
  const chatStatusUnsubRef = useRef<(() => void) | null>(null)
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const keyboardOffset = useKeyboardOffset()
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  useEffect(() => {
    if (chatsUnsubRef.current) {
      chatsUnsubRef.current()
      chatsUnsubRef.current = null
    }

    const chatsQuery = query(collection(db, "chats"), orderBy("lastActivity", "desc"), limit(100))

    const chatsUnsub = onSnapshot(
      chatsQuery,
      (snapshot) => {
        const chatsData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as ChatWithId[]

        setAllChats(chatsData)
        console.log("[v0] Admin: Updated all chats:", chatsData.length)
      },
      (error) => {
        console.error("[v0] Admin: Error loading chats:", error)
      },
    )
    chatsUnsubRef.current = chatsUnsub

    return () => {
      if (chatsUnsubRef.current) chatsUnsubRef.current()
    }
  }, [])

  useEffect(() => {
    if (messagesUnsubRef.current) {
      messagesUnsubRef.current()
      messagesUnsubRef.current = null
    }

    if (!selectedChatId) {
      setMessages([])
      setUserTyping(false)
      return
    }

    const messagesQuery = query(
      collection(db, "chats", selectedChatId, "messages"),
      orderBy("createdAt", "asc"),
      limit(50),
    )

    const messagesUnsub = onSnapshot(
      messagesQuery,
      (snapshot) => {
        const messagesData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as MessageWithId[]

        setMessages(messagesData)
        setError(null)
      },
      (error) => {
        console.error("[v0] Admin: Error loading messages:", error)
        setError("Błąd ładowania wiadomości: " + error.message)
      },
    )

    messagesUnsubRef.current = messagesUnsub

    return () => {
      if (messagesUnsubRef.current) {
        messagesUnsubRef.current()
        messagesUnsubRef.current = null
      }
    }
  }, [selectedChatId])

  useEffect(() => {
    if (chatStatusUnsubRef.current) {
      chatStatusUnsubRef.current()
      chatStatusUnsubRef.current = null
    }

    if (!selectedChatId) {
      setUserTyping(false)
      return
    }

    const chatStatusUnsub = onSnapshot(doc(db, "chats", selectedChatId), (doc) => {
      if (doc.exists()) {
        const chatData = doc.data()
        setUserTyping(chatData.userTyping || false)
      }
    })

    chatStatusUnsubRef.current = chatStatusUnsub

    return () => {
      if (chatStatusUnsubRef.current) {
        chatStatusUnsubRef.current()
        chatStatusUnsubRef.current = null
      }
    }
  }, [selectedChatId])

  const handleChatSelect = async (chatId: string) => {
    setSelectedChatId(chatId)
    setShowChatList(false)

    console.log("[v0] Admin: Chat selected, resetting adminUnread count")
    await updateDoc(doc(db, "chats", chatId), {
      adminUnread: 0,
    })

    const selectedChat = allChats.find((c) => c.id === chatId)
    if (selectedChat && selectedChat.status === "waiting") {
      try {
        try {
          await deleteDoc(doc(db, "chats", chatId, "messages", "waiting_message"))
          console.log("[v0] Admin: Removed waiting message")
        } catch (error) {
          console.log("[v0] Admin: Waiting message not found or already removed")
        }

        await updateDoc(doc(db, "chats", chatId), {
          status: "active",
          operatorId: "admin",
          operatorJoinedAt: serverTimestamp(),
        })

        await addDoc(collection(db, "chats", chatId, "messages"), {
          text: "Konsultant dołączył do rozmowy!",
          sender: "system",
          createdAt: serverTimestamp(),
        })
      } catch (error) {
        console.error("[v0] Admin: Error activating chat:", error)
      }
    }
  }

  const sendReply = async () => {
    if (!reply.trim() || !selectedChatId || isLoading) return

    setIsLoading(true)
    setError(null)

    try {
      await addDoc(collection(db, "chats", selectedChatId, "messages"), {
        text: reply.trim(),
        sender: "admin",
        createdAt: serverTimestamp(),
      })

      await updateDoc(doc(db, "chats", selectedChatId), {
        lastActivity: serverTimestamp(),
        userUnread: increment(1),
      })

      console.log("[v0] Admin sent message, incremented userUnread")
      setReply("")
    } catch (error: any) {
      console.error("[v0] Admin: Error sending reply:", error)
      setError("Błąd wysyłania odpowiedzi: " + error.message)
    } finally {
      setIsLoading(false)
    }
  }

  const handleTypingStart = async () => {
    if (!selectedChatId) return

    try {
      await setDoc(
        doc(db, "chats", selectedChatId),
        {
          adminTyping: true,
          lastActivity: serverTimestamp(),
        },
        { merge: true },
      )
    } catch (error) {
      console.error("[v0] Admin: Error setting typing indicator:", error)
    }
  }

  const handleTypingStop = async () => {
    if (!selectedChatId) return

    try {
      await setDoc(
        doc(db, "chats", selectedChatId),
        {
          adminTyping: false,
        },
        { merge: true },
      )
    } catch (error) {
      console.error("[v0] Admin: Error clearing typing indicator:", error)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setReply(e.target.value)

    // Auto-resize textarea
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`
    }

    handleTypingStart()

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current)
    }

    typingTimeoutRef.current = setTimeout(() => {
      handleTypingStop()
    }, 3000)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendReply()
    }
  }

  const insertAtCursor = (emoji: string) => {
    if (!textareaRef.current) return
    const start = textareaRef.current.selectionStart
    const end = textareaRef.current.selectionEnd
    const newValue = reply.substring(0, start) + emoji + reply.substring(end)
    setReply(newValue)
    setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + emoji.length
        textareaRef.current.focus()
      }
    }, 0)
  }

  const closeChat = async (chatId: string) => {
    if (!confirm("Czy na pewno chcesz zamknąć ten czat? Użytkownik nie będzie mógł już wysyłać wiadomości.")) {
      return
    }

    try {
      await ChatUtils.closeChat(chatId, "admin")

      if (selectedChatId === chatId) {
        setSelectedChatId(null)
        setShowChatList(true)
      }
    } catch (error: any) {
      console.error("[v0] Admin: Error closing chat:", error)
      setError("Błąd zamykania czatu: " + error.message)
    }
  }

  const deleteChat = async (chatId: string) => {
    if (!confirm("Czy na pewno chcesz usunąć ten czat? Użytkownik zostanie automatycznie zresetowany.")) {
      return
    }

    console.log("[v0] Admin: Delete button clicked for chat:", chatId)

    try {
      // First, mark chat as deleted (this triggers automatic reset on user side)
      await updateDoc(doc(db, "chats", chatId), {
        status: "deleted",
        deletedAt: serverTimestamp(),
      })
      console.log("[v0] Admin: Chat marked as deleted, user will auto-reset")

      // Wait a moment for user to receive the status change
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Now delete all messages
      const messagesSnapshot = await getDocs(collection(db, "chats", chatId, "messages"))
      const deletePromises = messagesSnapshot.docs.map((doc) => deleteDoc(doc.ref))
      await Promise.all(deletePromises)
      console.log("[v0] Admin: Deleted all messages")

      // Finally, delete the chat document
      await deleteDoc(doc(db, "chats", chatId))
      console.log("[v0] Admin: Chat document deleted from database")

      // Clear admin view
      if (selectedChatId === chatId) {
        setSelectedChatId(null)
        setShowChatList(true)
      }
    } catch (error: any) {
      console.error("[v0] Admin: Error deleting chat:", error)
      setError("Błąd usuwania czatu: " + error.message)
    }
  }

  const formatTime = (timestamp: any) => {
    if (!timestamp) return ""
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp)
    return date.toLocaleString("pl-PL", {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getStatusCount = (status: "all" | "waiting" | "active" | "closed") => {
    if (status === "all") return allChats.filter((chat) => chat.status !== "deleted").length
    return allChats.filter((chat) => chat.status === status).length
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "waiting":
        return "bg-yellow-100 text-yellow-800 border border-yellow-200"
      case "active":
        return "bg-green-100 text-green-800 border border-green-200"
      case "closed":
        return "bg-gray-100 text-gray-800 border border-gray-200"
      default:
        return "bg-gray-100 text-gray-800 border border-gray-200"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "waiting":
        return "Oczekujący"
      case "active":
        return "Aktywny"
      case "closed":
        return "Zamknięty"
      default:
        return "Nieznany"
    }
  }

  const totalUnreadCount = allChats
    .filter((chat) => chat.status !== "closed" && chat.status !== "ended" && chat.status !== "deleted")
    .reduce((total, chat) => total + (chat.adminUnread || 0), 0)
  const selectedChat = allChats.find((c) => c.id === selectedChatId)

  const isFormChat = (chat: ChatWithId) => {
    return chat.source === "contact-form" || chat.source === "contact-section"
  }

  useEffect(() => {
    return () => {
      if (chatsUnsubRef.current) chatsUnsubRef.current()
      if (messagesUnsubRef.current) messagesUnsubRef.current()
      if (chatStatusUnsubRef.current) chatStatusUnsubRef.current()
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current)
    }
  }, [])

  if (activeTab === "surveys") {
    return (
      <div className="h-full bg-gradient-to-br from-neutral-900 to-neutral-950 p-4 sm:p-6 overflow-auto">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6">
            <button
              onClick={() => setActiveTab("live-chats")}
              className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Powrót do Live Chat
            </button>
          </div>
          <SurveysAdminPanel />
        </div>
      </div>
    )
  }

  if (activeTab === "ai-conversations") {
    return <AIConversationsPanel onBackToLiveChat={() => setActiveTab("live-chats")} />
  }

  if (activeTab === "contact-forms") {
    return <ContactFormsPanel onBack={() => setActiveTab("live-chats")} />
  }

  return (
    <div className="h-screen bg-[#1a1a1a] flex flex-col overflow-hidden">
      {/* Chat list sidebar */}
      <div
        className={`${showChatList ? "flex" : "hidden"} md:flex w-full md:w-80 bg-[#252525] border-r border-white/10 flex-col`}
      >
        <div className="p-4 border-b border-white/5">
          <div className="flex items-center gap-2 mb-4 flex-wrap">
            <button
              onClick={() => setActiveTab("live-chats")}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === "live-chats"
                  ? "bg-emerald-100 text-emerald-700 border border-emerald-200"
                  : "text-gray-400 hover:text-gray-600 hover:bg-white/10"
              }`}
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              Live Chat
              {totalUnreadCount > 0 && (
                <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full animate-pulse">
                  {totalUnreadCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab("ai-conversations")}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === "ai-conversations"
                  ? "bg-blue-100 text-blue-700 border border-blue-200"
                  : "text-gray-400 hover:text-gray-600 hover:bg-white/10"
              }`}
            >
              <Bot className="w-4 h-4 text-blue-400" />
              Rozmowy AI
            </button>
            <button
              onClick={() => setActiveTab("surveys")}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === "surveys"
                  ? "bg-amber-100 text-amber-700 border border-amber-200"
                  : "text-gray-400 hover:text-gray-600 hover:bg-white/10"
              }`}
            >
              <ClipboardList className="w-4 h-4 text-amber-400" />
              Ankiety
            </button>
            <button
              onClick={() => setActiveTab("contact-forms")}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === "contact-forms"
                  ? "bg-purple-100 text-purple-700 border border-purple-200"
                  : "text-gray-400 hover:text-gray-600 hover:bg-white/10"
              }`}
            >
              <Mail className="w-4 h-4 text-purple-400" />
              Formularze
            </button>
          </div>

          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-emerald-400" />
            Panel Admina - Live Chat
            {totalUnreadCount > 0 && (
              <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full animate-pulse">
                {totalUnreadCount}
              </span>
            )}
          </h2>
        </div>

        <div className="p-4 border-b border-white/5">
          <div className="flex items-center gap-2 mb-3">
            <Filter className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-400">Filtruj czaty:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {(["all", "waiting", "active", "closed"] as ("all" | "waiting" | "active" | "closed")[]).map((filter) => (
              <button
                key={filter}
                onClick={() => setStatusFilter(filter)}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-2 ${
                  statusFilter === filter
                    ? "bg-emerald-100 text-emerald-700 border border-emerald-200"
                    : "bg-white/10 text-gray-400 hover:bg-white/5 border border-white/5"
                }`}
              >
                <span>
                  {filter === "all" && "Wszystkie"}
                  {filter === "waiting" && "Oczekujące"}
                  {filter === "active" && "Aktywne"}
                  {filter === "closed" && "Zamknięte"}
                </span>
                <span className="text-xs bg-white px-2 py-1 rounded-full border border-white/5">
                  {getStatusCount(filter)}
                </span>
              </button>
            ))}
          </div>
        </div>

        {error && !selectedChatId && (
          <div className="mx-4 mt-2 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        <div className="flex-1 overflow-y-auto">
          {allChats.filter((chat) => chat.status !== "deleted").length === 0 ? (
            <div className="p-4 text-center text-gray-500">
              <MessageCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">
                {statusFilter === "all" ? "Brak czatów" : `Brak czatów w kategorii "${getStatusText(statusFilter)}"`}
              </p>
            </div>
          ) : (
            allChats
              .filter((chat) => chat.status !== "deleted")
              .map((chat) => {
                const unreadCount = chat.adminUnread || 0
                const isSelected = selectedChatId === chat.id
                const isForm = isFormChat(chat)
                const contactInfo = chat.userInfo?.contact || "Brak kontaktu"
                const email = (chat.userInfo as any)?.email || null

                return (
                  <div
                    key={chat.id}
                    onClick={() => handleChatSelect(chat.id)}
                    className={`p-4 border-b border-white/5 cursor-pointer transition-colors ${
                      isSelected ? "bg-white/10" : "hover:bg-white/5"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {isForm ? (
                          <>
                            <ClipboardList className="w-4 h-4 text-purple-400" />
                            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-purple-500/20 text-purple-300">
                              FORMULARZ
                            </span>
                          </>
                        ) : (
                          <>
                            <MessageCircle className="w-4 h-4 text-emerald-400" />
                          </>
                        )}
                        {chat.status === "waiting" && !isForm && (
                          <span className="text-xs font-semibold px-2 py-0.5 rounded bg-orange-500/20 text-orange-300">
                            WAITING
                          </span>
                        )}
                        {chat.status === "active" && (
                          <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                            ACTIVE
                          </span>
                        )}
                        {chat.status === "closed" && (
                          <span className="text-xs font-semibold px-2 py-0.5 rounded bg-gray-500/20 text-gray-400">
                            CLOSED
                          </span>
                        )}
                      </div>
                      {unreadCount > 0 && (
                        <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full animate-pulse">
                          {unreadCount}
                        </span>
                      )}
                    </div>
                    <div className="text-sm font-medium text-white mb-1">{contactInfo}</div>
                    {email && <div className="text-xs text-gray-400 mb-1">{email}</div>}
                    <div className="text-xs text-gray-400">
                      {chat.lastActivity?.toDate?.()?.toLocaleString("pl-PL") || "Brak daty"}
                    </div>
                    {isForm && (chat.category || chat.service) && (
                      <div className="text-xs text-purple-400 mt-1">
                        {chat.category && `Kategoria: ${chat.category}`}
                        {chat.service && `Usługa: ${chat.service}`}
                      </div>
                    )}
                    <div className="flex gap-2 mt-2">
                      {(chat.status === "waiting" ||
                        chat.status === "active" ||
                        chat.status === "unknown" ||
                        chat.status === undefined) && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            closeChat(chat.id)
                          }}
                          className="px-2 py-1 text-xs font-medium rounded bg-gray-700 hover:bg-gray-800 text-white transition-colors"
                          title="Zamknij czat"
                        >
                          Zamknij
                        </button>
                      )}
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          deleteChat(chat.id)
                        }}
                        className="px-2 py-1 text-xs font-medium rounded bg-red-700 hover:bg-red-800 text-white transition-colors"
                        title="Usuń czat"
                      >
                        Usuń
                      </button>
                    </div>
                  </div>
                )
              })
          )}
        </div>
      </div>

      <div className={`${!showChatList ? "flex" : "hidden"} md:flex flex-1 flex-col overflow-hidden`}>
        {selectedChatId && selectedChat ? (
          <>
            {/* Header */}
            <div className="bg-[#252525] border-b border-white/10 p-3 md:p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setSelectedChatId(null)
                      setShowChatList(true)
                    }}
                    className="md:hidden p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4 text-white" />
                  </button>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg md:text-xl font-semibold text-white">Chat</h3>
                    <span className="text-sm md:text-base font-mono text-gray-400 bg-white/10 px-2 py-1 rounded">
                      #{selectedChatId.slice(0, 8)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {(selectedChat.status === "waiting" ||
                    selectedChat.status === "active" ||
                    selectedChat.status === "unknown" ||
                    selectedChat.status === undefined) && (
                    <button
                      onClick={() => closeChat(selectedChatId)}
                      className="px-3 py-1.5 text-sm font-medium bg-gray-700 hover:bg-gray-800 text-white rounded-lg transition-colors"
                      title="Zamknij czat"
                    >
                      Zamknij
                    </button>
                  )}
                  <button
                    onClick={() => deleteChat(selectedChatId)}
                    className="px-3 py-1.5 text-sm font-medium bg-red-700 hover:bg-red-800 text-white rounded-lg transition-colors"
                    title="Usuń czat"
                  >
                    Usuń
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span
                  className={`px-2.5 py-1 text-xs font-semibold rounded-full ${getStatusBadge(selectedChat.status)}`}
                >
                  {getStatusText(selectedChat.status)}
                </span>
                {selectedChat.userInfo?.contact && (
                  <div className="flex items-center gap-1.5 text-gray-400">
                    <User className="w-3.5 h-3.5 text-white" />
                    <span className="text-sm text-white">{selectedChat.userInfo.contact}</span>
                  </div>
                )}
                {selectedChat.rating && (
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-yellow-50 rounded-full border border-yellow-200">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <svg
                          key={star}
                          className={`w-4 h-4 ${star <= selectedChat.rating ? "text-yellow-400" : "text-gray-300"} fill-current`}
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-sm font-medium text-yellow-700">{selectedChat.rating}/5</span>
                    {selectedChat.feedback && (
                      <span className="text-xs text-yellow-600" title={selectedChat.feedback}>
                        💬
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Messages */}
            <div
              className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#1a1a1a]"
              style={{
                paddingBottom: isMobile && keyboardOffset > 0 ? `${keyboardOffset + 16}px` : "16px",
              }}
            >
              {messages.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <MessageCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">Brak wiadomości w tym czacie</p>
                </div>
              ) : (
                messages.map((message) => {
                  if (message.isAiContextHeader) {
                    return (
                      <div key={message.id} className="flex justify-center my-4">
                        <div className="bg-gray-100 border border-gray-300 rounded-lg px-4 py-2">
                          <div className="flex items-center justify-center gap-2 text-gray-600">
                            <Bot className="w-4 h-4" />
                            <span className="text-xs font-medium">{message.text}</span>
                          </div>
                        </div>
                      </div>
                    )
                  }

                  if (message.isAiContext) {
                    const isUser = message.aiRole === "user"
                    return (
                      <div key={message.id} className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
                        <div className="max-w-xs lg:max-w-md">
                          <div
                            className={`text-xs font-medium mb-1 flex items-center gap-1 ${isUser ? "justify-end text-gray-500" : "justify-start text-gray-500"}`}
                          >
                            {isUser ? (
                              <span>Użytkownik</span>
                            ) : (
                              <>
                                <Bot className="w-3 h-3" />
                                <span>AI Asystent</span>
                              </>
                            )}
                          </div>
                          <div
                            className={`px-4 py-2 rounded-2xl ${
                              isUser
                                ? "bg-white text-gray-800 shadow-sm border border-gray-200"
                                : "bg-gray-100 text-gray-700 border border-gray-200"
                            }`}
                          >
                            <div className="text-sm break-words leading-relaxed opacity-75">{message.text}</div>
                          </div>
                        </div>
                      </div>
                    )
                  }

                  if (message.isAiContextFooter) {
                    return (
                      <div key={message.id} className="flex justify-center items-center pt-4 pb-4 gap-3">
                        <div className="flex-1 h-px bg-gray-300"></div>
                        <div className="text-xs text-gray-400 font-medium whitespace-nowrap">{message.text}</div>
                        <div className="flex-1 h-px bg-gray-300"></div>
                      </div>
                    )
                  }

                  // Regular message display
                  return (
                    <div
                      key={message.id}
                      className={`flex ${
                        message.sender === "admin"
                          ? "justify-end"
                          : message.sender === "system"
                            ? "justify-center"
                            : "justify-start"
                      }`}
                    >
                      <div className={message.sender === "system" ? "max-w-xs" : "max-w-xs"}>
                        {message.sender === "admin" && (
                          <div className="text-xs text-emerald-600 font-medium mb-1 text-right">Konsultant</div>
                        )}
                        {message.sender === "user" && (
                          <div className="text-xs text-blue-600 font-medium mb-1 text-left">Użytkownik</div>
                        )}
                        <div
                          className={`${
                            message.sender === "admin"
                              ? "px-4 py-2 rounded-2xl bg-emerald-600 text-white"
                              : message.sender === "system"
                                ? "px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-600"
                                : "px-4 py-2 rounded-2xl bg-white text-gray-800 shadow-sm border"
                          }`}
                        >
                          <div
                            className={`break-words leading-relaxed ${message.sender === "system" ? "text-xs text-center" : "text-sm"}`}
                          >
                            {message.text}
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })
              )}
            </div>

            {/* Input */}
            <div
              className="bg-[#252525] border-t border-white/10 p-3 sm:p-4"
              style={{
                position: isMobile && keyboardOffset > 0 ? "fixed" : "relative",
                bottom: isMobile && keyboardOffset > 0 ? `${keyboardOffset}px` : "auto",
                left: isMobile && keyboardOffset > 0 ? "0" : "auto",
                right: isMobile && keyboardOffset > 0 ? "0" : "auto",
                zIndex: isMobile && keyboardOffset > 0 ? 1000 : "auto",
                paddingBottom:
                  isMobile && keyboardOffset === 0 ? "calc(0.75rem + env(safe-area-inset-bottom))" : undefined,
              }}
            >
              {selectedChat.status === "closed" || selectedChat.status === "deleted" ? (
                <div className="text-center py-4 text-gray-500">
                  <p className="text-sm">
                    {selectedChat.status === "deleted" ? "Ten czat został usunięty" : "Ten czat został zamknięty"}
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    sendReply()
                  }}
                  className="relative"
                >
                  <div className="flex items-center gap-2 bg-white/10 rounded-2xl border border-white/5 focus-within:border-white/10 px-3 py-1.5 sm:py-2">
                    <div className="flex items-center gap-1">
                      <Popover open={emojiOpen} onOpenChange={setEmojiOpen}>
                        <PopoverTrigger asChild>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6 text-gray-400 hover:text-gray-600 hover:bg-transparent p-0"
                          >
                            <Smile className="h-4 w-4 text-white" />
                            <span className="sr-only">Wstaw emotkę</span>
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-60 p-2 bg-[#252525] border border-white/10">
                          <div className="grid grid-cols-6 gap-1">
                            {["🙂", "😉", "👍", "🚀", "✨", "✅", "📈", "🧩", "💬", "📣", "🛠️", "💡"].map((e) => (
                              <button
                                key={e}
                                type="button"
                                className="text-xl p-1 rounded hover:bg-white/10"
                                onClick={() => {
                                  insertAtCursor(e)
                                  setEmojiOpen(false)
                                }}
                                aria-label={`Wstaw ${e}`}
                              >
                                {e}
                              </button>
                            ))}
                          </div>
                        </PopoverContent>
                      </Popover>

                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 text-gray-400 hover:text-gray-600 hover:bg-transparent p-0"
                      >
                        <Paperclip className="h-4 w-4 text-white" />
                        <span className="sr-only">Załącz plik</span>
                      </Button>
                    </div>

                    <textarea
                      ref={textareaRef}
                      value={reply}
                      onChange={handleInputChange}
                      onKeyDown={handleKeyDown}
                      placeholder="Napisz odpowiedź..."
                      className="flex-1 resize-none bg-transparent text-sm placeholder-gray-500 focus:outline-none max-h-16 sm:max-h-20 leading-tight sm:leading-5 text-white"
                      rows={1}
                      disabled={isLoading}
                    />
                    <button
                      type="submit"
                      disabled={!reply.trim() || isLoading}
                      className="h-6 w-6 rounded-full flex items-center justify-center flex-shrink-0 transition-colors bg-gray-800 hover:bg-black disabled:bg-gray-300 disabled:cursor-not-allowed"
                    >
                      {isLoading ? (
                        <div className="animate-spin rounded-full h-3 w-3 border border-white border-t-transparent" />
                      ) : (
                        <svg className="h-3 w-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 10l7-7m0 0l7 7m-7-7v18"
                          />
                        </svg>
                      )}
                      <span className="sr-only">Wyślij wiadomość</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-[#1a1a1a]">
            <div className="text-center text-gray-500 p-4">
              <MessageCircle className="w-12 h-12 mx-auto mb-4 opacity-50 text-white" />
              <p className="text-lg font-medium mb-2 text-white">Wybierz czat</p>
              <p className="text-sm text-white">Kliknij na czat z listy, aby rozpocząć rozmowę</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
