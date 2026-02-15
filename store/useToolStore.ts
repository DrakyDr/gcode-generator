import { create } from "zustand"

export type Tool = {
  id: string
  name: string
  type: "drill" | "endmill" | "tap"
  diameter: number
}

type ToolState = {
  tools: Tool[]
  addTool: (tool: Tool) => void
}

export const useToolStore = create<ToolState>((set) => ({
  tools: [
    { id: "T1", name: "Drill 10mm", type: "drill", diameter: 10 },
    { id: "T2", name: "Endmill 12mm", type: "endmill", diameter: 12 }
  ],
  addTool: (tool) =>
    set((state) => ({ tools: [...state.tools, tool] }))
}))
