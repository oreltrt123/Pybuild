// app/workspace/[id]/page.jsx
import ChatView from "@/components/custom/ChatView"
import CodeView from "@/components/custom/CodeView"

function Workspace() {
  return (
    <div className="p-3 pr-5 h-screen overflow-hidden">
      <div className="h-full grid grid-cols-1 md:grid-cols-3 gap-[5px]">
        <ChatView />
        <div className="col-span-2 mt-[-10px]">
          <CodeView />
        </div>
      </div>
    </div>
  )
}

export default Workspace