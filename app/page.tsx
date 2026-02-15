import MainLayout from "@/components/layout/MainLayout"
import WorkCanvas from "@/components/canvas/WorkCanvas"

export default function Home() {
  return (
    <MainLayout>
<div className="flex items-center justify-center h-full p-6">
  <div className="rounded-xl border border-gray-700 bg-[#2d2d2d] shadow-lg p-4">
    <WorkCanvas />
  </div>
</div>
    </MainLayout>
  )
}
