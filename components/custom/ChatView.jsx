"use client"
import { MessagesContext } from "@/context/MessagesContext"
import { UserDetailContext } from "@/context/UserDetailContext"
import { api } from "@/convex/_generated/api"
import Prompt from "@/data/Prompt"
import axios from "axios"
import { useConvex, useMutation } from "convex/react"
import { useParams } from "next/navigation"
import { useContext, useEffect, useState, useRef } from "react"
import { useSidebar } from "../ui/sidebar"
import { toast } from "sonner"
import ChatInput from "./ChatInput"
import ChatMessages from "./ChatMessages"

export const countToken = (inputText) => {
  return inputText
    .trim()
    .split(/\s+/)
    .filter((word) => word).length
}

function ChatView() {
  const { id } = useParams()
  const convex = useConvex()
  const { messages, setMessages } = useContext(MessagesContext)
  const { userDetail, setUserDetail } = useContext(UserDetailContext)
  const [userInput, setUserInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [selectedModel, setSelectedModel] = useState("gemini")
  const UpdateMessages = useMutation(api.workspace.UpdateMessages)
  const { toggleSidebar } = useSidebar()
  const UpdateToken = useMutation(api.users.UpdateToken)
  const processingRef = useRef(false)
  const messagesEndRef = useRef(null)
  const messagesContainerRef = useRef(null)

  const scrollToBottom = () => {
    // smooth-scroll only the messages container
    try {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" })
    } catch (e) {
      // fallback
      if (messagesContainerRef.current) {
        messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight
      }
    }
  }

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedModel = localStorage.getItem("selectedModel") || "gemini"
      setSelectedModel(savedModel)
    }
  }, [])

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("selectedModel", selectedModel)
    }
  }, [selectedModel])

  useEffect(() => {
    id && GetWorkspaceData()
  }, [id])

  const GetWorkspaceData = async () => {
    const result = await convex.query(api.workspace.GetWorkspace, {
      workspaceId: id,
    })
    setMessages(result?.messages)
  }

  useEffect(() => {
    if (messages?.length > 0 && !processingRef.current) {
      const role = messages[messages.length - 1].role
      if (role === "user") {
        GetAiResponse()
      }
    }
  }, [messages])

  useEffect(() => {
    scrollToBottom()
  }, [messages, loading])

  const GetAiResponse = async () => {
    if (processingRef.current) {
      console.log("[v0] Already processing, skipping duplicate call")
      return
    }
    processingRef.current = true
    setLoading(true)
    try {
      const PROMPT = JSON.stringify(messages) + Prompt.CHAT_PROMPT
      console.log("[v0] Sending request to AI with model:", selectedModel)
      const result = await axios.post("/api/ai-chat", {
        prompt: PROMPT,
        model: selectedModel,
      })
      console.log("[v0] Received AI response")

      const aiResp = {
        role: "ai",
        content: result.data.result,
        filePlan: result.data.filePlan || null, // Add file plan data
      }

      setMessages((prev) => [...prev, aiResp])
      await UpdateMessages({
        messages: [...messages, aiResp],
        workspaceId: id,
      })
      const token = Number(userDetail?.token) - Number(countToken(JSON.stringify(aiResp)))
      setUserDetail((prev) => ({ ...prev, token }))
      await UpdateToken({
        token: token,
        userId: userDetail?._id,
      })
    } catch (error) {
      console.error("[v0] Error getting AI response:", error)
      toast.error("Failed to get AI response. Please try again.")
    } finally {
      setLoading(false)
      processingRef.current = false
    }
  }

  const onGenerate = (data) => {
    if (userDetail?.token < 10) {
      toast("You don't have enough token to generate code")
      return
    }
    const { prompt: input, model, files } = data
    // Update model if provided
    if (model) {
      setSelectedModel(model)
    }
    console.log("[v0] Adding user message:", { input, model, filesCount: files?.length })
    setMessages((prev) => [...prev, { role: "user", content: input }])
    setUserInput("")
  }

  return (
    // make the chat column take full viewport height so the input can be sticky inside it
    <div className="flex flex-col h-screen w-full">
      {/* messages container: this is the ONLY scrollable region */}
      <div ref={messagesContainerRef} className="flex-1 overflow-y-auto relative">
        <ChatMessages messages={messages} userDetail={userDetail} loading={loading} />
        <div ref={messagesEndRef} />
      </div>

      {/* ChatInput stays visible at the bottom of the column (sticky) */}
      <div className="p-2 w-full flex-shrink-0 sticky bottom-0 z-10">
        <ChatInput
          fullWidth={true}
          value={userInput}
          onChange={(newValue) => {
            if (typeof newValue === "object" && newValue?.target) {
              setUserInput(newValue.target.value)
            } else {
              setUserInput(newValue)
            }
          }}
          onSend={onGenerate}
          showAvatar={true}
          avatarSrc={userDetail?.picture}
          onAvatarClick={toggleSidebar}
          selectedModel={selectedModel}
          onModelChange={setSelectedModel}
        />
      </div>
    </div>
  )
}

export default ChatView
