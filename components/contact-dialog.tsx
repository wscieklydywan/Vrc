"use client"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MessageCircle, User } from "lucide-react"
import { motion } from "framer-motion"

interface ContactDialogProps {
  isOpen: boolean
  onClose: () => void
  onOpenLiveChat?: () => void
}

export function ContactDialog({ isOpen, onClose, onOpenLiveChat }: ContactDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="p-0 border-none bg-transparent shadow-none max-w-[280px] w-full focus-visible:ring-0 focus-visible:ring-offset-0">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.2 }}
          className="relative bg-slate-50 border border-slate-200 text-gray-900 shadow-2xl overflow-hidden font-sans"
          style={{ borderRadius: "2rem" }}
        >
          <div className="p-6 text-center">
            <div className="inline-flex mb-4">
              <MessageCircle className="h-8 w-8 text-slate-600" />
            </div>
            <h3 className="text-lg font-bold font-sans mb-6">Wybierz formę kontaktu</h3>
            <div className="grid gap-3">
              <Button
                onClick={() => {
                  onOpenLiveChat?.()
                  onClose()
                }}
                className="w-full text-white font-medium py-3 transition-all duration-300 flex items-center justify-center gap-2 font-sans hover:opacity-90"
                style={{ backgroundColor: "hsl(var(--livechat-primary))", borderRadius: "3rem" }}
              >
                <User className="w-4 h-4" />
                Live Chat
              </Button>
              <a href="https://wa.me/48796646442" target="_blank" rel="noopener noreferrer">
                <Button
                  className="w-full text-white font-medium py-3 transition-all duration-300 flex items-center justify-center gap-2 font-sans hover:opacity-90"
                  style={{ backgroundColor: "#1e293b", borderRadius: "3rem" }}
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </Button>
              </a>
              <a href="tel:+48796646442">
                <Button
                  className="w-full text-white font-medium py-3 transition-all duration-300 flex items-center justify-center gap-2 font-sans hover:opacity-90"
                  style={{ backgroundColor: "#1e293b", borderRadius: "3rem" }}
                >
                  <Phone className="w-4 h-4" />
                  Telefon
                </Button>
              </a>
              <a href="mailto:biuro@reklamour.pl">
                <Button
                  className="w-full text-white font-medium py-3 transition-all duration-300 flex items-center justify-center gap-2 font-sans hover:opacity-90"
                  style={{ backgroundColor: "#1e293b", borderRadius: "3rem" }}
                >
                  <Mail className="w-4 h-4" />
                  E-mail
                </Button>
              </a>
            </div>
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  )
}
