import StockPanel from "@/components/stock/StockPanel"

export default function MainLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <div className="h-screen flex flex-col bg-[#1e1e1e] text-gray-200">
      <header className="h-14 border-b flex items-center px-4">
        <h1 className="font-semibold">VMC Code Generator</h1>
      </header>

      <div className="flex flex-1 gap-4 p-4">
<aside className="w-72 border-r border-gray-700 p-4 bg-[#1f1f1f] rounded-lg">
<aside className="w-auto border-r border-gray-700 p-4 overflow-y-auto bg-[#363636d0] rounded-2xl">
  <StockPanel />
</aside>
        </aside>

        <main className="flex-1 bg-muted">
          {children}
        </main>

<aside className="w-80 border-l border-gray-700 p-4 bg-[#252526] rounded-lg">
          G-Code Output
        </aside>
      </div>
    </div>
  )
}
