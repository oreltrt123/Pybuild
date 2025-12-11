"use client"
import { ArrowRight, ChevronDown, X, Plus, File, Sparkles } from "lucide-react"
import Image from "next/image"
import Lookup from "@/data/Lookup"
import { useState, useEffect, useRef } from "react"
import { Textarea } from "@/components/ui/textarea"
import { improveMessage } from "@/lib/improve"

function ChatInput({
  value,
  onChange,
  onSend,
  fullWidth = false,
  placeholder = Lookup.INPUT_PLACEHOLDER,
  showAvatar = false,
  avatarSrc,
  onAvatarClick,
  selectedModel,
  onModelChange,
}) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isToolsOpen, setIsToolsOpen] = useState(false)
  const [internalModel, setInternalModel] = useState("gemini")
  const [pendingFiles, setPendingFiles] = useState([])
  const fileInputRef = useRef(null)
  const toolsRef = useRef(null)
  const dropdownRef = useRef(null)

  const isControlled = selectedModel !== undefined && onModelChange !== undefined
  const model = isControlled ? selectedModel : internalModel

  const handleModelChange = (newModel) => {
    if (isControlled) {
      onModelChange(newModel)
    } else {
      setInternalModel(newModel)
    }
    setIsDropdownOpen(false)
  }

  const handleToolsToggle = () => {
    if (isToolsOpen) {
      setIsToolsOpen(false)
    } else {
      setIsDropdownOpen(false)
      setIsToolsOpen(true)
    }
  }

  const toggleDropdown = () => {
    if (isDropdownOpen) {
      setIsDropdownOpen(false)
    } else {
      setIsToolsOpen(false)
      setIsDropdownOpen(true)
    }
  }

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (toolsRef.current && !toolsRef.current.contains(event.target)) {
        setIsToolsOpen(false)
      }
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false)
      }
    }

    if (isToolsOpen || isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside)
      return () => document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isToolsOpen, isDropdownOpen])

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files)
    files.forEach((file) => {
      const reader = new FileReader()
      reader.onload = (ev) => {
        const base64 = ev.target.result.split(",")[1]
        setPendingFiles((prev) => [...prev, { name: file.name, type: file.type, base64 }])
      }
      reader.readAsDataURL(file)
    })
    e.target.value = ""
  }

  const removePendingFile = (index) => {
    setPendingFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const handleImproveMessage = async () => {
    if (!value.trim()) return
    console.log("[v0] Improving message...")
    setIsToolsOpen(false)
    try {
      const { improved } = await improveMessage(value)
      onChange(improved)
    } catch (error) {
      console.error("[v0] Failed to improve message:", error)
    }
  }

  const handleUploadFiles = () => {
    fileInputRef.current?.click()
    setIsToolsOpen(false)
  }

  const models = [
    { key: "claude-3-haiku", label: "Claude 3 Haiku", color: "#7c3aed", iconSrc: "/components/icons/anthropic.svg" },
    { key: "claude-3-sonnet", label: "Claude 3 Sonnet", color: "#7c3aed", iconSrc: "/components/icons/anthropic.svg" },
    {
      key: "claude-3.5-sonnet",
      label: "Claude 3.5 Sonnet",
      color: "#7c3aed",
      iconSrc: "/components/icons/anthropic.svg",
    },
    { key: "claude-3-opus", label: "Claude 3 Opus", color: "#7c3aed", iconSrc: "/components/icons/anthropic.svg" },
    {
      key: "claude-haiku-4.5",
      label: "Claude Haiku 4.5",
      color: "#7c3aed",
      iconSrc: "/components/icons/anthropic.svg",
    },
    {
      key: "claude-sonnet-4.5",
      label: "Claude Sonnet 4.5",
      color: "#7c3aed",
      iconSrc: "/components/icons/anthropic.svg",
    },
    { key: "claude-opus-4.5", label: "Claude Opus 4.5", color: "#7c3aed", iconSrc: "/components/icons/anthropic.svg" },
    { key: "gemini", label: "Gemini 3 pro", color: "#7c3aed", iconSrc: "/components/icons/google.svg" },
    { key: "gpt5", label: "GPT-5", color: "#7c3aed", iconSrc: "/components/icons/openai.svg" },
  ]

  const currentModel = models.find((m) => m.key === model) || models[0]

  const handleSend = () => {
    if (value.trim() || pendingFiles.length > 0) {
      onSend({ prompt: value, model, files: pendingFiles })
      setPendingFiles([])
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div
      className={`relative ${fullWidth ? "max-w-full w-[100%]" : "max-w-[32%] w-full"} mt-3 bg-[#c1603c1c] dark:bg-[#1a1a1a] rounded-xl p-1.5`}
    >
      {pendingFiles.length > 0 && (
        <div className="flex gap-2 mb-2 flex-wrap">
          {pendingFiles.map((f, idx) => (
            <div key={idx} className="relative group">
              {f.type.startsWith("image/") ? (
                <Image
                  src={`data:${f.type};base64,${f.base64}`}
                  alt={f.name}
                  width={50}
                  height={50}
                  className="rounded object-cover"
                  unoptimized
                />
              ) : (
                <div className="w-12 h-12 bg-gray-200 dark:bg-[#2a2a2a] rounded flex items-center justify-center text-sm">
                  📄
                </div>
              )}
              <button
                onClick={() => removePendingFile(idx)}
                className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-3 h-3" />
              </button>
              <span className="absolute bottom-0 left-0 bg-black/50 dark:bg-gray-900/50 text-white dark:text-gray-100 text-xs px-1 rounded-r py-0.5 truncate max-w-[100px]">
                {f.name}
              </span>
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-2">
        <Textarea
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onKeyDown={handleKeyDown}
          className="flex-1 resize-none dark:bg-[#2c2c30d2] dark:border-[#363638] dark:border text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
          rows={1}
        />
        <button
          className="bg-[#c15f3c] dark:bg-[#c1603cdc] text-white gap-1 px-3 py-1 rounded-2xl cursor-pointer text-sm
          absolute top-3 right-3 flex items-center justify-center"
          onClick={handleSend}
        >
          Send
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Tools Button */}
      <div className="absolute bottom-3 left-3">
        <button
          onClick={handleToolsToggle}
          className="p-2 text-sm bg-[#f4f3ee] hover:bg-[#ebe8e1] dark:bg-[#36363a] hover:bg-[#36363ac7] dark:hover:bg-[#3a3a3a] backdrop-blur-sm rounded-2xl hover:border-gray-300 dark:hover:border-gray-600 flex items-center justify-center"
        >
          <Plus className={`w-4 h-4 transition-transform duration-300 ${isToolsOpen ? "rotate-45" : ""}`} />
        </button>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          onChange={handleFileUpload}
          className="hidden"
          accept="image/*,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        />

        {isToolsOpen && (
          <div
            ref={toolsRef}
            className="absolute bottom-full left-0 mb-1 bg-white dark:bg-[#2c2c30] dark:border-[#363638] rounded-md shadow-md border border-gray-200 z-20 min-w-[200px]"
          >
            <div className="flex flex-col gap-1 p-1">
              <button
                onClick={handleImproveMessage}
                className="flex items-center gap-2 w-full text-left px-2 py-1.5 text-xs hover:bg-[#f4f3ee] dark:hover:bg-[#38383d] rounded text-gray-700 dark:text-gray-300"
              >
                <Sparkles className="w-4 h-4 flex-shrink-0" />
                <span>Enhance prompt</span>
              </button>
              <button
                onClick={handleUploadFiles}
                className="flex items-center gap-2 w-full text-left px-2 py-1.5 text-xs hover:bg-[#f4f3ee] dark:hover:bg-[#38383d] rounded text-gray-700 dark:text-gray-300"
              >
                <File className="w-4 h-4 flex-shrink-0" />
                <span>Attach file</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Model Selector Button */}
      <div className="absolute bottom-3 left-12">
        <button
          onClick={toggleDropdown}
          className="flex items-center gap-1 px-3 py-1.5 text-sm hover:bg-[#f4f3ee] dark:hover:bg-[#36363ac7] bg-white/80 dark:bg-[#2c2c3000] backdrop-blur-sm rounded-2xl hover:border-gray-300 dark:hover:border-gray-600"
        >
          <Image
            src={currentModel.iconSrc || "/placeholder.svg"}
            alt={currentModel.label}
            width={16}
            height={16}
            className="rounded-sm"
          />
          <span className="font-medium text-gray-900 dark:text-gray-100">{currentModel.label}</span>
          <ChevronDown className={`w-3 h-3 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} />
        </button>

        {isDropdownOpen && (
          <div
            ref={dropdownRef}
            className="absolute bottom-full left-0 mb-1 bg-white dark:bg-[#2c2c30] dark:border-[#363638] rounded-md shadow-md border border-gray-200 z-20 min-w-[200px]"
          >
            <div className="flex flex-col gap-1 p-1">
              {models.map((m) => (
                <button
                  key={m.key}
                  onClick={() => handleModelChange(m.key)}
                  className={`flex items-center gap-2 w-full text-left px-2 py-1.5 text-xs hover:bg-[#f4f3ee] dark:hover:bg-[#38383d] rounded ${
                    model === m.key
                      ? `bg-[${m.color}/10] text-[${m.color}] font-medium`
                      : "text-gray-700 dark:text-gray-300"
                  }`}
                >
                  <Image
                    src={m.iconSrc || "/placeholder.svg"}
                    alt={m.label}
                    width={16}
                    height={16}
                    className="rounded-sm flex-shrink-0"
                  />
                  <span>{m.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ChatInput
