"use client"
import { UserDetailContext } from "@/context/UserDetailContext"
import { api } from "@/convex/_generated/api"
import { useConvex } from "convex/react"
import Link from "next/link"
import { useContext, useEffect, useState } from "react"
import { useSidebar } from "../ui/sidebar"

function WorkspaceHistory() {
  const { userDetail, setUserDetail } = useContext(UserDetailContext)
  const [workspaceList, setWorkSpaceList] = useState()
  const convex = useConvex()
  const { toggleSidebar } = useSidebar()

  useEffect(() => {
    userDetail && GetAllWorkspace()
  }, [userDetail])

  const GetAllWorkspace = async () => {
    const result = await convex.query(api.workspace.GetAllWorkspace, {
      userId: userDetail?._id,
    })
    setWorkSpaceList(result)
  }

  return (
    <div>
      <h2 className="font-medium text-lg ml-2">Your Chats</h2>
      <div className="ml-3">
        {workspaceList &&
          workspaceList?.map((workspace, index) => {
            const displayText = workspace?.messages[0]?.content
            const textToShow = typeof displayText === "string" ? displayText : displayText?.prompt || "New Chat"

            return (
              <Link key={index} href={"/workspace/" + workspace?._id}>
                <h2
                  onClick={toggleSidebar}
                  className="text-sm text-gray-400 mt-2 font-light hover:text-black hover:bg-[#f4f3ee] dark:hover:bg-[#36363ac7] dark:hover:text-white py-1 px-2 rounded-sm cursor-pointer"
                >
                  {textToShow}
                </h2>
              </Link>
            )
          })}
      </div>
    </div>
  )
}

export default WorkspaceHistory
