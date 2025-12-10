"use client"
import { Loader2Icon } from "lucide-react"
import Image from "next/image"
import ReactMarkdown from "react-markdown"

function ChatMessages({ messages, userDetail, loading }) {
  const getMessageClass = (role) => {
    const baseClass =
      "p-3 rounded-lg mb-2 leading-7 text-gray-800 dark:text-gray-200"
    if (role === "user") {
      return `${baseClass} bg-gray-200 dark:bg-[#1f1f1f] w-full`
    } else {
      return `${baseClass}`
    }
  }

  const hasValidPicture =
    userDetail?.picture && typeof userDetail.picture === "string" && userDetail.picture.trim() !== ""

  return (
    <div className="flex flex-col flex-1 overflow-y-auto pl-10 pr-6">
      {messages?.length > 0 &&
        messages?.map((msg, index) => {
          const isUser = msg?.role === "user"
          return (
            <div
              key={index}
              className={`flex items-start mb-2 ${isUser ? "justify-start" : "justify-start"}`}
            >
              {/* User Avatar */}
              {isUser && hasValidPicture && (
                <div className="mt-2 mr-3 flex-shrink-0">
                  <Image
                    src={userDetail.picture || "/placeholder.svg"}
                    alt="userImage"
                    width={35}
                    height={35}
                    className="rounded-full object-cover"
                  />
                </div>
              )}

              {/* Message bubble */}
              <div className={getMessageClass(msg?.role)}>
                <ReactMarkdown className="prose prose-sm dark:prose-invert max-w-none">
                  {msg?.content}
                </ReactMarkdown>
              </div>
            </div>
          )
        })}

      {loading && (
        <div className="flex items-start mb-2">
          <Loader2Icon className="animate-spin flex-shrink-0 mt-1 mr-2" />
          <div className={getMessageClass("assistant")}>
            <h2 className="m-0">Generating response...</h2>
          </div>
        </div>
      )}
    </div>
  )
}

export default ChatMessages
