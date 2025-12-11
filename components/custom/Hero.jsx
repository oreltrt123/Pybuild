"use client"
import { MessagesContext } from "@/context/MessagesContext"
import { UserDetailContext } from "@/context/UserDetailContext"
import Lookup from "@/data/Lookup"
import { useContext, useState, useEffect } from "react"
import SignInDialog from "./SignInDialog"
import { useMutation } from "convex/react"
import { api } from "@/convex/_generated/api"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import ChatInput from "./ChatInput"
// Assuming you have a theme context or hook; if not, replace with a default or use a library like next-themes
// For this example, we'll use a simple local state for theme; adjust as needed
import { useTheme } from "next-themes" // Example import; install if needed

function Hero() {
  const [userInput, setUserInput] = useState("")
  const { messages, setMessages } = useContext(MessagesContext)
  const { userDetail, setUserDetail } = useContext(UserDetailContext)
  const [openDialog, setOpenDialog] = useState(false)
  const [mounted, setMounted] = useState(false)
  const CreateWorkspace = useMutation(api.workspace.CreateWorkspace)
  const router = useRouter()
  
  // Example theme hook; replace with your actual theme logic
  const { resolvedTheme } = useTheme() || { resolvedTheme: 'light' } // Fallback to light

  useEffect(() => {
    setMounted(true)
  }, [])

  const onGenerate = async (data) => {
    if (!userDetail?.name) {
      setOpenDialog(true)
      return
    }
    if (userDetail?.token < 10) {
      toast("You don't have enough token to generate code")
      return
    }

    const { prompt: input } = data
    const msg = {
      role: "user",
      content: input,
    }
    setMessages(msg)

    const workspaceId = await CreateWorkspace({
      user: userDetail._id,
      messages: [msg],
    })
    console.log(workspaceId)
    router.push("/workspace/" + workspaceId)
  }

const getBackgroundImage = () => {
  if (!mounted) {
    // Default to light theme during SSR and initial client render to match hydration
    return "url('/background/bg.png')"
  }
  if (resolvedTheme === 'dark') {
    return "url('/background/asddw.jpeg')"
  }
  return "url('/background/bg.png')"
}

  // Default model if selectedModel is not defined; adjust as needed
  const selectedModel = 'default-model' // Replace with actual state or prop

  return (
    <div
      className="relative w-full min-h-screen flex flex-col items-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: getBackgroundImage(),
      }}
    >
      <div className="flex flex-col items-center mt-40 xl:mt-42 gap-2 max-w-4xl mx-auto w-full px-4">
        <h1 className="flex flex-wrap items-center gap-2 text-codinit-elements-textPrimary justify-center font-display font-bold text-5xl tracking-tight">
          <span className="text-codinit-elements-textPrimary">Improve </span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="135"
            height="47"
            fill="none"
            style={{ transform: 'scale(0.95)' }}
          >
            <path
              className="fill-[url(#a)]"
              fillRule="evenodd"
              d="M20.176 41.612c-3.145 0-6.233-1.135-8.006-3.575l-.626 2.878L0 47l1.246-6.085 8.408-37.83h10.293l-2.973 13.334c2.401-2.61 4.632-3.575 7.491-3.575 6.176 0 10.294 4.029 10.294 11.405 0 7.604-4.747 17.363-14.583 17.363Zm3.946-15.207c0 3.518-2.516 6.185-5.776 6.185-1.83 0-3.488-.68-4.575-1.872l1.601-6.98c1.201-1.191 2.574-1.872 4.175-1.872 2.459 0 4.575 1.816 4.575 4.54Z"
              clipRule="evenodd"
            ></path>
            <path
              className="fill-[url(#b)]"
              d="M40.855 13.708h10.493l-3.44 15.443c-.116.52-.174.926-.174 1.33 0 1.91 1.69 2.661 3.556 2.661 2.098 0 3.672-1.214 4.78-2.198l3.847-17.236H70.41l-6.237 27.937H53.68l.758-3.181c-2.04 1.85-4.606 3.875-8.861 3.875-5.888 0-9.269-3.181-9.269-7.346 0-.463.175-1.735.291-2.256l4.256-19.029Z"
            ></path>
            <path
              className="fill-[url(#c)]"
              d="M80.813 11.684c-3.09 0-5.305-2.256-5.305-4.975C75.508 2.371 79.18 0 82.153 0c3.09 0 5.305 2.256 5.305 4.974 0 4.338-3.672 6.71-6.645 6.71Zm-2.04 29.96H68.278l6.238-27.936H85.01l-6.238 27.937Z"
            ></path>
            <path
              className="fill-[url(#d)]"
              d="M93.362 41.645H82.869l8.57-38.58h10.492l-8.57 38.58Z"
            ></path>
            <path
              className="fill-[url(#e)]"
              d="M113.314 13.014c3.207 0 6.355 1.157 8.162 3.644l3.031-13.592H135l-8.628 38.579h-10.493l.7-2.95c-2.448 2.66-4.722 3.644-7.637 3.644-6.295 0-10.493-4.107-10.493-11.626 0-7.75 4.839-17.699 14.865-17.699Zm1.866 9.197c-3.323 0-5.888 2.718-5.888 6.304 0 2.776 2.157 4.627 4.664 4.627 1.632 0 3.031-.694 4.255-1.909l1.632-7.114c-1.107-1.214-2.798-1.909-4.663-1.909Z"
            ></path>
            <defs>
              <linearGradient
                id="a"
                x1="76.5"
                x2="75.895"
                y1="55"
                y2="-8.494"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#c15f3c"></stop>
                <stop offset="1" stopColor="#b1ada1"></stop>
              </linearGradient>
              <linearGradient
                id="b"
                x1="76.5"
                x2="75.895"
                y1="55"
                y2="-8.494"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#c15f3c"></stop>
                <stop offset="1" stopColor="#b1ada1"></stop>
              </linearGradient>
              <linearGradient
                id="c"
                x1="76.5"
                x2="75.895"
                y1="55"
                y2="-8.494"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#c15f3c"></stop>
                <stop offset="1" stopColor="#b1ada1"></stop>
              </linearGradient>
              <linearGradient
                id="d"
                x1="76.5"
                x2="75.895"
                y1="55"
                y2="-8.494"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#c15f3c"></stop>
                <stop offset="1" stopColor="#b1ada1"></stop>
              </linearGradient>
              <linearGradient
                id="e"
                x1="76.5"
                x2="75.895"
                y1="55"
                y2="-8.494"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#c15f3c"></stop>
                <stop offset="1" stopColor="#b1ada1"></stop>
              </linearGradient>
            </defs>
          </svg>
          <span className="text-codinit-elements-textPrimary"> Deploy</span>
        </h1>
        <span className='text-black/80 dark:text-white/80'>{Lookup.HERO_DESC}</span>
        {/* <TextShimmer>{Lookup.HERO_DESC}</TextShimmer> */}
        <div className="w-full max-w-2xl mx-auto">
          <ChatInput
            value={userInput}
            fullWidth={true}
            onChange={(newValue) => {
              if (typeof newValue === "object" && newValue?.target) {
                setUserInput(newValue.target.value)
              } else {
                setUserInput(newValue)
              }
            }}
            onSend={onGenerate}
          />
        </div>

        <div className="flex mt-3 flex-wrap max-w-2xl items-center justify-center gap-3">
          {Lookup.SUGGSTIONS.map((suggestion, index) => (
            <h2
              className="p-0.5 px-2 border border-[#c1603c3f] hover:border-[#c1603c7e] dark:bg-[#c1603c3f] dark:border-[#4e4e5000] rounded-full text-sm dark:text-[#9e9d9d] hover:text-gray-900 dark:hover:text-gray-100 cursor-pointer"
              key={index}
              onClick={() => onGenerate({ prompt: suggestion, model: selectedModel })}
            >
              {suggestion}
            </h2>
          ))}
        </div>

        <SignInDialog
          openDialog={openDialog}
          closeDialog={(v) => setOpenDialog(v)}
        />
      </div>
    </div>
  )
}

export default Hero