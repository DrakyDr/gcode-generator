"use client"

import { useState } from "react"
import { useStockStore } from "@/store/useStockStore"
import { StockType } from "@/types/stock"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem
} from "@/components/ui/select"

export default function StockPanel() {
  const { setStock } = useStockStore()
  const [type, setType] = useState<StockType>("rectangular")

  const [length, setLength] = useState(200)
  const [width, setWidth] = useState(150)
  const [height, setHeight] = useState(50)

  const [diameter, setDiameter] = useState(200)
  const [outerDia, setOuterDia] = useState(200)
  const [innerDia, setInnerDia] = useState(100)

  const handleCreate = () => {
    if (type === "rectangular") {
      setStock({ type, length, width, height })
    }

    if (type === "circular") {
      setStock({ type, diameter, height })
    }

    if (type === "tubular") {
      setStock({ type, outerDiameter: outerDia, innerDiameter: innerDia, height })
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="font-semibold">Stock Definition</h2>

<Select
  value={type}
  onValueChange={(value) => setType(value as StockType)}
>
  <SelectTrigger>
    <SelectValue placeholder="Select Stock Type" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="rectangular">Rectangular</SelectItem>
    <SelectItem value="circular">Circular</SelectItem>
    <SelectItem value="tubular">Tubular</SelectItem>
  </SelectContent>
</Select>

{type === "rectangular" && (
  <>
    <div>
      <label className="text-sm">Length (X)</label>
      <Input className="h-9 " value={length} onChange={(e) => setLength(+e.target.value)} />
    </div>

    <div>
      <label className="text-sm">Width (Y)</label>
      <Input className="h-9 " value={width} onChange={(e) => setWidth(+e.target.value)} />
    </div>
  </>
)}

      {type === "circular" && (
        
        <>
        
        <div>
            <label className="text-sm">Diameter</label>
            <Input placeholder="Diameter" className="h-9" value={diameter} onChange={(e) => setDiameter(+e.target.value)} />
        </div>

        </>
      )}

      {type === "tubular" && (
        <>   
        <div>
            <label className="text-sm">Outer Diameter</label>
            <Input className="h-9" placeholder="Outer Diameter" value={outerDia} onChange={(e) => setOuterDia(+e.target.value)} />
        </div>

        <div>
            <label className="text-sm">Inner Diameter</label>
            <Input className="h-9" placeholder="Inner Diameter" value={innerDia} onChange={(e) => setInnerDia(+e.target.value)} />
        </div>


        </>
      )}

      
        <div>
            <label className="text-sm">Height (Z)</label>
            <Input className="h-9" placeholder="Height (Z)" value={height} onChange={(e) => setHeight(+e.target.value)} />
        </div>      

      <Button onClick={handleCreate}>Create Stock</Button>
    </div>
  )
}
