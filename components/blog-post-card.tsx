"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Clock } from "lucide-react"
import Link from "next/link"

interface BlogPostCardProps {
  title: string
  category: string
  image: string
  excerpt: string
  date: string
  readTime: string
  slug: string
}

export default function BlogPostCard({ title, category, image, excerpt, date, readTime, slug }: BlogPostCardProps) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ type: "spring", stiffness: 300 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Link href={`/blog/${slug}`}>
        <Card className="overflow-hidden border-gray-200 bg-white shadow-md hover:shadow-lg transition-shadow h-full">
          <div className="relative h-48 overflow-hidden">
            <img
              src={image || "/placeholder.svg"}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
            />
            <div className="absolute top-0 left-0 m-3">
              <span className="inline-block bg-[#8A4FFF]/90 text-white text-xs px-2 py-1 rounded backdrop-blur-sm">
                {category}
              </span>
            </div>
          </div>
          <CardContent className="p-4">
            <h3 className="font-semibold text-lg mb-2 text-gray-800 line-clamp-2">{title}</h3>
            <p className="text-gray-600 text-sm mb-4 line-clamp-3">{excerpt}</p>
            <div className="flex items-center justify-between text-xs text-gray-500">
              <div className="flex items-center">
                <Clock className="h-3 w-3 mr-1" />
                <span>{readTime}</span>
              </div>
              <span>{date}</span>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  )
}
