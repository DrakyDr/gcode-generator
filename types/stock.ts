export type StockType = "rectangular" | "circular" | "tubular"

export type RectangularStock = {
  type: "rectangular"
  length: number
  width: number
  height: number
}

export type CircularStock = {
  type: "circular"
  diameter: number
  height: number
}

export type TubularStock = {
  type: "tubular"
  outerDiameter: number
  innerDiameter: number
  height: number
}

export type Stock =
  | RectangularStock
  | CircularStock
  | TubularStock
