"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight, Globe, Smartphone, Palette, Code, BarChart, Megaphone, ExternalLink } from "lucide-react"

interface CardData {
  id: number
  title: string
  subtitle: string
  description: string
  imageUrl: string
  icon: string
  colors: {
    primary: string
    secondary: string
    text: string
    shadow: string
  }
}

// Portfolio data adapted for Reklamour
const initialCards: CardData[] = [
  {
    id: 1,
    title: "SKLEP ONLINE",
    subtitle: "E-commerce Platform",
    description:
      "Nowoczesna platforma e-commerce z zaawansowanym systemem zarządzania produktami i płatnościami online.",
    imageUrl: "/images/portfolio-ecommerce.png",
    icon: "globe",
    colors: {
      primary: "#1a1a1a",
      secondary: "#333333",
      text: "#ffffff",
      shadow: "rgba(0, 0, 0, 0.5)",
    },
  },
  {
    id: 2,
    title: "APLIKACJA MOBILNA",
    subtitle: "Mobile App Development",
    description: "Responsywna aplikacja mobilna z intuicyjnym interfejsem użytkownika i zaawansowanymi funkcjami.",
    imageUrl: "/images/portfolio-mobile-app.png",
    icon: "smartphone",
    colors: {
      primary: "#0f2b46",
      secondary: "#1e4976",
      text: "#ffffff",
      shadow: "rgba(15, 43, 70, 0.6)",
    },
  },
  {
    id: 3,
    title: "IDENTYFIKACJA WIZUALNA",
    subtitle: "Brand Identity",
    description: "Kompleksowa identyfikacja wizualna marki obejmująca logo, kolorystykę i materiały promocyjne.",
    imageUrl: "/images/portfolio-brand-identity.png",
    icon: "palette",
    colors: {
      primary: "#2d4a22",
      secondary: "#4a7a38",
      text: "#ffffff",
      shadow: "rgba(45, 74, 34, 0.6)",
    },
  },
  {
    id: 4,
    title: "SYSTEM CRM",
    subtitle: "Custom Development",
    description: "Zaawansowany system CRM dostosowany do specyficznych potrzeb biznesowych klienta.",
    imageUrl: "/images/portfolio-crm-system.png",
    icon: "code",
    colors: {
      primary: "#5a3a31",
      secondary: "#8c5b4a",
      text: "#ffffff",
      shadow: "rgba(90, 58, 49, 0.6)",
    },
  },
  {
    id: 5,
    title: "KAMPANIA REKLAMOWA",
    subtitle: "Digital Marketing",
    description: "Kompleksowa kampania marketingowa w mediach społecznościowych z analizą wyników.",
    imageUrl: "/images/portfolio-marketing-campaign.png",
    icon: "megaphone",
    colors: {
      primary: "#1a3a5f",
      secondary: "#2d5f8a",
      text: "#ffffff",
      shadow: "rgba(26, 58, 95, 0.6)",
    },
  },
]

interface CardProps {
  card: CardData
  index: number
  removeCard: (id: number) => void
  getIconComponent: (iconName: string) => JSX.Element
  totalCards: number
}

