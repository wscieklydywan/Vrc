"use client"
import { useEffect, useState, useRef } from "react"
import { db } from "@/lib/firebase"
import { collection, query, orderBy, onSnapshot, limit } from "firebase/firestore"
import { Bot, Clock, MessageCircle, Search, Filter, Trash2, Eye, User, BarChart3, ArrowLeft } from "lucide-react"
import { AIConversationUtils } from "@/lib/ai-conversation-utils"
import type { AIConversation, AIConversationWithMessages } from "@/lib/chat-types"

type StatusFilter = "all" | "active" | "ended"

interface AIConversationsPanelProps {
  onBackToLiveChat?: () => void
}

export default function AIConversationsPanel({ onBackToLiveChat }: AIConversationsPanelProps) {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [allConversations, setAllConversations] = useState<AIConversation[]>([])
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null)
  const [selectedConversation, setSelectedConversation] = useState<AIConversationWithMessages | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showConversationList, setShowConversationList] = useState(true)
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    ended: 0,
    todayCount: 0,
  })

  const conversationsUnsubRef = useRef<(() => void) | null>(null)

  // Load conversations and stats
  useEffect(() => {
    loadConversations()
    loadStats()

    return () => {
      if (conversationsUnsubRef.current) {
        conversationsUnsubRef.current()
      }
    }
  }, [])

  const loadConversations = () => {
    if (conversationsUnsubRef.current) {
      conversationsUnsubRef.current()
      conversationsUnsubRef.current = null
    }

    const conversationsQuery = query(collection(db, "ai_conversations"), orderBy("lastActivity", "desc"), limit(100))

    const conversationsUnsub = onSnapshot(
      conversationsQuery,
      (snapshot) => {
        const conversationsData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as AIConversation[]

        setAllConversations(conversationsData)
        console.log("[v0] AI conversations loaded:", conversationsData.length)
      },
      (error) => {
        console.error("[v0] Error loading AI conversations:", error)
        setError("Błąd ładowania rozmów AI: " + error.message)
      },
    )

    conversationsUnsubRef.current = conversationsUnsub
  }

  const loadStats = async () => {
    try {
      const stats = await AIConversationUtils.getConversationStats()
      setStats(stats)
    } catch (error) {
      console.error("[v0] Error loading AI conversation stats:", error)
    }
  }

  const handleConversationSelect = async (conversationId: string) => {
    setSelectedConversationId(conversationId)
    setShowConversationList(false)
    setIsLoading(true)
    setError(null)

    try {
      const conversationWithMessages = await AIConversationUtils.getConversationWithMessages(conversationId)
      setSelectedConversation(conversationWithMessages)
    } catch (error) {
      console.error("[v0] Error loading conversation details:", error)
      setError("Błąd ładowania szczegółów rozmowy")
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteConversation = async (conversationId: string) => {
    if (
      !confirm(
        "Czy na pewno chcesz usunąć tę rozmowę AI?\n\nTa akcja:\n• Całkowicie usuwa rozmowę z bazy danych\n• Usuwa wszystkie wiadomości\n• Jest nieodwracalna\n\nCzy kontynuować?",
      )
    ) {
      return
    }

    try {
      await AIConversationUtils.deleteConversation(conversationId)

      if (selectedConversationId === conversationId) {
        setSelectedConversationId(null)
        setSelectedConversation(null)
        setShowConversationList(true)
      }

      // Refresh stats
      loadStats()
    } catch (error) {
      console.error("[v0] Error deleting AI conversation:", error)
      setError("Błąd usuwania rozmowy AI: " + (error as Error).message)
    }
  }

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      loadConversations()
      return
    }

    try {
      setIsLoading(true)
      const searchResults = await AIConversationUtils.searchConversations(searchTerm.trim())
      setAllConversations(searchResults)
    } catch (error) {
      console.error("[v0] Error searching conversations:", error)
      setError("Błąd wyszukiwania rozmów")
    } finally {
      setIsLoading(false)
    }
  }

  const formatTime = (timestamp: any) => {
    if (!timestamp) return ""
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp)
    return date.toLocaleString("pl-PL", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getFilteredConversations = () => {
    if (statusFilter === "all") return allConversations
    return allConversations.filter((conv) => conv.status === statusFilter)
  }

  const getStatusCount = (status: StatusFilter) => {
    if (status === "all") return allConversations.length
    return allConversations.filter((conv) => conv.status === status).length
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 border border-green-200"
      case "ended":
        return "bg-gray-100 text-gray-800 border border-gray-200"
      default:
        return "bg-gray-100 text-gray-800 border border-gray-200"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "active":
        return "Aktywna"
      case "ended":
        return "Zakończona"
      default:
        return "Nieznana"
    }
  }

  const truncateContent = (content: string, maxLength = 100) => {
    if (content.length <= maxLength) return content
    return content.substring(0, maxLength) + "..."
  }

  return (
    <div className="h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Conversations List */}
      <div
        className={`${showConversationList ? "flex" : "hidden"} md:flex w-full md:w-1/3 bg-white border-r border-gray-200 flex-col`}
      >
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            {onBackToLiveChat && (
              <button
                onClick={onBackToLiveChat}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                title="Powrót do Live Chat"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </button>
            )}
            <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <Bot className="w-5 h-5" />
              Rozmowy AI
            </h2>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-2 mb-4">
            <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-800">Dzisiaj</span>
              </div>
              <div className="text-xl font-bold text-blue-900">{stats.todayCount}</div>
            </div>
            <div className="bg-green-50 p-3 rounded-lg border border-green-100">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-green-600" />
                <span className="text-sm font-medium text-green-800">Łącznie</span>
              </div>
              <div className="text-xl font-bold text-green-900">{stats.total}</div>
            </div>
          </div>

          {/* Search */}
          <div className="flex gap-2 mb-3">
            <div className="flex-1 relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                placeholder="Szukaj w rozmowach..."
                className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm"
              />
            </div>
            <button
              onClick={handleSearch}
              className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-2 mb-3">
            <Filter className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Filtruj rozmowy:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {(["all", "active", "ended"] as StatusFilter[]).map((filter) => (
              <button
                key={filter}
                onClick={() => setStatusFilter(filter)}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-2 ${
                  statusFilter === filter
                    ? "bg-blue-100 text-blue-700 border border-blue-200"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200 border border-gray-200"
                }`}
              >
                <span>
                  {filter === "all" && "Wszystkie"}
                  {filter === "active" && "Aktywne"}
                  {filter === "ended" && "Zakończone"}
                </span>
                <span className="text-xs bg-white px-2 py-1 rounded-full border">{getStatusCount(filter)}</span>
              </button>
            ))}
          </div>
        </div>

        {error && !selectedConversationId && (
          <div className="mx-4 mt-2 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        <div className="flex-1 overflow-y-auto">
          {getFilteredConversations().length === 0 ? (
            <div className="p-4 text-center text-gray-500">
              <Bot className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">
                {statusFilter === "all" ? "Brak rozmów AI" : `Brak rozmów w kategorii "${getStatusText(statusFilter)}"`}
              </p>
            </div>
          ) : (
            getFilteredConversations().map((conversation) => (
              <div
                key={conversation.id}
                className={`group relative p-4 cursor-pointer border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                  selectedConversationId === conversation.id ? "bg-blue-50 border-blue-200" : ""
                }`}
                onClick={() => handleConversationSelect(conversation.id)}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-gray-800">AI #{conversation.id.slice(0, 8)}</span>
                    <span
                      className={`px-2 py-1 text-xs rounded-full font-medium ${getStatusBadge(conversation.status)}`}
                    >
                      {getStatusText(conversation.status)}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500">{conversation.messageCount} wiadomości</span>
                </div>

                {conversation.userInfo?.contact && (
                  <div className="mb-2">
                    <span className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded-full">
                      👤 {conversation.userInfo.contact}
                    </span>
                  </div>
                )}

                {conversation.searchableContent && (
                  <div className="mb-2">
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {truncateContent(conversation.searchableContent)}
                    </p>
                  </div>
                )}

                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <Clock className="w-3 h-3" />
                  {formatTime(conversation.lastActivity)}
                </div>

                {/* Action buttons */}
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      handleConversationSelect(conversation.id)
                    }}
                    className="px-2 py-1 text-xs font-medium rounded bg-blue-600 hover:bg-blue-700 text-white transition-colors"
                    title="Zobacz rozmowę"
                  >
                    <Eye className="w-3 h-3" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      handleDeleteConversation(conversation.id)
                    }}
                    className="px-2 py-1 text-xs font-medium rounded bg-red-600 hover:bg-red-700 text-white transition-colors"
                    title="Usuń rozmowę"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Conversation Details */}
      <div className={`${!showConversationList ? "flex" : "hidden"} md:flex flex-1 flex-col`}>
        {selectedConversation ? (
          <>
            {/* Header */}
            <div className="p-4 bg-white border-b border-gray-200">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setSelectedConversationId(null)
                      setSelectedConversation(null)
                      setShowConversationList(true)
                    }}
                    className="md:hidden p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-semibold text-gray-900">Rozmowa AI</h3>
                    <span className="text-sm font-mono text-gray-600 bg-gray-100 px-2 py-1 rounded">
                      #{selectedConversation.id.slice(0, 8)}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => handleDeleteConversation(selectedConversation.id)}
                  className="px-3 py-1.5 text-sm font-medium bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                  title="Usuń rozmowę"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Conversation Info */}
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <span
                    className={`px-2.5 py-1 text-xs font-medium rounded-full ${getStatusBadge(selectedConversation.status)}`}
                  >
                    {getStatusText(selectedConversation.status)}
                  </span>
                  {selectedConversation.userInfo?.contact && (
                    <div className="flex items-center gap-1.5 text-gray-600">
                      <User className="w-3.5 h-3.5" />
                      <span className="text-sm">{selectedConversation.userInfo.contact}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1.5 text-gray-600">
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span className="text-sm">{selectedConversation.messageCount} wiadomości</span>
                  </div>
                </div>
                <div className="text-xs text-gray-500">Utworzona: {formatTime(selectedConversation.createdAt)}</div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {isLoading ? (
                <div className="text-center py-8 text-gray-500">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
                  <p className="text-sm">Ładowanie rozmowy...</p>
                </div>
              ) : selectedConversation.messages.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <MessageCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">Brak wiadomości w tej rozmowie</p>
                </div>
              ) : (
                selectedConversation.messages.map((message) => (
                  <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                    <div className="max-w-xs lg:max-w-md">
                      {message.role === "assistant" && !message.isError && (
                        <div className="text-xs text-blue-600 font-medium mb-1 text-left">AI Asystent</div>
                      )}
                      {message.role === "user" && (
                        <div className="text-xs text-green-600 font-medium mb-1 text-right">Użytkownik</div>
                      )}
                      <div
                        className={`px-4 py-2 rounded-2xl ${
                          message.role === "user"
                            ? "bg-blue-600 text-white"
                            : message.role === "system"
                              ? message.isError
                                ? "bg-red-50 border border-red-100 text-red-700"
                                : "bg-gray-100 border border-gray-200 text-gray-700"
                              : "bg-white text-gray-800 shadow-sm border border-gray-200"
                        }`}
                      >
                        <div className="text-sm break-words leading-relaxed">
                          {message.isError && <span className="text-red-600">⚠️ </span>}
                          {message.content}
                        </div>
                        <div className="text-xs opacity-70 mt-1">{formatTime(message.timestamp)}</div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <div className="text-center text-gray-500 p-4">
              <Bot className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium mb-2">Wybierz rozmowę AI</p>
              <p className="text-sm">Kliknij na rozmowę z listy, aby zobaczyć szczegóły</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
