"use client"

import type React from "react"

import type { ReactNode } from "react"
import { useState, useRef, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  MessageSquare,
  X,
  Smile,
  Paperclip,
  Bot,
  Phone,
  Mail,
  Plus,
  Minus,
  TrendingUp,
  Globe,
  Share2,
  Palette,
  Code,
  Printer,
  MessageCircle,
  RefreshCw,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip"
import { useMobile } from "@/hooks/use-mobile"
import { useKeyboardOffset } from "@/hooks/use-keyboard-offset"
import { db } from "@/lib/firebase"
import {
  doc,
  addDoc,
  collection,
  serverTimestamp,
  onSnapshot,
  query,
  orderBy,
  limit,
  updateDoc,
  increment,
  getDoc, // Import getDoc for session restoration
} from "firebase/firestore"
import { ChatUtils } from "@/lib/chat-utils"
import type { ChatWithId, MessageWithId } from "@/lib/chat-types"
import { AIConversationUtils } from "@/lib/ai-conversation-utils"
import { RatingDrawer } from "@/components/rating-drawer" // Import the new RatingDrawer component

interface Message {
  id: string
  content: string
  role: "user" | "assistant" | "system"
  timestamp?: Date // Dodane pole timestamp
  isError?: boolean // Dodane pole do oznaczania błędów
  showRating?: boolean // Dodane pole do wyświetlania formularza oceny
  showReconnect?: boolean // Dodane pole do wyświetlania przycisku ponownego połączenia
  isSystemMessage?: boolean // Dodane pole do oznaczania wiadomości systemowych
  isNameForm?: boolean // Dodane pole do oznaczania formularza imienia
  isConsultant?: boolean // Dodane pole do oznaczania wiadomości od konsultanta
  isNew?: boolean // Dodane pole do animacji pisania dla nowych wiadomości
  isStreaming?: boolean // Dodane pole do symulacji streaming dla wiadomości AI
  displayedContent?: string // Treść wyświetlana podczas streaming
}

// Markdown (basic)
function parseMarkdown(text: string): ReactNode {
  const parts = text.split(/(\*\*.*?\*\*|\*.*?\*|_.*?_)/g)
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      const content = part.slice(2, -2)
      return (
        <strong key={index} className="font-semibold">
          {content}
        </strong>
      )
    }
    if (
      (part.startsWith("*") && part.endsWith("*") && !part.startsWith("**")) ||
      (part.startsWith("_") && part.endsWith("_"))
    ) {
      const content = part.slice(1, -1)
      return (
        <em key={index} className="italic">
          {content}
        </em>
      )
    }
    return part
  })
}

// Tokens → buttons
function parseContactInfo(text: string): ReactNode {
  const parts = text.split(/(\[(?:PHONE|EMAIL|WHATSAPP|LINK):[^\]]+\])/g)

  return parts.map((part, index) => {
    const phoneMatch = part.match(/\[PHONE:(\+?\d+)\]/)
    const emailMatch = part.match(/\[EMAIL:([^\]]+)\]/)
    const whatsappMatch = part.match(/\[WHATSAPP:(\+?\d+)\]/)
    const linkMatch = part.match(/\[LINK:([^\]]+)\]/)

    if (phoneMatch) {
      const phoneNumber = phoneMatch[1]
      return (
        <button
          key={index}
          onClick={() => window.open(`tel:${phoneNumber}`, "_blank")}
          className="inline-flex items-center gap-1 px-2 py-1 mx-1 text-xs bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-md transition-colors"
        >
          <Phone size={12} />
          {phoneNumber}
        </button>
      )
    }

    if (emailMatch) {
      const email = emailMatch[1]
      return (
        <button
          key={index}
          onClick={() => window.open(`mailto:${email}`, "_blank")}
          className="inline-flex items-center gap-1 px-2 py-1 mx-1 text-xs bg-green-100 hover:bg-green-200 text-green-700 rounded-md transition-colors break-all"
        >
          <Mail size={12} />
          {email}
        </button>
      )
    }

    if (whatsappMatch) {
      const whatsappNumber = whatsappMatch[1]
      return (
        <button
          key={index}
          onClick={() => window.open(`https://wa.me/${whatsappNumber.replace("+", "")}`, "_blank")}
          className="inline-flex items-center gap-1 px-2 py-1 mx-1 text-xs bg-green-100 hover:bg-green-200 text-green-700 rounded-md transition-colors"
        >
          <MessageSquare size={12} />
          WhatsApp
        </button>
      )
    }

    if (linkMatch) {
      const target = linkMatch[1].toLowerCase().trim()
      let href = "/"
      let label = "Strona główna"
      if (target === "portfolio") {
        href = "/portfolio"
        label = "Portfolio"
      } else if (target === "blog") {
        href = "/blog"
        label = "Blog"
      } else if (target === "audyt-seo" || target === "audyt" || target === "seo-audyt") {
        href = "/"
        label = "Darmowy audyt SEO"
      }
      return (
        <button
          key={index}
          onClick={() => (window.location.href = href)}
          className="inline-flex items-center gap-1 px-2 py-1 mx-1 text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md transition-colors"
          aria-label={label}
        >
          {label}
        </button>
      )
    }

    return <span key={index}>{parseMarkdown(part)}</span>
  })
}

// End punctuation
function isMessageComplete(message: string): boolean {
  const trimmed = message.trim()
  if (!trimmed) return false
  const lastChar = trimmed[trimmed.length - 1]
  const properEndings = [".", "!", "?", ":", ")"]
  return properEndings.includes(lastChar)
}

