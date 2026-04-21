"use client";

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "./ui/button"
import { Badge } from "./ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog"
import { Textarea } from "./ui/textarea"
import { Phone, Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react"

interface Conversation {
  id: string
  name: string
  phone: string
  channel: "web" | "messenger" | "whatsapp" | "instagram"
  chatType: "bot" | "agent"
  totalSessions: number
  callRequestStatus: "pending" | "accepted" | "declined" | null
}

interface CallRequestDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  conversation: Conversation
}

export function CallRequestDialog({ open, onOpenChange, conversation }: CallRequestDialogProps) {
  const [callNote, setCallNote] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmitCallRequest = async () => {
    setIsSubmitting(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSubmitting(false)
    onOpenChange(false)
    setCallNote("")
  }

  const getStatusIcon = (status: string | null) => {
    switch (status) {
      case "accepted":
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case "pending":
        return <Clock className="w-5 h-5 text-yellow-600" />
      case "declined":
        return <XCircle className="w-5 h-5 text-red-600" />
      default:
        return <AlertCircle className="w-5 h-5 text-gray-400" />
    }
  }

  const getStatusColor = (status: string | null) => {
    switch (status) {
      case "accepted":
        return "bg-green-100 text-green-800 border-green-200"
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "declined":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Phone className="w-5 h-5 text-brand-primary" />
            Call Request
          </DialogTitle>
          <DialogDescription>
            Request a phone call with {conversation.name}. The customer will be notified and can accept or decline your request.
          </DialogDescription>
        </DialogHeader>
        
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Customer Info */}
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-primary font-semibold">
                  {conversation.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <h3 className="font-semibold">{conversation.name}</h3>
                <p className="text-sm text-muted-foreground">{conversation.phone}</p>
              </div>
            </div>
          </div>

          {/* Current Status */}
          {conversation.callRequestStatus && (
            <motion.div
              className="flex items-center justify-between p-3 rounded-lg border"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
            >
              <div className="flex items-center gap-2">
                {getStatusIcon(conversation.callRequestStatus)}
                <span className="font-medium">Current Status</span>
              </div>
              <Badge className={getStatusColor(conversation.callRequestStatus)}>
                {conversation.callRequestStatus}
              </Badge>
            </motion.div>
          )}

          {/* Call Note */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Call Purpose (Optional)</label>
            <Textarea
              placeholder="Briefly describe the purpose of this call..."
              value={callNote}
              onChange={(e) => setCallNote(e.target.value)}
              className="min-h-[80px] rounded-lg border-border/50 focus:border-primary/50 transition-colors"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <motion.div
              className="flex-1"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                onClick={handleSubmitCallRequest}
                disabled={isSubmitting}
                className="w-full bg-brand-primary hover:bg-brand-primary-dark"
              >
                <AnimatePresence mode="wait">
                  {isSubmitting ? (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2"
                    >
                      <motion.div
                        className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      />
                      Requesting...
                    </motion.div>
                  ) : (
                    <motion.span
                      key="text"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      Request Call
                    </motion.span>
                  )}
                </AnimatePresence>
              </Button>
            </motion.div>
          </div>

          {/* Info Note */}
          <motion.div
            className="text-xs text-muted-foreground bg-muted/20 p-3 rounded-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <p>
              The customer will be notified about your call request. They can accept or decline 
              the request through their WhatsApp interface.
            </p>
          </motion.div>
        </motion.div>
      </DialogContent>
    </Dialog>
  )
}