function Card({ card, index, removeCard, getIconComponent, totalCards }: CardProps) {
  const zIndex = totalCards - index
  const yOffset = index * 20 // Zmniejszone dla mobile
  const xOffset = index * 3 // Zmniejszone dla mobile

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 60, x: xOffset }}
      animate={{
        opacity: 1,
        y: yOffset,
        x: xOffset,
        scale: 1 - index * 0.03,
        rotateZ: index * -2,
      }}
      exit={{
        opacity: 0,
        transition: { duration: 0.2 },
      }}
      transition={{
        type: "spring",
        stiffness: 500,
        damping: 50,
        mass: 1,
      }}
      style={{
        zIndex,
        boxShadow: `0 ${6 + index * 3}px ${18 + index * 6}px ${card.colors.shadow}`,
        backgroundColor: card.colors.primary,
      }}
      className="absolute left-0 top-0 h-full w-full cursor-grab overflow-hidden rounded-xl active:cursor-grabbing"
      drag={index === 0}
      dragConstraints={{ top: 0, bottom: 0, left: 0, right: 0 }}
      dragElastic={0.6}
      onDragEnd={(_, info) => {
        if (index === 0) {
          const distance = Math.sqrt(Math.pow(info.offset.x, 2) + Math.pow(info.offset.y, 2))
          if (distance > 100) {
            removeCard(card.id)
          }
        }
      }}
      whileDrag={{
        scale: 1.03,
        boxShadow: `0 ${9 + index * 3}px ${24 + index * 6}px ${card.colors.shadow}`,
      }}
    >
      <motion.div
        className="relative flex h-full flex-col overflow-hidden rounded-xl"
        style={{ color: card.colors.text }}
      >
        {/* Card Header */}
        <div className="flex items-center justify-between p-2">
          <div className="rounded-full bg-opacity-20 p-1.5" style={{ backgroundColor: `${card.colors.text}20` }}>
            {getIconComponent(card.icon)}
          </div>
          <div className="rounded-full bg-opacity-20 p-1.5" style={{ backgroundColor: `${card.colors.text}20` }}>
            <ExternalLink className="h-3 w-3" />
          </div>
        </div>

        {/* Card Title */}
        <div className="px-2 py-1">
          <h2 className="text-sm font-bold leading-tight">{card.title}</h2>
          <h3 className="text-xs font-medium" style={{ color: `${card.colors.text}99` }}>
            {card.subtitle}
          </h3>
        </div>

        {/* Card Image */}
        <div className="mt-1 overflow-hidden px-2">
          <div
            className="aspect-video w-full overflow-hidden rounded-lg bg-cover bg-center"
            style={{
              backgroundImage: `url(${card.imageUrl})`,
              boxShadow: `0 6px 18px ${card.colors.shadow}`,
            }}
          />
        </div>

        {/* Card Footer */}
        <div className="mt-auto p-2">
          <div
            className="rounded-full px-2 py-0.5 text-xs"
            style={{
              backgroundColor: `${card.colors.text}20`,
              display: "inline-flex",
              alignItems: "center",
              gap: "0.25rem",
            }}
          >
            {getIconComponent(card.icon)}
            {card.subtitle}
          </div>
          <p className="mt-2 text-xs opacity-80 leading-relaxed line-clamp-2">{card.description}</p>
        </div>

        {/* Drag indicator for the top card */}
        {index === 0 && (
          <div className="absolute bottom-1 left-1/2 flex -translate-x-1/2 flex-col items-center">
            <motion.div
              className="h-0.5 w-6 rounded-full"
              style={{ backgroundColor: `${card.colors.text}40` }}
              animate={{ y: [0, 3, 0] }}
              transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}
            />
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}

export default function CardStack() {
  const [cards, setCards] = useState<CardData[]>(initialCards)

  const removeCard = (id: number) => {
    setCards((prevCards) => {
      const newCards = prevCards.filter((card) => card.id !== id)
      const maxId = Math.max(...prevCards.map((card) => card.id))

      // Cycle through the original cards when creating new ones
      const originalIndex = maxId % initialCards.length
      const newCard = {
        ...initialCards[originalIndex],
        id: maxId + 1,
      }

      return [...newCards, newCard]
    })
  }

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case "globe":
        return <Globe className="h-3 w-3" />
      case "smartphone":
        return <Smartphone className="h-3 w-3" />
      case "palette":
        return <Palette className="h-3 w-3" />
      case "code":
        return <Code className="h-3 w-3" />
      case "chart":
        return <BarChart className="h-3 w-3" />
      case "megaphone":
        return <Megaphone className="h-3 w-3" />
      default:
        return <ArrowUpRight className="h-3 w-3" />
    }
  }

  return (
    <div className="relative h-[280px] w-full max-w-[200px] mx-auto">
      <AnimatePresence mode="popLayout">
        {cards.slice(0, 3).map((card, index) => (
          <Card
            key={card.id}
            card={card}
            index={index}
            removeCard={removeCard}
            getIconComponent={getIconComponent}
            totalCards={Math.min(cards.length, 3)}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}