// Chat hook
function useAIChat(onSwitchToLiveChat?: () => void) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome_message",
      role: "assistant",
      content:
        'Cześć! 👋 Jestem asystentem AI i jestem tutaj, żeby Ci pomóc. Możesz zadać mi pytanie lub poprosić o pomoc w dowolnej sprawie. Jeśli potrzebujesz rozmowy z konsultantem, po prostu napisz "chcę rozmawiać z konsultantem".',
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isStreamingContent, setIsStreamingContent] = useState(false)
  const [chatId, setChatId] = useState<string | null>(null)
  const [error, setError] = useState<Error | null>(null)
  const [isLiveChatMode, setIsLiveChatMode] = useState(false)

  const [aiSessionId, setAiSessionId] = useState<string | null>(null)
  const [hasCreatedAIConversation, setHasCreatedAIConversation] = useState(false)

  const [liveChatId, setLiveChatId] = useState<string | null>(null)
  const [liveChatStatus, setLiveChatStatus] = useState<
    "waiting" | "active" | "closed" | "deleted" | "consultant_joined"
  >("waiting")
  const [connectionState, setConnectionState] = useState<"idle" | "connecting" | "connected">("idle")
  const [showUserInfoForm, setShowUserInfoForm] = useState(false)
  const [userInfo, setUserInfo] = useState<{ contact: string } | null>(null)
  const [formData, setFormData] = useState({ contact: "" })
  const [formError, setFormError] = useState("")
  const [adminTyping, setAdminTyping] = useState(false)
  const liveChatUnsubRef = useRef<(() => void) | null>(null)
  const liveChatMessagesUnsubRef = useRef<(() => void) | null>(null)
  const [waitingForName, setWaitingForName] = useState(false)

  const [showRatingDrawer, setShowRatingDrawer] = useState(false)
  const [userRating, setUserRating] = useState(0) // State for rating stars
  const [userFeedback, setUserFeedback] = useState("") // State for feedback text
  const [isSubmittingRating, setIsSubmittingRating] = useState(false) // State for submit button loading
  const [hasUserRated, setHasUserRated] = useState(false) // State to check if user already rated

  const [closingMessagesAdded, setClosingMessagesAdded] = useState(false)
  const [isEndingChat, setIsEndingChat] = useState(false)

  const [showNewChatButton, setShowNewChatButton] = useState(false)

  const [isModalClosing, setIsModalClosing] = useState(false)

  const [showNameModal, setShowNameModal] = useState(false)

  const STORAGE_KEYS = {
    CHAT_ID: "currentChatId",
    NICKNAME_ENTERED: "nicknameEntered",
    USER_INFO: "currentUserInfo",
    CHAT_RATED: "chatRated",
    MESSAGES: "chatMessages",
    AI_SESSION_ID: "aiSessionId",
    AI_MESSAGES: "aiMessages", // Added AI messages storage key
  }

  const clearAIMessagesFromStorage = useCallback(
    (sessionId: string) => {
      if (typeof window !== "undefined") {
        try {
          localStorage.removeItem(`${STORAGE_KEYS.AI_MESSAGES}_${sessionId}`)
          console.log("[v0] AI messages cleared from localStorage for session:", sessionId)
        } catch (error) {
          console.error("[v0] Error clearing AI messages from localStorage:", error)
        }
      }
    },
    [STORAGE_KEYS.AI_MESSAGES],
  )

  const saveAIMessagesToStorage = useCallback(
    (messages: Message[]) => {
      if (typeof window !== "undefined" && aiSessionId) {
        try {
          const aiMessages = messages.filter((msg) => !msg.id.startsWith("livechat_"))
          localStorage.setItem(`${STORAGE_KEYS.AI_MESSAGES}_${aiSessionId}`, JSON.stringify(aiMessages))
          console.log("[v0] AI messages saved to localStorage:", aiMessages.length)
        } catch (error) {
          console.error("[v0] Error saving AI messages to localStorage:", error)
        }
      }
    },
    [aiSessionId],
  )

  const loadAIMessagesFromStorage = useCallback((sessionId: string): Message[] => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem(`${STORAGE_KEYS.AI_MESSAGES}_${sessionId}`)
        if (stored) {
          // </CHANGE> Fixed duplicate JSON.JSON -> JSON
          const parsedMessages = JSON.parse(stored)
          return parsedMessages.map((msg: any) => ({
            ...msg,
            timestamp: msg.timestamp ? new Date(msg.timestamp) : new Date(),
          }))
        }
      } catch (error) {
        console.error("[v0] Error loading AI messages from localStorage:", error)
      }
    }
    return []
  }, [])

  const loadAIMessagesFromFirebase = useCallback(async (sessionId: string): Promise<Message[]> => {
    try {
      const conversation = await AIConversationUtils.getConversationWithMessages(sessionId)
      if (conversation && conversation.messages && conversation.messages.length > 0) {
        return conversation.messages.map((msg) => ({
          id: msg.id || `ai_${Date.now()}_${Math.random()}`,
          role: msg.role as "user" | "assistant" | "system",
          content: msg.content,
          timestamp: msg.timestamp?.toDate?.() || new Date(),
          isError: msg.isError,
        }))
      }
    } catch (error) {
      console.error("[v0] Error loading AI messages from Firebase:", error)
    }
    return []
  }, [])

  useEffect(() => {
    if (aiSessionId && !isLiveChatMode) {
      // Always load from localStorage first
      const storedMessages = loadAIMessagesFromStorage(aiSessionId)
      if (storedMessages.length > 1) {
        // More than just welcome message
        setMessages(storedMessages)
        console.log("[v0] Loaded AI messages from localStorage:", storedMessages.length)
      }
    }
  }, [aiSessionId, isLiveChatMode, loadAIMessagesFromStorage])

  useEffect(() => {
    if (!aiSessionId || isLiveChatMode) return

    const validateConversation = async () => {
      try {
        const conversationExists = await AIConversationUtils.conversationExists(aiSessionId)

        if (!conversationExists) {
          // Only clear if conversation was explicitly deleted by admin
          clearAIMessagesFromStorage(aiSessionId)
          setMessages([
            {
              id: "welcome",
              role: "assistant",
              content: "Cześć! Jestem asystentem AI. W czym mogę Ci pomóc?",
              timestamp: new Date(),
            },
          ])
          console.log("[v0] AI conversation deleted by admin, cleared localStorage")
        }
      } catch (error) {
        console.error("[v0] Error validating AI conversation:", error)
        // Don't clear localStorage on error - keep user's messages
      }
    }

    // Only validate if we have messages (conversation was started)
    if (messages.length > 1) {
      validateConversation()
    }
  }, [aiSessionId, isLiveChatMode, messages.length, clearAIMessagesFromStorage])

  useEffect(() => {
    if (!isLiveChatMode && messages.length > 0 && aiSessionId) {
      saveAIMessagesToStorage(messages)
    }
  }, [messages, isLiveChatMode, aiSessionId, saveAIMessagesToStorage])

  useEffect(() => {
    const restoreLiveChatSession = async () => {
      if (typeof window === "undefined") return

      const storedChatId = localStorage.getItem(STORAGE_KEYS.CHAT_ID)
      const storedNickname = localStorage.getItem(STORAGE_KEYS.NICKNAME_ENTERED)
      const storedUserInfo = localStorage.getItem(STORAGE_KEYS.USER_INFO)

      console.log("[v0] Checking for existing live chat session...")
      console.log("[v0] - storedChatId:", storedChatId)
      console.log("[v0] - storedNickname:", storedNickname)

      // If user was in active live chat mode (nickname entered and chat id exists)
      if (storedChatId && storedNickname === "true" && storedUserInfo) {
        console.log("[v0] Found existing live chat session, restoring...")

        try {
          // Check if chat still exists in Firebase and is not deleted
          const chatDoc = await getDoc(doc(db, "chats", storedChatId))

          if (chatDoc.exists()) {
            const chatData = chatDoc.data() // Fixed: Use chatDoc.data() to get the data

            // If chat was deleted, don't restore
            if (chatData.status === "deleted") {
              console.log("[v0] Chat was deleted, not restoring")
              // Clear localStorage
              localStorage.removeItem(STORAGE_KEYS.CHAT_ID)
              localStorage.removeItem(STORAGE_KEYS.NICKNAME_ENTERED)
              localStorage.removeItem(STORAGE_KEYS.USER_INFO)
              localStorage.removeItem(`${STORAGE_KEYS.MESSAGES}_${storedChatId}`)
              return
            }

            // Restore live chat mode
            const parsedUserInfo = JSON.parse(storedUserInfo)
            setUserInfo(parsedUserInfo)
            setLiveChatId(storedChatId)
            setIsLiveChatMode(true)
            setLiveChatStatus(chatData.status || "waiting")

            if (chatData.status === "closed") {
              setConnectionState("idle")
            } else if (chatData.status === "consultant_joined" || chatData.status === "active") {
              setConnectionState("connected")
            } else {
              setConnectionState("connecting")
            }

            // Load messages from localStorage first
            const storedMessages = loadMessagesFromStorage(storedChatId)
            if (storedMessages.length > 0) {
              setMessages(storedMessages)
              console.log("[v0] Restored messages from localStorage:", storedMessages.length)
            }

            // Setup Firebase listeners to get real-time updates
            setupLiveChatListeners(storedChatId)

            // Check if user already rated
            const ratedKey = `chatRated_${storedChatId}`
            const hasRated = localStorage.getItem(ratedKey) === "true"
            if (hasRated) {
              setShowNewChatButton(true)
              setHasUserRated(true)
            }

            // If chat is closed, show new chat button
            if (chatData.status === "closed") {
              setShowNewChatButton(true)
            }

            console.log("[v0] Live chat session restored successfully")
          } else {
            console.log("[v0] Chat document not found in Firebase, clearing localStorage")
            // Chat doesn't exist in Firebase, clear localStorage
            localStorage.removeItem(STORAGE_KEYS.CHAT_ID)
            localStorage.removeItem(STORAGE_KEYS.NICKNAME_ENTERED)
            localStorage.removeItem(STORAGE_KEYS.USER_INFO)
            localStorage.removeItem(`${STORAGE_KEYS.MESSAGES}_${storedChatId}`)
          }
        } catch (error) {
          console.error("[v0] Error restoring live chat session:", error)
        }
      }
    }

    restoreLiveChatSession()
  }, []) // Run only on mount

  const initializeAISession = useCallback(() => {
    if (typeof window !== "undefined") {
      let storedSessionId = localStorage.getItem(STORAGE_KEYS.AI_SESSION_ID)

      if (!storedSessionId) {
        storedSessionId = AIConversationUtils.generateSessionId()
        localStorage.setItem(STORAGE_KEYS.AI_SESSION_ID, storedSessionId)
      }

      setAiSessionId(storedSessionId)
      console.log("[v0] AI session initialized:", storedSessionId)
    }
  }, [])

  useEffect(() => {
    initializeAISession()
  }, [initializeAISession])

  const createAIConversationIfNeeded = useCallback(async () => {
    console.log("[v0] createAIConversationIfNeeded called")
    console.log("[v0] - aiSessionId:", aiSessionId)
    console.log("[v0] - hasCreatedAIConversation:", hasCreatedAIConversation)
    console.log("[v0] - isLiveChatMode:", isLiveChatMode)

    if (!aiSessionId) {
      console.log("[v0] Skipping conversation creation: no aiSessionId")
      return
    }

    if (hasCreatedAIConversation) {
      console.log("[v0] Skipping conversation creation: already created")
      return
    }

    try {
      console.log("[v0] Creating AI conversation in Firebase...")
      await AIConversationUtils.createConversation(aiSessionId, userInfo)
      setHasCreatedAIConversation(true)
      console.log("[v0] AI conversation created successfully:", aiSessionId)
    } catch (error) {
      console.error("[v0] Error creating AI conversation:", error)
    }
  }, [aiSessionId, hasCreatedAIConversation, userInfo, isLiveChatMode])

  const saveAIMessageToFirebase = useCallback(
    async (message: Message) => {
      console.log("[v0] saveAIMessageToFirebase called")
      console.log("[v0] - aiSessionId:", aiSessionId)
      console.log("[v0] - isLiveChatMode:", isLiveChatMode)
      console.log("[v0] - message role:", message.role)
      console.log("[v0] - message content preview:", message.content.substring(0, 50))

      if (!aiSessionId) {
        console.log("[v0] Skipping message save: no aiSessionId")
        return
      }

      if (isLiveChatMode) {
        console.log("[v0] Skipping message save: in live chat mode")
        return
      }

      try {
        console.log("[v0] Saving AI message to Firebase...")
        await AIConversationUtils.addMessage(aiSessionId, {
          content: message.content,
          role: message.role,
          isError: message.isError,
        })
        console.log("[v0] AI message saved successfully to Firebase")
      } catch (error) {
        console.error("[v0] Error saving AI message to Firebase:", error)
      }
    },
    [aiSessionId, isLiveChatMode],
  )

  const saveMessagesToStorage = useCallback(
    (messages: Message[]) => {
      if (typeof window !== "undefined" && liveChatId) {
        try {
          localStorage.setItem(`${STORAGE_KEYS.MESSAGES}_${liveChatId}`, JSON.stringify(messages))
        } catch (error) {
          console.error("[v0] Error saving messages to localStorage:", error)
        }
      }
    },
    [liveChatId],
  )

  const loadMessagesFromStorage = useCallback((chatId: string): Message[] => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem(`${STORAGE_KEYS.MESSAGES}_${chatId}`)
        if (stored) {
          const parsedMessages = JSON.parse(stored)
          // Convert timestamp strings back to Date objects
          return parsedMessages.map((msg: any) => ({
            ...msg,
            timestamp: msg.timestamp ? new Date(msg.timestamp) : new Date(),
          }))
        }
      } catch (error) {
        console.error("[v0] Error loading messages from localStorage:", error)
      }
    }
    return []
  }, [])

  useEffect(() => {
    if (isLiveChatMode && messages.length > 0) {
      saveMessagesToStorage(messages)
    }
  }, [messages, isLiveChatMode, saveMessagesToStorage])

  // Add useEffect to manage the name form message
  useEffect(() => {
    if (isLiveChatMode && showUserInfoForm && waitingForName) {
      const nameFormMessage: Message = {
        id: "name-form",
        role: "assistant",
        content: "",
        timestamp: new Date(),
        isNameForm: true,
      }

      // Add name form message if it doesn't exist
      setMessages((prev) => {
        const hasNameForm = prev.some((msg) => msg.id === "name-form")
        if (!hasNameForm) {
          return [...prev, nameFormMessage]
        }
        return prev
      })
    } else {
      // Remove name form message when not needed
      setMessages((prev) => prev.filter((msg) => msg.id !== "name-form"))
    }
  }, [isLiveChatMode, showUserInfoForm, waitingForName])

  const detectLiveChatRequest = useCallback((userMessage: string, aiResponse: string) => {
    const userLowerCase = userMessage.toLowerCase()

    // Bardziej specyficzne słowa kluczowe w wiadomości użytkownika - tylko wyraźne prośby o konsultanta
    const userKeywords = [
      "konsultant",
      "człowiek",
      "prawdziw",
      "live chat",
      "livechat",
      "rozmowa z konsultantem",
      "połącz mnie z konsultantem",
      "chcę rozmawiać z człowiekiem",
      "przełącz na konsultanta",
      "potrzebuję konsultanta",
    ]

    const userRequestsLiveChat = userKeywords.some((keyword) => userLowerCase.includes(keyword))

    return userRequestsLiveChat
  }, [])

  const switchToLiveChatMode = useCallback(() => {
    setConnectionState("connecting")
    setShowNameModal(true)
    setIsModalClosing(false)
    setIsLiveChatMode(true)
    setShowUserInfoForm(true)
    setWaitingForName(true)

    if (aiSessionId && hasCreatedAIConversation) {
      AIConversationUtils.endConversation(aiSessionId).catch((error) => {
        console.error("[v0] Error ending AI conversation:", error)
      })
    }

    // Dodaj wiadomość informacyjną
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        role: "assistant",
        content:
          "Przełączam Cię na konsultanta. Nasz specjalista został poinformowany o Twojej prośbie. Opisz szczegółowo swój problem lub pytanie, a konsultant odpowie tak szybko, jak to możliwe. Pamiętaj o podaniu wszystkich istotnych szczegółów, które pomogą w rozwiązaniu Twojej sprawy.",
        timestamp: new Date(),
      },
    ])

    // Wyłącz AI - nie będzie już odpowiadać
    setIsLoading(false)
    initializeLiveChatInAI()

    console.log("[v0] AI triggered switch to live chat - showing name modal")
  }, [aiSessionId, hasCreatedAIConversation])

  const handleManualSwitchToLiveChat = useCallback(() => {
    console.log("[v0] Manual switch to live chat - showing name modal")

    setConnectionState("connecting")
    setShowNameModal(true)
    setIsModalClosing(false)
    setIsLiveChatMode(true)
    setShowUserInfoForm(true)
    setWaitingForName(true)

    initializeLiveChatInAI()

    console.log("[v0] States set - isLiveChatMode: true, showUserInfoForm: true, waitingForName: true")
  }, [])

  const initializeLiveChatInAI = async () => {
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

      setLiveChatId(storedChatId)

      const storedMessages = loadMessagesFromStorage(storedChatId)
      if (storedMessages.length > 0) {
        setMessages(storedMessages)
      }

      // Check if user info already entered
      if (storedNickname === "true" && storedUserInfo) {
        try {
          const parsedUserInfo = JSON.parse(storedUserInfo)
          setUserInfo(parsedUserInfo)

          // To naprawia problem z brakiem historii AI przy ponownym połączeniu bez odświeżania strony

          const aiContext = await loadAIMessages() // Use the helper function
          await ChatUtils.createChat(storedChatId, parsedUserInfo, aiContext.slice(-10))
          setupLiveChatListeners(storedChatId)
        } catch (error) {
          console.error("[v0] Error parsing stored user info:", error)
          setShowUserInfoForm(true)
          setWaitingForName(true)
        }
      } else {
        setShowUserInfoForm(true)
        setWaitingForName(true)
      }

      if (typeof window !== "undefined") {
        const ratedKey = `chatRated_${storedChatId}`
        const hasRated = localStorage.getItem(ratedKey) === "true"
        if (hasRated) {
          setShowNewChatButton(true)
          setHasUserRated(true)
        }
      }
    } catch (error) {
      console.error("[v0] Error initializing livechat in AI:", error)
    }
  }

  const setupLiveChatListeners = (chatId: string) => {
    // Listen to chat status changes
    const chatUnsub = onSnapshot(
      doc(db, "chats", chatId),
      (doc) => {
        if (doc.exists()) {
          const chatData = doc.data() as ChatWithId
          const newStatus = chatData.status
          const previousStatus = liveChatStatus

          if (previousStatus !== newStatus) {
            setLiveChatStatus(newStatus)

            if (newStatus === "deleted") {
              console.log("[v0] Chat was deleted by admin, triggering automatic cleanup")
              // Call startNewChat to clear all localStorage and reset the widget
              setTimeout(() => {
                startNewChat()
              }, 500)
              return
            }

            if (newStatus === "consultant_joined" || newStatus === "active") {
              setConnectionState("connected")
            }

            if (newStatus === "closed" && chatData.closedBy === "admin" && !closingMessagesAdded) {
              setClosingMessagesAdded(true)
              setConnectionState("idle")

              const ratedKey = `chatRated_${chatId}`
              const alreadyRatedInStorage = typeof window !== "undefined" && localStorage.getItem(ratedKey) === "true"
              const alreadyRatedInState = hasUserRated

              console.log("[v0] Chat closed - checking rating status:")
              console.log("[v0] - alreadyRatedInStorage:", alreadyRatedInStorage)
              console.log("[v0] - alreadyRatedInState:", alreadyRatedInState)

              if (!alreadyRatedInStorage && !alreadyRatedInState) {
                console.log("[v0] Opening rating drawer")
                setShowRatingDrawer(true)
              } else {
                // If already rated, show new chat button immediately
                console.log("[v0] User already rated, showing new chat button")
                setShowNewChatButton(true)
              }
            }
          }

          setAdminTyping(chatData.adminTyping || false)
        }
      },
      (error) => {
        console.error("[v0] LiveChat listener error:", error)
      },
    )

    // Listen to messages
    const messagesQuery = query(collection(db, "chats", chatId, "messages"), orderBy("createdAt", "asc"), limit(50))

    const messagesUnsub = onSnapshot(
      messagesQuery,
      (snapshot) => {
        const liveChatMessages = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as MessageWithId[]

        const convertedMessages = liveChatMessages.map(
          (msg): Message => ({
            id: msg.id,
            role: msg.sender === "admin" ? "assistant" : msg.sender === "user" ? "user" : "system",
            content: msg.text,
            timestamp: msg.createdAt?.toDate() || new Date(),
            isConsultant: msg.sender === "admin", // Mark admin messages as consultant messages
            isNew: true, // Mark new messages for animation
          }),
        )

        const userVisibleMessages = convertedMessages.filter((msg) => {
          // Don't show system messages that are admin-only (AI context)
          const originalMsg = liveChatMessages.find((m) => m.id === msg.id)
          return !(msg.role === "system" && originalMsg?.adminOnly === true)
        })

        setMessages((prev) => {
          // Get AI messages (messages without livechat_ prefix)
          const aiMessages = prev.filter((msg) => !msg.id.startsWith("livechat_"))

          // Get existing live chat message IDs to avoid duplicates
          const existingLiveChatIds = new Set(
            prev.filter((msg) => msg.id.startsWith("livechat_")).map((msg) => msg.id.replace("livechat_", "")),
          )

          // Add livechat_ prefix to Firebase messages
          const liveChatMessagesWithPrefix = userVisibleMessages.map((msg) => ({
            ...msg,
            id: `livechat_${msg.id}`,
          }))

          const combined = [...aiMessages, ...liveChatMessagesWithPrefix].sort((a, b) => {
            const timeA = a.timestamp ? new Date(a.timestamp).getTime() : 0
            const timeB = b.timestamp ? new Date(b.timestamp).getTime() : 0
            return timeA - timeB
          })

          // Save combined messages to localStorage for persistence after refresh
          if (typeof window !== "undefined") {
            try {
              localStorage.setItem(`${STORAGE_KEYS.MESSAGES}_${chatId}`, JSON.stringify(combined))
              console.log("[v0] Saved combined messages to localStorage:", combined.length)
            } catch (error) {
              console.error("[v0] Error saving messages to localStorage:", error)
            }
          }

          return combined
        })
      },
      (error) => {
        console.error("[v0] LiveChat messages listener error:", error)
      },
    )

    liveChatUnsubRef.current = chatUnsub
    liveChatMessagesUnsubRef.current = messagesUnsub
  }

  const handleUserInfoSubmitInAI = async (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] handleUserInfoSubmitInAI called")
    console.log("[v0] Form submitted - liveChatId:", liveChatId)

    if (!formData.contact.trim() || !liveChatId) {
      console.log("[v0] Form submission blocked - missing contact or liveChatId")
      if (!liveChatId) {
        console.log("[v0] LiveChatId is missing, trying to initialize...")
        await initializeLiveChatInAI()
      }
      return
    }

    setFormError("")

    try {
      console.log("[v0] Starting chat creation process...")
      console.log("[v0] LiveChatId:", liveChatId)
      console.log("[v0] FormData:", formData)

      const userInfoData = { contact: formData.contact.trim() }

      const aiContext = await loadAIMessages() // Use the helper function
      console.log("[v0] AI Context:", aiContext.length, "messages")

      await ChatUtils.createChat(liveChatId, userInfoData, aiContext.slice(-10))

      console.log("[v0] Chat created successfully in Firebase")

      // Zapisz dane użytkownika
      localStorage.setItem("nicknameEntered", "true")
      localStorage.setItem("currentUserInfo", JSON.stringify(userInfoData))

      setUserInfo(userInfoData)
      // liveChatId jest już ustawione

      console.log("[v0] Setting up live chat listeners...")
      setupLiveChatListeners(liveChatId)

      // Dodaj wiadomość potwierdzającą
      const confirmationMessage: Message = {
        id: Date.now().toString(),
        role: "assistant",
        content: `Dziękuję ${userInfoData.contact}! Łączę Cię z naszym konsultantem. Opisz swoje potrzeby, a specjalista wkrótce się z Tobą skontaktuje.`,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, confirmationMessage])

      setIsModalClosing(true)
      setTimeout(() => {
        setShowNameModal(false)
        setIsModalClosing(false)
        setShowUserInfoForm(false)
        setWaitingForName(false)
      }, 200)

      console.log("[v0] Czat utworzony w Firebase, ID:", liveChatId)
      console.log("[v0] UserInfo ustawione:", userInfoData)
    } catch (error: any) {
      console.error("[v0] Error submitting user info:", error)
      console.error("[v0] Error details:", error.message, error.code)
      setFormError("Błąd podczas łączenia z konsultantem. Spróbuj ponownie.")
    }
  }

  const sendLiveChatMessageInAI = useCallback(
    async (messageText: string) => {
      if (!messageText.trim() || !liveChatId || isLoading || liveChatStatus === "closed") {
        return
      }

      setIsLoading(true)

      try {
        await addDoc(collection(db, "chats", liveChatId, "messages"), {
          text: messageText.trim(),
          sender: "user",
          createdAt: serverTimestamp(),
        })

        await updateDoc(doc(db, "chats", liveChatId), {
          lastActivity: serverTimestamp(),
          userActive: true,
          adminUnread: increment(1),
        })

        console.log("[v0] LiveChat message sent from AI tab")
      } catch (error) {
        console.error("[v0] Error sending livechat message in AI:", error)
        setError(new Error("Nie udało się wysłać wiadomości"))
      } finally {
        setIsLoading(false)
      }
    },
    [liveChatId, isLoading, liveChatStatus],
  )

  const switchBackToAI = useCallback(() => {
    setIsLiveChatMode(false)

    if (liveChatUnsubRef.current) {
      liveChatUnsubRef.current()
      liveChatUnsubRef.current = null
    }
    if (liveChatMessagesUnsubRef.current) {
      liveChatMessagesUnsubRef.current()
      liveChatMessagesUnsubRef.current = null
    }

    // Usuń wiadomości livechat i dodaj wiadomość powrotu do AI
    setMessages((prev) => {
      const aiMessages = prev.filter((msg) => !msg.id.startsWith("livechat_"))
      return [
        ...aiMessages,
        {
          id: Date.now().toString(),
          role: "system",
          content: "🤖 Wracasz do rozmowy z AI. Jak mogę Ci pomóc?",
          timestamp: new Date(),
        },
      ]
    })
  }, [])

  const startNewChat = () => {
    if (liveChatUnsubRef.current) {
      liveChatUnsubRef.current()
      liveChatUnsubRef.current = null
    }
    if (liveChatMessagesUnsubRef.current) {
      liveChatMessagesUnsubRef.current()
      liveChatMessagesUnsubRef.current = null
    }

    if (typeof window !== "undefined") {
      // Clear all chat-related localStorage
      const keysToRemove = ["currentChatId", "chatId", "nicknameEntered", "currentUserInfo", "aiSessionId"]
      keysToRemove.forEach((key) => localStorage.removeItem(key))

      if (liveChatId) {
        localStorage.removeItem(`chatRated_${liveChatId}`)
        localStorage.removeItem(`${STORAGE_KEYS.MESSAGES}_${liveChatId}`)
      }

      if (aiSessionId) {
        localStorage.removeItem(`${STORAGE_KEYS.AI_MESSAGES}_${aiSessionId}`)
      }
    }

    if (aiSessionId && hasCreatedAIConversation) {
      AIConversationUtils.endConversation(aiSessionId).catch((error) => {
        console.error("[v0] Error ending AI conversation:", error)
      })
    }

    const newAiSessionId = AIConversationUtils.generateSessionId()
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.AI_SESSION_ID, newAiSessionId)
    }
    setAiSessionId(newAiSessionId)
    console.log("[v0] New AI session created for new chat:", newAiSessionId)

    setLiveChatId(null)
    setLiveChatStatus("waiting")
    setMessages([
      {
        id: "welcome_message",
        role: "assistant",
        content:
          'Cześć! 👋 Jestem asystentem AI i jestem tutaj, żeby Ci pomóc. Możesz zadać mi pytanie lub poprosić o pomoc w dowolnej sprawie. Jeśli potrzebujesz rozmowy z konsultantem, po prostu napisz "chcę rozmawiać z konsultantem".',
        timestamp: new Date(),
      },
    ])
    // FIX: setShowRatingInMessage and setShowCommentField were undeclared
    // FIX: showRatingInMessage is not used, so remove it.
    // FIX: showCommentField is not used, so remove it.
    setShowNewChatButton(false)
    setClosingMessagesAdded(false)
    setHasUserRated(false)
    setUserRating(0) // Reset rating stars
    setUserFeedback("") // Reset feedback text
    // setAiSessionId(null) // Moved this to the top to generate new ID
    setHasCreatedAIConversation(false)
    setIsLiveChatMode(false)
    setConnectionState("idle")
    setShowUserInfoForm(false)
    setUserInfo(null)
    setFormData({ contact: "" })
    setFormError("")
    setAdminTyping(false)
    setWaitingForName(false)
    setIsEndingChat(false)
    setShowNameModal(false)
    setIsModalClosing(false)
    setInput("")
    setIsLoading(false)
    setError(null)
    setIsSubmittingRating(false) // Reset submitting rating state
    setShowRatingDrawer(false) // Reset rating drawer state
  }

  const handleRatingSubmit = async (rating: number, feedback: string) => {
    if (rating === 0 || !liveChatId) {
      console.log("[v0] Rating submission blocked - rating:", rating, "liveChatId:", liveChatId)
      return
    }

    setIsSubmittingRating(true)
    console.log("[v0] Submitting rating:", rating, "feedback:", feedback, "liveChatId:", liveChatId)

    try {
      // Save rating and feedback to database
      await ChatUtils.saveRating(liveChatId, rating, feedback)
      console.log("[v0] Rating saved successfully to database")

      if (typeof window !== "undefined") {
        localStorage.setItem(`chatRated_${liveChatId}`, "true") // Mark chat as rated
        console.log("[v0] localStorage chatRated set to true")
      }

      setHasUserRated(true) // Update state to indicate user has rated
      console.log("[v0] setHasUserRated(true) called")

      setShowRatingDrawer(false) // Close the drawer
      console.log("[v0] setShowRatingDrawer(false) called")

      // Show thank you message in chat
      setMessages((prev) => [
        ...prev,
        {
          id: `rating_thank_you_${Date.now()}`,
          role: "system",
          content: `Twoja opinia właśnie poleciała do naszego zespołu 🚀 Dzięki!`,
          timestamp: new Date(),
          isSystemMessage: true,
        },
      ])
      console.log("[v0] Thank you message added to chat")

      setUserRating(0)
      setUserFeedback("")
      console.log("[v0] Rating and feedback cleared")
    } catch (error) {
      console.error("[v0] Error submitting rating:", error)
      alert("Nie udało się wysłać opinii. Spróbuj ponownie.")
    } finally {
      setTimeout(() => {
        setIsSubmittingRating(false)
        console.log("[v0] isSubmittingRating set to false")
      }, 100)
    }
  }

  const handleReconnect = () => {
    setClosingMessagesAdded(false)
    // Reset state and start new chat
    setIsLiveChatMode(false)
    setLiveChatId(null)
    setUserInfo(null)
    setLiveChatStatus("waiting")
    // FIX: showRatingInMessage is not used, so remove it.
    setUserRating(0)
    setUserFeedback("")
    setHasUserRated(false)
    setShowNewChatButton(false) // Reset new chat button state
    setConnectionState("idle") // Reset connection state

    // Clear localStorage
    if (typeof window !== "undefined") {
      localStorage.removeItem("currentChatId")
      localStorage.removeItem("chatId")
      localStorage.removeItem("nicknameEntered")
      localStorage.removeItem("currentUserInfo")
    }

    // Rozpocznij proces łączenia z konsultantem
    handleManualSwitchToLiveChat()
  }

  const handleEndChat = async () => {
    if (!liveChatId || isEndingChat) return

    try {
      setIsEndingChat(true)

      // Don't add closing message here - it's already handled in useEffect
      // when status changes to "closed"

      await updateDoc(doc(db, "chats", liveChatId), {
        status: "closed",
        lastActivity: serverTimestamp(),
      })

      setLiveChatStatus("closed")
      setConnectionState("idle") // Reset connection state on chat end
    } catch (error) {
      console.error("[v0] Error ending chat:", error)
      setError(new Error("Nie udało się zakończyć czatu"))
    } finally {
      setIsEndingChat(false)
    }
  }

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault()
      if (!input.trim() || isLoading) return

      const currentInput = input.trim()
      setInput("")
      setError(null)

      if (isLiveChatMode) {
        if (userInfo && liveChatId) {
          await sendLiveChatMessageInAI(currentInput)
        }
        return
      }

      // Dodaj wiadomość użytkownika
      const userMessage: Message = {
        id: Date.now().toString(),
        role: "user",
        content: currentInput,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, userMessage])

      // </CHANGE> Added isLoading to dependencies for auto-scroll when AI starts thinking
      // </CHANGE> Removed scroll code - handled by useEffect in Chatbot component

      await createAIConversationIfNeeded()
      await saveAIMessageToFirebase(userMessage)

      if (!isLiveChatMode && !isLoading) {
        setIsLoading(true)
        setIsStreamingContent(true) // Set streaming to true when starting the fetch

        try {
          console.log("[v0] Sending request to AI API...")
          const response = await fetch("/api/chat", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              messages: [...messages, userMessage].map((msg) => ({
                role: msg.role === "system" ? "system" : msg.role,
                content: msg.content,
              })),
              // Add aiSessionId for context continuity
              aiSessionId: aiSessionId,
            }),
          })

          console.log("[v0] API response status:", response.status)
          console.log("[v0] API response ok:", response.ok)

          if (!response.ok) {
            const errorData = await response.json().catch(() => ({}))
            console.log("[v0] API error data:", errorData)
            throw new Error(errorData.details || `HTTP error! status: ${response.status}`)
          }

          const reader = response.body?.getReader()
          if (!reader) throw new Error("No response body")

          console.log("[v0] Starting to read stream...")
          let assistantMessage = ""
          const assistantId = (Date.now() + 1).toString()
          let hasReceivedContent = false
          let finishReason: string | null = null

          // setMessages((prev) => [...prev, { id: assistantId, content: "", role: "assistant" }])

          const decoder = new TextDecoder()
          let buffer = ""

          try {
            while (true) {
              const { done, value } = await reader.read()
              if (done) break

              buffer += decoder.decode(value, { stream: true })
              const lines = buffer.split("\n")
              buffer = lines.pop() || ""

              for (const line of lines) {
                if (!line.startsWith("data: ")) continue
                const data = line.slice(6).trim()
                if (data === "[DONE]") continue

                try {
                  const parsed = JSON.parse(data)
                  if (parsed.choices?.[0]?.delta?.content) {
                    const content = parsed.choices[0].delta.content
                    assistantMessage += content
                    hasReceivedContent = true
                  }
                  if (parsed.choices?.[0]?.finish_reason) {
                    finishReason = parsed.choices[0].finish_reason
                  }
                } catch {
                  // ignore malformed line
                }
              }
            }
          } finally {
            reader.releaseLock()
          }

          console.log("[v0] Stream finished. Message:", assistantMessage)
          console.log("[v0] Has received content:", hasReceivedContent)

          if (!assistantMessage.trim() || !hasReceivedContent) {
            throw new Error("Nie otrzymano odpowiedzi od AI")
          }

          if (!isMessageComplete(assistantMessage) && finishReason !== "stop") {
            const lastChar = assistantMessage.trim().slice(-1)
            if (![".", "!", "?", ":", ")"].includes(lastChar)) {
              assistantMessage += "."
            }
          }

          // Around line 1278-1295, modify the assistant message creation with streaming effect

          const assistantMessageObj: Message = {
            id: assistantId,
            role: "assistant",
            content: assistantMessage,
            timestamp: new Date(),
            isNew: true,
            isStreaming: true, // Start streaming animation
            displayedContent: "", // Start with empty content
          }
          setMessages((prev) => [...prev, assistantMessageObj])

          const words = assistantMessage.split(/(\s+)/) // Split by whitespace but keep spaces
          let currentIndex = 0
          const streamInterval = setInterval(() => {
            currentIndex++
            const displayedWords = words.slice(0, currentIndex).join("")

            setMessages((prev) =>
              prev.map((msg) => (msg.id === assistantId ? { ...msg, displayedContent: displayedWords } : msg)),
            )

            if (currentIndex >= words.length) {
              clearInterval(streamInterval)
              // Finish streaming - show full content
              setMessages((prev) =>
                prev.map((msg) =>
                  msg.id === assistantId
                    ? { ...msg, isStreaming: false, isNew: false, displayedContent: undefined }
                    : msg,
                ),
              )
            }
          }, 30) // 30ms per word for smooth streaming effect

          await saveAIMessageToFirebase(assistantMessageObj)

          if (detectLiveChatRequest(currentInput, assistantMessage)) {
            console.log("[v0] Detected live chat request, switching to live chat mode in AI tab")
            setTimeout(() => {
              switchToLiveChatMode()
            }, 1500) // Krótkie opóźnienie, żeby użytkownik zobaczył odpowiedź AI
          }
        } catch (error) {
          console.log("[v0] Error in AI chat:", error)
          const errorMessage: Message = {
            id: Date.now().toString(),
            role: "system",
            content: "Przerwa techniczna",
            timestamp: new Date(),
            isError: true,
          }
          setMessages((prev) => [...prev, errorMessage])

          await saveAIMessageToFirebase(errorMessage)

          setError(error as Error)
        } finally {
          setIsLoading(false)
          setIsStreamingContent(false) // Set streaming to false when done
        }
      }
    },
    [
      input,
      messages,
      isLoading,
      onSwitchToLiveChat,
      detectLiveChatRequest,
      switchToLiveChatMode,
      isLiveChatMode,
      userInfo,
      liveChatId,
      sendLiveChatMessageInAI,
      createAIConversationIfNeeded,
      saveAIMessageToFirebase,
      // Ensure all dependencies are listed
      isStreamingContent, // Added missing dependency
      setIsLoading, // Added missing dependency
      setInput, // Added missing dependency
      setError, // Added missing dependency
      setMessages, // Added missing dependency
      aiSessionId, // Added missing dependency for context
    ],
  )

  // Helper to load AI messages for context
  const loadAIMessages = useCallback(async (): Promise<Message[]> => {
    if (!aiSessionId) return []

    // Najpierw sprawdź localStorage
    const localMessages = loadAIMessagesFromStorage(aiSessionId)
    if (localMessages.length > 0) {
      console.log("[v0] loadAIMessages: Found", localMessages.length, "messages in localStorage")
      return localMessages
    }

    // Jeśli localStorage pusty, pobierz z Firebase
    console.log("[v0] loadAIMessages: localStorage empty, fetching from Firebase...")
    const firebaseMessages = await loadAIMessagesFromFirebase(aiSessionId)
    console.log("[v0] loadAIMessages: Found", firebaseMessages.length, "messages in Firebase")
    return firebaseMessages
  }, [aiSessionId, loadAIMessagesFromStorage, loadAIMessagesFromFirebase])

  useEffect(() => {
    return () => {
      if (liveChatUnsubRef.current) {
        liveChatUnsubRef.current()
      }
      if (liveChatMessagesUnsubRef.current) {
        liveChatMessagesUnsubRef.current()
      }
    }
  }, [])

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setInput(e.target.value)
  }, [])

  return {
    messages,
    input,
    handleInputChange, // Now properly defined
    handleSubmit,
    isLoading,
    error,
    isLiveChatMode,
    liveChatId,
    switchBackToAI,
    showUserInfoForm,
    userInfo,
    formData,
    setFormData,
    formError,
    handleUserInfoSubmitInAI,
    liveChatStatus,
    adminTyping,
    sendLiveChatMessageInAI, // Export this function
    handleManualSwitchToLiveChat,
    waitingForName, // Eksportuję stan waitingForName
    // showRatingInMessage is not used and undeclared, removed.
    userRating, // Eksportuję stan userRating
    userFeedback, // Eksportuję stan userFeedback
    handleRatingSubmit, // Eksportuję funkcję handleRatingSubmit
    hasUserRated, // Eksportuję stan hasUserRated
    handleReconnect, // Eksportuję funkcję handleReconnect
    setUserRating, // Eksportuję funkcję setUserRating
    setUserFeedback, // Eksportuję funkcję setUserFeedback
    // showCommentField is not used and undeclared, removed.
    setInput, // Eksportuję funkcję setInput
    switchToLiveChatMode: handleManualSwitchToLiveChat, // Eksportuję funkcję switchToLiveChatMode
    isSubmittingRating, // Eksportuję stan isSubmittingRating
    handleEndChat, // Eksportuję funkcję handleEndChat
    startNewChat, // Eksportuję funkcję startNewChat
    showNewChatButton, // Eksportuję stan showNewChatButton
    // Export AI session states
    aiSessionId,
    hasCreatedAIConversation,
    // Export connection state
    connectionState,
    // Export name modal state
    showNameModal,
    setShowNameModal, // Exported
    setConnectionState, // Exported
    setIsLiveChatMode, // Exported
    setShowUserInfoForm, // Exported
    setWaitingForName, // Exported
    // Export modal closing state
    isModalClosing, // Exported
    setIsModalClosing, // Added missing export for setIsModalClosing
    // Export rating drawer state
    showRatingDrawer, // Exported
    setShowRatingDrawer, // Exported
    // Export streaming state
    isStreamingContent, // Exported
    // Export chat ID state
    chatId, // Exported
  }
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [wasOpenBefore, setWasOpenBefore] = useState(false)
  const [emojiOpen, setEmojiOpen] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const isMobile = useMobile()
  const chatWindowRef = useRef<HTMLDivElement>(null)
  const keyboardOffset = useKeyboardOffset()
  const prevKeyboardOffsetRef = useRef(0)
  const messagesContainerRef = useRef<HTMLDivElement>(null)

  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const {
    messages,
    input,
    handleInputChange, // This variable is now correctly declared in the useAIChat hook.
    handleSubmit,
    isLoading,
    error,
    isLiveChatMode,
    liveChatId,
    switchBackToAI,
    showUserInfoForm,
    userInfo,
    formData,
    setFormData,
    formError,
    handleUserInfoSubmitInAI,
    liveChatStatus,
    adminTyping,
    sendLiveChatMessageInAI,
    handleManualSwitchToLiveChat,
    waitingForName,
    // showRatingInMessage is not used and undeclared, removed.
    userRating,
    userFeedback,
    handleRatingSubmit,
    hasUserRated,
    handleReconnect,
    setUserRating,
    setUserFeedback,
    // showCommentField is not used and undeclared, removed.
    setInput,
    switchToLiveChatMode,
    isSubmittingRating, // Import isSubmittingRating
    handleEndChat, // Import handleEndChat
    startNewChat, // Import startNewChat
    showNewChatButton, // Import showNewChatButton
    // Destructure AI session states
    aiSessionId,
    hasCreatedAIConversation,
    // Destructure connection state
    connectionState,
    // Destructure name modal state
    showNameModal,
    setShowNameModal, // Imported
    setConnectionState, // Imported
    setIsLiveChatMode, // Imported
    setShowUserInfoForm, // Imported
    setWaitingForName, // Imported
    // Import modal closing state
    isModalClosing, // Imported
    setIsModalClosing, // Added missing import for setIsModalClosing
    // Import rating drawer state
    showRatingDrawer, // Imported
    setShowRatingDrawer, // Imported
    isStreamingContent, // Imported
    chatId, // Imported
  } = useAIChat()

  const [liveChatTypingTimeout, setLiveChatTypingTimeout] = useState<NodeJS.Timeout | null>(null)
  const [unreadCount, setUnreadCount] = useState(0)
  const [lastKnownUnreadCount, setLastKnownUnreadCount] = useState(0)
  const [showUnreadBadge, setShowUnreadBadge] = useState(false)

  const [currentUserId, setCurrentUserId] = useState<string | null>(null)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const chatId = localStorage.getItem("currentChatId") || localStorage.getItem("chatId")
      // FIX: chatid should be chatId
      setCurrentUserId(chatId ? `user_${chatId}` : null)
    }
  }, [])

  const chatUnsubRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    if (typeof window === "undefined") return

    // Cleanup previous listener
    if (chatUnsubRef.current) {
      chatUnsubRef.current()
      chatUnsubRef.current = null
    }

    // Listen to all chats for this user
    const chatsQuery = query(collection(db, "chats"), orderBy("lastActivity", "desc"), limit(50))

    const chatsUnsub = onSnapshot(
      chatsQuery,
      (snapshot) => {
        let totalUnread = 0
        const userChatId = localStorage.getItem("currentChatId") || localStorage.getItem("chatId")

        snapshot.docs.forEach((doc) => {
          const chatData = doc.data()
          // Check if it's this user's chat (based on userInfo.contact or other identifier)
          if (doc.id === userChatId) {
            totalUnread += chatData.userUnread || 0
          }
        })

        setUnreadCount(totalUnread)
        console.log("[v0] User notifications updated globally:", totalUnread)
      },
      (error) => {
        console.error("[v0] Global user notifications listener error:", error)
      },
    )

    chatUnsubRef.current = chatsUnsub

    return () => {
      if (chatUnsubRef.current) {
        chatUnsubRef.current()
        chatUnsubRef.current = null
      }
    }
  }, []) // Runs only once on mount

  useEffect(() => {
    const chatId = localStorage.getItem("currentChatId") || localStorage.getItem("chatId")
    if (!chatId) return

    // Additional listener for the specific chat (for accuracy)
    const specificChatUnsub = onSnapshot(
      doc(db, "chats", chatId),
      (doc) => {
        if (doc.exists()) {
          const chatData = doc.data()
          const newUnreadCount = chatData.userUnread || 0
          setUnreadCount(newUnreadCount)
          console.log("[v0] Specific chat notifications updated:", newUnreadCount)
        }
      },
      (error) => {
        console.error("[v0] Specific chat listener error:", error)
      },
    )

    return () => {
      specificChatUnsub()
    }
  }, [])

  useEffect(() => {
    if (isOpen && unreadCount > 0) {
      const chatId = localStorage.getItem("currentChatId") || localStorage.getItem("chatId")
      if (chatId) {
        console.log("[v0] Chat opened, resetting userUnread count")
        updateDoc(doc(db, "chats", chatId), {
          userUnread: 0,
        }).catch((error) => {
          console.error("[v0] Error resetting userUnread:", error)
        })
      }
    }
  }, [isOpen, unreadCount])

  // DRAG SYSTEM FROM BACKUP - START
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const [isCornerDocked, setIsCornerDocked] = useState(true)
  const buttonRef = useRef<HTMLDivElement>(null)
  const [hasUserMovedButton, setHasUserMovedButton] = useState(false)
  const [originalPosition, setOriginalPosition] = useState({ x: 0, y: 0 })
  const dragStartPos = useRef<{ x: number; y: number; offsetX?: number; offsetY?: number }>({ x: 0, y: 0 })
  const lastPos = useRef({ x: 0, y: 0 })

  // Define buttonSize and iconSize
  const buttonSize = 48 // Example size, adjust as needed
  const iconSize = 20 // Example size, adjust as needed

  // Get navbar height dynamically
  const getNavbarHeight = () => {
    const navbar = document.querySelector("header")
    return navbar ? navbar.offsetHeight : 80
  }

  // Initialize position - set to bottom right corner
  useEffect(() => {
    if (typeof window !== "undefined" && !hasUserMovedButton) {
      const margin = 16

      if (buttonRef.current) {
        buttonRef.current.style.bottom = `${margin}px`
        buttonRef.current.style.right = `${margin}px`
        buttonRef.current.style.top = "auto"
        buttonRef.current.style.left = "auto"
      }

      const windowWidth = window.innerWidth
      const windowHeight = window.innerHeight
      const newPosition = {
        x: windowWidth - margin,
        y: windowHeight - margin,
      }

      setPosition(newPosition)
      setOriginalPosition(newPosition)
      setIsCornerDocked(true)
    }
  }, [isMobile, hasUserMovedButton])

  // Enhanced drag & drop with physics
  const velocity = useRef({ x: 0, y: 0 })
  const lastTime = useRef(0)
  const lastPosition = useRef({ x: 0, y: 0 })
  const animationFrame = useRef<number | null>(null)
  const isDragStarted = useRef(false)

  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault()
    e.stopPropagation()

    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY

    if (animationFrame.current) {
      cancelAnimationFrame(animationFrame.current)
      animationFrame.current = null
    }

    setIsAnimating(false)
    setIsDragging(true)
    isDragStarted.current = true

    if (isCornerDocked && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect()

      buttonRef.current.style.top = `${rect.top}px`
      buttonRef.current.style.left = `${rect.left}px`
      buttonRef.current.style.bottom = "auto"
      buttonRef.current.style.right = "auto"

      setIsCornerDocked(false)
    }

    const buttonRect = buttonRef.current?.getBoundingClientRect()
    if (!buttonRect) return

    const currentX = buttonRect.left + buttonSize / 2
    const currentY = buttonRect.top + buttonSize / 2

    dragStartPos.current = { x: currentX, y: currentY }
    lastPosition.current = { x: clientX, y: clientY }
    lastTime.current = performance.now()
    velocity.current = { x: 0, y: 0 }

    const offsetX = clientX - currentX
    const offsetY = clientY - currentY
    dragStartPos.current.offsetX = offsetX
    dragStartPos.current.offsetY = offsetY

    if (buttonRef.current) {
      buttonRef.current.style.transition = "none"
    }
  }

  const handleDragMove = (clientX: number, clientY: number) => {
    if (!isDragging || isAnimating || !buttonRef.current) return

    const now = performance.now()
    const deltaTime = now - lastTime.current

    if (deltaTime > 0) {
      const deltaX = clientX - lastPosition.current.x
      const deltaY = clientY - lastPosition.current.y

      const newVelX = deltaX / deltaTime
      const newVelY = deltaY / deltaTime

      velocity.current.x = velocity.current.x * 0.8 + newVelX * 0.2
      velocity.current.y = velocity.current.y * 0.8 + newVelY * 0.2
    }

    const newX = clientX - (dragStartPos.current.offsetX || 0)
    const newY = clientY - (dragStartPos.current.offsetY || 0)

    const halfSize = buttonSize / 2

    const navbarHeight = getNavbarHeight()
    const windowHeight = window.innerHeight
    const minY = navbarHeight + 8 + halfSize
    const maxY = windowHeight - 8 - halfSize // Removed artificial 100px bottom wall

    const constrainedY = Math.max(minY, Math.min(maxY, newY))

    buttonRef.current.style.left = `${newX - halfSize}px`
    buttonRef.current.style.top = `${constrainedY - halfSize}px`

    setPosition({ x: newX, y: constrainedY })

    lastPosition.current = { x: clientX, y: clientY }
    lastTime.current = now
  }

  const handleDragEnd = () => {
    if (!isDragStarted.current || isAnimating || !buttonRef.current) {
      setIsDragging(false)
      isDragStarted.current = false
      return
    }

    setHasUserMovedButton(true)
    setIsDragging(false)
    isDragStarted.current = false
    setIsAnimating(true)

    const buttonRect = buttonRef.current?.getBoundingClientRect()
    const halfSize = buttonSize / 2
    const currentX = buttonRect.left + halfSize
    const currentY = buttonRect.top + halfSize

    startFlingAnimation(currentX, currentY, velocity.current.x, velocity.current.y)
  }

  const startFlingAnimation = (startX: number, startY: number, velX: number, velY: number) => {
    if (!buttonRef.current) return

    const windowWidth = window.innerWidth
    const windowHeight = window.innerHeight
    const halfSize = buttonSize / 2
    const margin = 8
    const navbarHeight = getNavbarHeight()

    const friction = 0.97
    const edgeFriction = 0.7
    const bounceMultiplier = 0.12
    const minVelocity = 0.1
    const timeStep = 16
    const overflowLimit = buttonSize * 0.6

    let currentX = startX
    let currentY = startY
    let currentVelX = velX * timeStep
    let currentVelY = velY * timeStep
    let hasHitEdge = false
    let hasBouncedX = false
    let hasBouncedY = false
    let bounceDelayFrames = 0

    const minX = halfSize + margin
    const maxX = windowWidth - halfSize - margin
    const minY = navbarHeight + margin + halfSize
    const maxY = windowHeight - margin - halfSize // Fixed max Y boundary

    const animate = () => {
      currentX += currentVelX
      currentY += currentVelY

      if (!hasHitEdge) {
        currentVelX *= friction
        currentVelY *= friction
      }

      if (
        currentX < minX - overflowLimit ||
        currentX > maxX + overflowLimit ||
        currentY < minY - overflowLimit ||
        currentY > maxY + overflowLimit
      ) {
        bounceDelayFrames++
      }

      if (bounceDelayFrames > 4) {
        if (currentX < minX - overflowLimit && !hasBouncedX) {
          hasBouncedX = true
          hasHitEdge = true
          currentVelX = Math.abs(currentVelX) * bounceMultiplier
        } else if (currentX > maxX + overflowLimit && !hasBouncedX) {
          hasBouncedX = true
          hasHitEdge = true
          currentVelX = -Math.abs(currentVelX) * bounceMultiplier
        }

        if (currentY < minY - overflowLimit && !hasBouncedY) {
          hasBouncedY = true
          hasHitEdge = true
          currentVelY = Math.abs(currentVelY) * bounceMultiplier
        }

        if (currentY > maxY + overflowLimit && !hasBouncedY) {
          hasBouncedY = true
          hasHitEdge = true
          currentVelY = -Math.abs(currentVelY) * bounceMultiplier
        }
      }

      if (hasHitEdge) {
        currentVelX *= edgeFriction
        currentVelY *= edgeFriction
      }

      const isWithinBoundsX = currentX >= minX && currentX <= maxX
      const isWithinBoundsY = currentY >= minY && currentY <= maxY
      const isMovingSlowly = Math.abs(currentVelX) < 0.5 && Math.abs(currentVelY) < 0.5

      if (hasHitEdge && isMovingSlowly && isWithinBoundsX && isWithinBoundsY) {
        if (currentX < windowWidth / 2) {
          currentX = minX
        } else {
          currentX = maxX
        }

        if (currentY < minY) currentY = minY
        if (currentY > maxY) currentY = maxY

        currentVelX = 0
        currentVelY = 0
      }

      buttonRef.current!.style.left = `${currentX - halfSize}px`
      buttonRef.current!.style.top = `${currentY - halfSize}px`

      setPosition({ x: currentX, y: currentY })

      const hasVelocity = Math.abs(currentVelX) > minVelocity || Math.abs(currentVelY) > minVelocity

      if (hasVelocity) {
        animationFrame.current = requestAnimationFrame(animate)
      } else {
        snapToEdge(currentX, currentY)
      }
    }

    animationFrame.current = requestAnimationFrame(animate)
  }

  const snapToEdge = (currentX: number, currentY: number) => {
    if (!buttonRef.current) return

    const windowWidth = window.innerWidth
    const windowHeight = window.innerHeight
    const halfSize = buttonSize / 2
    const cornerMargin = 16
    const edgeMargin = 8
    const navbarHeight = getNavbarHeight()

    const isInBottomZone = currentY > windowHeight - 80

    if (isInBottomZone) {
      const isCloserToLeft = currentX < windowWidth / 2

      buttonRef.current.style.transition = "all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)"

      if (isCloserToLeft) {
        buttonRef.current.style.bottom = `${cornerMargin}px`
        buttonRef.current.style.left = `${cornerMargin}px`
        buttonRef.current.style.top = "auto"
        buttonRef.current.style.right = "auto"
        setPosition({ x: cornerMargin + halfSize, y: windowHeight - cornerMargin - halfSize })
      } else {
        buttonRef.current.style.bottom = `${cornerMargin}px`
        buttonRef.current.style.left = `${windowWidth - cornerMargin - buttonSize}px`
        buttonRef.current.style.top = "auto"
        buttonRef.current.style.right = "auto"
        setPosition({ x: windowWidth - cornerMargin - halfSize, y: windowHeight - cornerMargin - halfSize })
      }

      setIsCornerDocked(true)
    } else {
      const targetX = currentX < windowWidth / 2 ? edgeMargin + halfSize : windowWidth - edgeMargin - halfSize
      const minY = navbarHeight + edgeMargin + halfSize
      const maxY = windowHeight - edgeMargin - halfSize // Fixed max Y for edge snapping
      const targetY = Math.max(minY, Math.min(maxY, currentY))

      buttonRef.current.style.transition = "all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)"
      buttonRef.current.style.left = `${targetX - halfSize}px`
      buttonRef.current.style.top = `${targetY - halfSize}px`
      buttonRef.current.style.bottom = "auto"
      buttonRef.current.style.right = "auto"

      setIsCornerDocked(false)
      setPosition({ x: targetX, y: targetY })
    }

    setTimeout(() => {
      setIsAnimating(false)
    }, 600)
  }

  const handleClick = (e: React.MouseEvent) => {
    if (!isDragging) {
      e.preventDefault()
      e.stopPropagation()
      toggleChatbot()
    }
  }

  // Event handlers
  useEffect(() => {
    if (!isDragging) return

    const handleMouseMove = (e: MouseEvent) => {
      e.preventDefault()
      handleDragMove(e.clientX, e.clientY)
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) {
        e.preventDefault()
        handleDragMove(e.touches[0].clientX, e.touches[0].clientY)
      }
    }

    const handleMouseUp = () => handleDragEnd()
    const handleTouchEnd = () => handleDragEnd()

    document.addEventListener("mousemove", handleMouseMove, { passive: false })
    document.addEventListener("mouseup", handleMouseUp)
    document.addEventListener("touchmove", handleTouchMove, { passive: false })
    document.addEventListener("touchend", handleTouchEnd)

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseup", handleMouseUp)
      document.removeEventListener("touchmove", handleTouchMove)
      document.removeEventListener("touchend", handleTouchEnd)
    }
  }, [isDragging, isAnimating])

  // Cleanup
  useEffect(() => {
    return () => {
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current)
      }
    }
  }, [])

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight * 0.7
      // if (window.scrollY > heroHeight && !isOpen) {

      //   toggleChatbot()
      // }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [isOpen])

  useEffect(() => {
    if (isOpen && messagesContainerRef.current) {
      const container = messagesContainerRef.current

      // Smooth scroll to bottom
      const scrollToBottom = (smooth = true) => {
        requestAnimationFrame(() => {
          container.scrollTo({
            top: container.scrollHeight,
            behavior: smooth ? "smooth" : "auto",
          })
        })
      }

      // Add small delay to ensure DOM is updated after new message
      const scrollTimeout = setTimeout(() => {
        scrollToBottom(true)
      }, 50)

      return () => clearTimeout(scrollTimeout)
    }
  }, [messages, isOpen, isLoading, showRatingDrawer, adminTyping]) // Added adminTyping to dependencies for auto-scroll when consultant starts typing

  useEffect(() => {
    if (isOpen && messagesContainerRef.current && isMobile) {
      const container = messagesContainerRef.current
      const keyboardOpened = keyboardOffset > 0 && prevKeyboardOffsetRef.current === 0
      const keyboardClosed = keyboardOffset === 0 && prevKeyboardOffsetRef.current > 0

      // When keyboard opens, scroll to bottom so user sees latest messages
      if (keyboardOpened) {
        requestAnimationFrame(() => {
          container.scrollTo({
            top: container.scrollHeight,
            behavior: "auto", // Instant scroll when keyboard opens
          })
        })
      }

      // When keyboard closes, maintain scroll position without jump
      if (keyboardClosed) {
        // Small delay to let layout settle
        setTimeout(() => {
          container.scrollTo({
            top: container.scrollHeight,
            behavior: "smooth",
          })
        }, 100)
      }

      prevKeyboardOffsetRef.current = keyboardOffset
    }
  }, [keyboardOffset, isOpen, isMobile])

  const toggleChatbot = () => {
    const newIsOpen = !isOpen
    setIsOpen(newIsOpen)

    if (newIsOpen) {
      setWasOpenBefore(true)
      const navbar = document.querySelector("header")
      document.body.style.overflow = "hidden"
      document.documentElement.style.overflow = "hidden"
      if (navbar) (navbar as HTMLElement).style.display = "none"
    } else {
      document.body.style.overflow = ""
      document.documentElement.style.overflow = ""
      const navbar = document.querySelector("header")
      if (navbar) (navbar as HTMLElement).style.display = ""
    }
  }

  const [hasSeenNotifications, setHasSeenNotifications] = useState(true)

  useEffect(() => {
    if (unreadCount > 0 && !isOpen) {
      setHasSeenNotifications(false)
    } else if (isOpen || unreadCount === 0) {
      setHasSeenNotifications(true)
    }
  }, [isOpen, unreadCount])

  useEffect(() => {
    return () => {
      if (badgeVisibilityTimeoutRef.current) {
        clearTimeout(badgeVisibilityTimeoutRef.current)
      }
    }
  }, [])

  // Removed logic for liveChatRef.current.unreadCount

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim() === "") return

    if (isLiveChatMode) {
      if (userInfo && liveChatId) {
        sendLiveChatMessageInAI(input)
        setInput("")
      }
    } else {
      // Normalny tryb AI
      handleSubmit(e)
    }

    requestAnimationFrame(() => {
      textareaRef.current?.focus()
    })
  }

  const handleQuickAction = (text: string) => {
    const evt = { target: { value: text } } as any
    handleInputChange(evt)
    setTimeout(() => handleSubmit({ preventDefault: () => {} } as any), 50)
  }

  // Auto-resize textarea
  useEffect(() => {
    const el = textareaRef.current
    if (!el) return

    el.style.height = "auto"
    el.style.height = el.scrollHeight + "px"
  }, [input])

  const insertAtCursor = (snippet: string) => {
    const el = textareaRef.current
    if (!el) return
    const start = el.selectionStart ?? input.length
    const end = el.selectionEnd ?? input.length
    const next = input.slice(0, start) + snippet + input.slice(end)
    setInput(next)
    requestAnimationFrame(() => {
      el.focus()
      const pos = start + snippet.length
      el.selectionStart = pos
      el.selectionEnd = pos
    })
  }

  const chatbotVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.25, ease: "easeOut" } },
    exit: { opacity: 0, y: 20, scale: 0.98, transition: { duration: 0.2, ease: "easeIn" } },
  }

  const tooltipContent = { title: "Potrzebujesz wsparcia?", message: "Zapytaj asystenta AI" }

  const quickActions = [
    { text: "Strona internetowa", icon: Globe },
    { text: "Social Media", icon: Share2 },
    { text: "Branding", icon: Palette },
    { text: "Więcej", icon: Plus, isMore: true },
  ]

  const allQuickActions = [
    { text: "Aplikacje webowe", icon: Code },
    { text: "Druk i reklama", icon: Printer },
    { text: "SEO", icon: TrendingUp },
    { text: "Rozwiązania AI", icon: Bot },
    { text: "Mniej", icon: Minus, isLess: true },
  ]

  const badgeVisibilityTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const handleInputChangeWithLiveChat = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      handleInputChange(e)

      if (isLiveChatMode) {
        // Handle typing indicators for livechat in AI tab
        if (liveChatTypingTimeout) {
          clearTimeout(liveChatTypingTimeout)
        }

        const timeout = setTimeout(() => {
          // Typing stopped
        }, 2000)

        setLiveChatTypingTimeout(timeout)
      }
    },
    [handleInputChange, isLiveChatMode, liveChatTypingTimeout],
  )

  useEffect(() => {
    // If unread count increased, show badge
    if (unreadCount > lastKnownUnreadCount) {
      setShowUnreadBadge(true)
      setLastKnownUnreadCount(unreadCount)
    }

    // If unread count decreased to 0, hide badge after a short delay to avoid flicker
    if (unreadCount === 0 && lastKnownUnreadCount > 0) {
      if (badgeVisibilityTimeoutRef.current) {
        clearTimeout(badgeVisibilityTimeoutRef.current)
      }

      badgeVisibilityTimeoutRef.current = setTimeout(() => {
        setShowUnreadBadge(false)
        setLastKnownUnreadCount(0)
      }, 300) // Small delay to prevent flicker
    }

    // If unread count decreased but not to 0, update last known count
    if (unreadCount < lastKnownUnreadCount && unreadCount > 0) {
      setLastKnownUnreadCount(unreadCount)
    }
  }, [unreadCount, lastKnownUnreadCount])

  // Handle keydown for textarea
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      onSubmit(e as any) // Cast to any to satisfy onSubmit type
    }
  }

  // Function to handle connecting with consultant, similar to handleManualSwitchToLiveChat
  const handleConnectWithConsultant = useCallback(() => {
    console.log("[v0] Connect with consultant button clicked")
    handleManualSwitchToLiveChat() // Reusing the existing logic
  }, [handleManualSwitchToLiveChat])

  return (
    <TooltipProvider>
      <>
        {/* Floating toggle */}
        <div
          ref={buttonRef}
          className={`fixed z-50 chatbot-button ${isDragging ? "dragging" : ""} ${isAnimating ? "animating" : ""}`}
          style={{
            transform: isDragging ? "scale(1.1)" : "scale(1)",
            width: `${buttonSize}px`,
            height: `${buttonSize}px`,
            transition: isDragging ? "none" : "transform 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
            visibility: isOpen ? "hidden" : "visible",
          }}
        >
          <div className="relative">
            {unreadCount > 0 && !isOpen && (
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center shadow-lg border-2 border-white animate-pulse z-[60]">
                <span className="text-white text-xs font-bold">{unreadCount > 9 ? "9+" : unreadCount}</span>
              </div>
            )}

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  onMouseDown={handleDragStart}
                  onTouchStart={handleDragStart}
                  onClick={handleClick}
                  className="shadow-lg flex items-center justify-center relative overflow-hidden select-none"
                  style={{
                    touchAction: "none",
                    width: `${buttonSize}px`,
                    height: `${buttonSize}px`,
                    borderRadius: "50%",
                    background: "#3278f5",
                    border: "none",
                    color: "white",
                  }}
                  aria-label="Przeciągnij aby przesunąć lub kliknij aby otworzyć czat"
                >
                  <MessageCircle size={iconSize} />
                </Button>
              </TooltipTrigger>
              <TooltipContent
                side="left"
                className="bg-gray-900 text-white text-sm px-3 py-2 rounded-lg shadow-lg border-2 border-white"
              >
                Czat z Konsultantem
              </TooltipContent>
            </Tooltip>
          </div>
        </div>

        {/* Chat window */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              ref={chatWindowRef}
              variants={chatbotVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className={`fixed inset-0 bg-white z-40 flex flex-col modern-chat-window ${isMobile ? "fullscreen-chat" : ""}`}
            >
              {/* Header - minimalistyczny i elegancki */}
              <div className="bg-white border-b border-gray-100 rounded-t-3xl">
                <div className="flex items-center justify-between p-3 sm:p-4 gap-2">
                  {/* Lewa strona - avatar i nazwa */}
                  <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                    <div className="relative transition-all duration-300">
                      {connectionState === "connected" ? (
                        <div className="w-8 h-8 rounded-full flex items-center justify-center bg-emerald-500 animate-in fade-in duration-300">
                          <MessageCircle className="w-4 h-4 text-white" />
                        </div>
                      ) : (
                        <div className="w-8 h-8 rounded-full flex items-center justify-center bg-blue-500">
                          <Bot className="w-4 h-4 text-white" />
                        </div>
                      )}
                      <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 rounded-full border-2 border-white"></div>
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="text-sm font-medium text-gray-900 truncate transition-all duration-300">
                        {connectionState === "connected" ? (
                          <span className="animate-in fade-in duration-300">Konsultant</span>
                        ) : (
                          <>
                            <span className="hidden sm:inline">Reklamour AI</span>
                            <span className="sm:hidden">Reklamour</span>
                          </>
                        )}
                      </span>
                      <span className="text-xs text-gray-500">Online</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
                    {(liveChatStatus === "closed" || showNewChatButton) && (
                      <button
                        onClick={startNewChat}
                        className="px-2.5 py-1 sm:px-3 sm:py-1.5 text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-full transition-all duration-200 flex items-center justify-center gap-1.5 shadow-sm hover:shadow-md whitespace-nowrap"
                      >
                        <RefreshCw className="w-3 h-3" />
                        <span className="text-[10px] sm:text-xs">Nowy czat</span>
                      </button>
                    )}

                    {connectionState === "idle" &&
                      !isLiveChatMode &&
                      !waitingForName &&
                      !(liveChatStatus === "closed" || showNewChatButton) && (
                        <button
                          onClick={handleConnectWithConsultant}
                          className="relative px-2.5 py-1 sm:px-3 sm:py-1.5 text-xs font-semibold text-white bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 rounded-full transition-all duration-200 flex flex-col items-center justify-center shadow-lg hover:shadow-xl whitespace-nowrap overflow-hidden"
                        >
                          <div className="absolute inset-0 rounded-full overflow-hidden">
                            <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                          </div>
                          <span className="relative text-[8px] sm:text-[9px] leading-tight opacity-80">Połącz z</span>
                          <span className="relative text-[10px] sm:text-xs leading-tight">Konsultantem</span>
                        </button>
                      )}

                    {connectionState === "connecting" && (
                      <button
                        disabled
                        className="px-2.5 py-1 sm:px-3 sm:py-1.5 text-xs font-semibold text-gray-600 bg-gray-200 rounded-full transition-all duration-300 flex items-center justify-center gap-1.5 shadow-sm whitespace-nowrap animate-in fade-in duration-300"
                      >
                        <svg
                          className="animate-spin h-3 w-3 sm:h-3.5 sm:w-3.5"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        <span className="text-[10px] sm:text-xs">Łączenie...</span>
                      </button>
                    )}

                    {connectionState === "connected" && (
                      <button
                        disabled
                        className="px-2.5 py-1 sm:px-3 sm:py-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 rounded-full transition-all duration-300 flex items-center justify-center gap-1.5 shadow-sm whitespace-nowrap animate-in fade-in duration-300"
                      >
                        <svg
                          className="h-3 w-3 sm:h-3.5 sm:w-3.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-[10px] sm:text-xs">Połączono</span>
                      </button>
                    )}

                    {/* Prawa strona - zamknij */}
                    <button
                      onClick={toggleChatbot}
                      className="w-8 h-8 sm:w-7 sm:h-7 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors flex-shrink-0"
                      aria-label="Zamknij czat"
                    >
                      <X className="h-4 w-4 sm:h-3.5 sm:w-3.5 text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div
                ref={messagesContainerRef}
                className="flex-1 overflow-y-auto relative bg-gray-50 pt-4 pb-6 chat-messages"
                style={{
                  paddingBottom: isMobile && keyboardOffset > 0 ? `${keyboardOffset + 80}px` : "10px",
                  scrollBehavior: "smooth",
                }}
              >
                {/* AI tab content */}
                <>
                  {/* Render name form as a message */}
                  {messages.map((message) => {
                    if (message.isNameForm) {
                      return null
                    }

                    // Skip rendering rating UI if drawer is open or user already rated
                    if (message.showRating && (hasUserRated || showRatingDrawer)) {
                      return null
                    }

                    return (
                      <motion.div // Added motion.div for animation
                        key={message.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className={`flex ${message.role === "user" ? "justify-end" : "justify-start"} mb-4 px-4`}
                      >
                        {message.role === "assistant" && !message.isError && !message.isNameForm && (
                          <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1 mr-2 ${
                              message.isConsultant ? "bg-emerald-600" : "bg-gradient-to-br from-slate-800 to-slate-600"
                            }`}
                          >
                            {message.isConsultant ? (
                              <MessageCircle className="w-3 h-3 text-white" />
                            ) : (
                              <Bot className="w-3 h-3 text-white" />
                            )}
                          </div>
                        )}
                        <div
                          className={`max-w-xs lg:max-w-md ${
                            message.role === "user"
                              ? "px-4 py-2 rounded-2xl shadow-sm bg-blue-600"
                              : message.role === "system"
                                ? message.isError
                                  ? "px-4 py-2 rounded-2xl shadow-md bg-white border border-gray-200"
                                  : "px-3 py-1.5 rounded-full bg-gray-100/80 text-gray-500 text-center mx-auto flex items-center gap-1.5 text-xs"
                                : "px-4 py-2 rounded-2xl shadow-sm bg-white text-gray-800"
                          }`}
                          style={message.role === "user" ? { color: "white", backgroundColor: "#2563eb" } : {}}
                        >
                          {message.isConsultant && (
                            <div className="text-xs text-emerald-600 font-medium mb-1">Konsultant</div>
                          )}

                          {message.role === "system" && !message.isError && !message.isNameForm && (
                            <div className="text-xs text-gray-500 mt-1"></div>
                          )}
                          {message.role === "system" && message.isError && (
                            <div className="flex items-center gap-2 mb-2 pb-2 border-b border-gray-100">
                              <div className="w-7 h-7 rounded-full bg-red-50 flex items-center justify-center">
                                <Bot className="w-3.5 h-3.5 text-red-500" />
                              </div>
                              <span className="text-xs font-semibold text-red-600">AI ma przerwę</span>
                            </div>
                          )}

                          <div className="flex-1 min-w-0">
                            {!(message.showRating && hasUserRated) && (
                              <div
                                className={`leading-relaxed flex items-center ${
                                  message.isError
                                    ? "text-sm text-gray-600"
                                    : message.role === "user"
                                      ? "text-sm text-white"
                                      : message.role === "system"
                                        ? "text-xs text-gray-500"
                                        : "text-sm text-gray-800"
                                }`}
                              >
                                <span
                                  className={
                                    message.role === "assistant" && message.isStreaming ? "streaming-text" : ""
                                  }
                                  dangerouslySetInnerHTML={{
                                    __html:
                                      (message.isStreaming && message.displayedContent !== undefined
                                        ? message.displayedContent
                                        : message.content
                                      )?.replace(/\\n/g, "<br>") || "",
                                  }}
                                />
                                {message.content === "Oczekiwanie na konsultanta" && (
                                  <div className="w-3 h-3 border-[1.5px] border-gray-400 border-t-transparent rounded-full animate-spin ml-1.5"></div>
                                )}
                              </div>
                            )}
                          </div>

                          {/* Removed old rating UI from here as it's now handled by the drawer */}
                          {message.isError && (
                            <div className="mt-2.5 space-y-1.5">
                              <p className="text-xs text-gray-500">
                                Spróbuj ponownie za chwilę lub skontaktuj się z nami.
                              </p>
                              <button
                                onClick={() => switchToLiveChatMode()}
                                className="w-full px-2.5 py-1.5 bg-gray-900 text-white text-xs font-medium rounded-lg hover:bg-gray-800 transition-all duration-200"
                              >
                                Połącz z konsultantem
                              </button>
                              <button
                                onClick={() => window.open("https://wa.me/48123456789", "_blank")}
                                className="w-full px-2.5 py-1.5 bg-emerald-500 text-white text-xs font-medium rounded-lg hover:bg-emerald-600 transition-all duration-200"
                              >
                                WhatsApp
                              </button>
                            </div>
                          )}
                        </div>
                      </motion.div> // End motion.div
                    )
                  })}

                  {isLoading && !isLiveChatMode && (
                    <div className="flex justify-start mb-4 px-4">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1 mr-2 bg-gradient-to-br from-slate-800 to-slate-600">
                        <Bot className="w-3 h-3 text-white" />
                      </div>
                      <div className="bg-white px-4 py-3 rounded-2xl shadow-sm flex items-center">
                        <div className="modern-typing-indicator">
                          <span className="typing-dot"></span>
                          <span className="typing-dot"></span>
                          <span className="typing-dot"></span>
                        </div>
                      </div>
                    </div>
                  )}

                  {isLiveChatMode && adminTyping && (
                    <div className="flex justify-start mb-4 px-4">
                      <div className="w-6 h-6 rounded-full bg-emerald-600 flex items-center justify-center flex-shrink-0 mt-1 mr-2">
                        <MessageCircle className="w-3 h-3 text-white" />
                      </div>
                      <div className="bg-white px-4 py-2 rounded-2xl shadow-sm">
                        <div className="text-sm text-gray-500 italic">Konsultant pisze...</div>
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </>
              </div>

              <RatingDrawer
                isOpen={showRatingDrawer}
                onClose={() => setShowRatingDrawer(false)}
                onSubmit={handleRatingSubmit}
                isSubmitting={isSubmittingRating}
                isChatOpen={isOpen}
              />

              {/* Input area */}
              {!waitingForName && (
                <div
                  className="bg-white border-t border-gray-100 p-3 sm:p-4"
                  style={{
                    position: isMobile && keyboardOffset > 0 ? "fixed" : "relative",
                    bottom: isMobile && keyboardOffset > 0 ? `${keyboardOffset}px` : "auto",
                    left: isMobile && keyboardOffset > 0 ? "0" : "auto",
                    right: isMobile && keyboardOffset > 0 ? "0" : "auto",
                    zIndex: isMobile && keyboardOffset > 0 ? 1000 : "auto",
                  }}
                >
                  <form onSubmit={onSubmit} className="relative">
                    <div className="flex items-center gap-2 bg-gray-50 rounded-2xl border border-gray-200 focus-within:border-gray-300 px-3 py-1.5 sm:py-2">
                      <div className="flex items-center gap-1">
                        <Popover open={emojiOpen} onOpenChange={setEmojiOpen}>
                          <PopoverTrigger asChild>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              className="h-6 w-6 text-gray-400 hover:text-gray-600 hover:bg-transparent p-0"
                            >
                              <Smile className="h-4 w-4" />
                              <span className="sr-only">Wstaw emotkę</span>
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-60 p-2">
                            <div className="grid grid-cols-6 gap-1">
                              {["🙂", "😉", "👍", "🚀", "✨", "✅", "📈", "🧩", "💬", "📣", "🛠️", "💡"].map((e) => (
                                <button
                                  key={e}
                                  type="button"
                                  className="text-xl p-1 rounded hover:bg-gray-100"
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
                          <Paperclip className="h-4 w-4" />
                          <span className="sr-only">Załącz plik</span>
                        </Button>
                      </div>

                      <textarea
                        ref={textareaRef}
                        value={input}
                        onChange={handleInputChangeWithLiveChat}
                        onKeyDown={handleKeyDown}
                        placeholder={isLiveChatMode ? "Napisz wiadomość do konsultanta..." : "Wyślij wiadomość..."}
                        className="flex-1 resize-none bg-transparent text-sm placeholder-gray-500 focus:outline-none max-h-16 sm:max-h-20 leading-tight sm:leading-5"
                        rows={1}
                        readOnly={isLiveChatMode && liveChatStatus === "closed"}
                      />
                      <button
                        type="submit"
                        disabled={!input.trim() || isLoading || (isLiveChatMode && liveChatStatus === "closed")}
                        className="h-6 w-6 rounded-full flex items-center justify-center flex-shrink-0 transition-colors bg-gray-800 hover:bg-black disabled:bg-gray-300 disabled:cursor-not-allowed"
                        onMouseDown={(e) => e.preventDefault()}
                      >
                        {isLoading && isStreamingContent ? ( // Show loading spinner only when streaming
                          <div className="animate-spin rounded-full h-3 w-3 border border-white border-t-transparent" />
                        ) : (
                          <svg className="h-3 w-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 10l7-7m0 0l7 7m-7-10v18"
                            />
                          </svg>
                        )}
                        <span className="sr-only">Wyślij wiadomość</span>
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Name Modal */}
        {showNameModal && (
          <div
            className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${
              isModalClosing ? "animate-modal-backdrop-out" : "animate-modal-backdrop-in"
            }`}
            style={{
              backgroundColor: "rgba(0, 0, 0, 0.75)",
              backdropFilter: "brightness(0.7)",
            }}
          >
            <div
              className={`bg-white rounded-2xl shadow-2xl max-w-sm w-full overflow-hidden ${
                isModalClosing ? "animate-modal-slide-down" : "animate-modal-slide-up"
              }`}
              style={{
                willChange: "transform, opacity",
              }}
            >
              {/* Header with gradient accent */}
              <div className="relative bg-gradient-to-br from-emerald-500 to-emerald-600 px-6 py-5">
                <button
                  onClick={() => {
                    setIsModalClosing(true)
                    setTimeout(() => {
                      setShowNameModal(false)
                      setIsModalClosing(false)
                      setConnectionState("idle")
                      setIsLiveChatMode(false)
                      setShowUserInfoForm(false)
                      setWaitingForName(false)
                    }, 200)
                  }}
                  className="absolute top-3 right-3 text-white/80 hover:text-white transition-colors p-1.5 hover:bg-white/10 rounded-lg"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <MessageCircle className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Połącz z konsultantem</h3>
                    <p className="text-xs text-white/90">Jesteśmy online i gotowi pomóc</p>
                  </div>
                </div>
              </div>

              {/* Form content */}
              <form onSubmit={handleUserInfoSubmitInAI} className="p-6 space-y-5">
                <div>
                  <label htmlFor="name-input" className="block text-sm font-semibold text-gray-900 mb-2">
                    Jak mamy się do Ciebie zwracać?
                  </label>
                  <input
                    id="name-input"
                    type="text"
                    value={formData.contact}
                    onChange={(e) => setFormData({ contact: e.target.value })}
                    onFocus={(e) => {
                      setTimeout(() => {
                        e.target.scrollIntoView({ behavior: "smooth", block: "center" })
                      }, 300)
                    }}
                    className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm transition-all placeholder:text-gray-400 ${
                      formError ? "border-red-300 bg-red-50/50" : "border-gray-200 bg-gray-50/50 hover:border-gray-300"
                    }`}
                    placeholder="Twoje imię"
                  />
                  {formError && (
                    <p className="text-xs text-red-600 mt-2 flex items-center gap-1.5">
                      <span className="inline-block w-1 h-1 bg-red-600 rounded-full" />
                      {formError}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={!formData.contact.trim()}
                  className="w-full px-4 py-3 text-sm font-semibold text-white bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed rounded-xl transition-all duration-150 flex items-center justify-center gap-2 shadow-sm hover:shadow-md active:scale-[0.98]"
                  style={{ willChange: "transform" }}
                >
                  <MessageCircle className="w-4 h-4" />
                  Rozpocznij rozmowę
                </button>

                <p className="text-xs text-gray-500 text-center">Odpowiemy w ciągu kilku minut</p>
              </form>
            </div>
          </div>
        )}

        <style jsx global>{`
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
  .font-inter {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  }

  /* Modal Animations */
  @keyframes modal-backdrop-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  .animate-modal-backdrop-in {
    animation: modal-backdrop-in 0.2s ease-out forwards;
  }
  @keyframes modal-backdrop-out {
    from { opacity: 1; }
    to { opacity: 0; }
  }
  .animate-modal-backdrop-out {
    animation: modal-backdrop-out 0.2s ease-in forwards;
  }

  @keyframes modal-slide-up {
    from { transform: translateY(20px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }
  .animate-modal-slide-up {
    animation: modal-slide-up 0.25s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
  }
  @keyframes modal-slide-down {
    from { transform: translateY(0); opacity: 1; }
    to { transform: translateY(20px); opacity: 0; }
  }
  .animate-modal-slide-down {
    animation: modal-slide-down 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
  }

  /* Rotating border animation for button */
  @keyframes spin-border {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  .animate-spin-border {
    animation: spin-border 1.5s linear infinite;
  }

          @keyframes edge-light {
            0% {
              background: conic-gradient(
                from 0deg,
                transparent 0%,
                transparent 70%,
                rgba(255, 255, 255, 0.4) 85%,
                rgba(255, 255, 255, 0.8) 92.5%,
                rgba(255, 255, 255, 0.4) 100%
              );
            }
            100% {
              background: conic-gradient(
                from 360deg,
                transparent 0%,
                transparent 70%,
                rgba(255, 255, 255, 0.4) 85%,
                rgba(255, 255, 255, 0.8) 92.5%,
                rgba(255, 255, 255, 0.4) 100%
              );
            }
          }

          .animate-edge-light {
            animation: edge-light 2s linear infinite;
          }

          @keyframes rotating-border {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }

  /* Removed all broken border animations, added clean shimmer effect */
  @keyframes shimmer {
    0% {
      transform: translateX(-100%);
    }
    100% {
      transform: translateX(100%);
    }
  }
  
  .animate-shimmer {
    animation: shimmer 3s ease-in-out infinite;
  }

  /* Typing indicator animation */
  .modern-typing-indicator {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  /* Zmieniono animację kropek na sekwencyjne skakanie */
  .typing-dot {
    width: 6px;
    height: 6px;
    background-color: #9ca3af;
    border-radius: 50%;
    animation: typing-bounce 1.2s ease-in-out infinite;
  }

  .typing-dot:nth-child(1) {
    animation-delay: 0s;
  }

  .typing-dot:nth-child(2) {
    animation-delay: 0.2s;
  }

  .typing-dot:nth-child(3) {
    animation-delay: 0.4s;
  }

  @keyframes typing-bounce {
    0%, 60%, 100% { 
      transform: translateY(0);
    }
    30% { 
      transform: translateY(-6px);
    }
  }

  /* Animacja pisania dla nowych wiadomości AI */
  .typewriter-animation {
    animation: typewriter-reveal 0.4s ease-out forwards;
  }

  @keyframes typewriter-reveal {
    0% {
      opacity: 0;
      filter: blur(4px);
      transform: translateY(4px);
    }
    100% {
      opacity: 1;
      filter: blur(0);
      transform: translateY(0);
    }
  }

  /* Streaming text animation */
  .streaming-text {
    display: inline;
  }

  /* Removed streaming cursor as per the update */
  
`}</style>
      </>
    </TooltipProvider>
  )
}
