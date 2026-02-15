"use client"

import { Stage, Layer, Line } from "react-konva"
import { useEffect, useState } from "react"
import { useStockStore } from "@/store/useStockStore"
import { Rect, Circle } from "react-konva"



export default function WorkCanvas() {
  const [size, setSize] = useState({
    width: 800,
    height: 600
  })

  useEffect(() => {
    const updateSize = () => {
      setSize({
        width: window.innerWidth - 560,
        height: window.innerHeight - 56
      })
    }

    updateSize()
    window.addEventListener("resize", updateSize)

    return () => {
      window.removeEventListener("resize", updateSize)
    }
  }, [])

  const centerX = size.width / 2
  const centerY = size.height / 2
  const gridSize = 20
  const lines = []
  const { stock } = useStockStore()

for (let i = -size.width; i < size.width; i += gridSize) {
  lines.push(
    <Line
      key={"v" + i}
      points={[centerX + i, 0, centerX + i, size.height]}
      stroke="#444"
      strokeWidth={1}
    />
  )
}

for (let j = -size.height; j < size.height; j += gridSize) {
  lines.push(
    <Line
      key={"h" + j}
      points={[0, centerY + j, size.width, centerY + j]}
      stroke="#444"
      strokeWidth={1}
    />
  )
}

lines.push(
  <Line
    key="x-axis"
    points={[0, centerY, size.width, centerY]}
    stroke="#666"
    strokeWidth={2}
  />
)

lines.push(
  <Line
    key="y-axis"
    points={[centerX, 0, centerX, size.height]}
    stroke="#666"
    strokeWidth={2}
  />
)

  return (
    <Stage width={size.width} height={size.height}>
      <Layer>
        {lines}
        {stock && stock.type === "rectangular" && (
  <Rect
    x={centerX - stock.length / 2}
    y={centerY - stock.width / 2}
    width={stock.length}
    height={stock.width}
    stroke="#00ff88"
    strokeWidth={2}
  />
)}

{stock && stock.type === "circular" && (
  <Circle
    x={centerX}
    y={centerY}
    radius={stock.diameter / 2}
    stroke="#00ff88"
    strokeWidth={2}
  />
)}

{stock && stock.type === "tubular" && (
  <>
    <Circle
      x={centerX}
      y={centerY}
      radius={stock.outerDiameter / 2}
      stroke="#00ff88"
      strokeWidth={2}
    />
    <Circle
      x={centerX}
      y={centerY}
      radius={stock.innerDiameter / 2}
      stroke="#00ff88"
      strokeWidth={2}
    />
  </>
)}




      </Layer>
    </Stage>
  )
}
