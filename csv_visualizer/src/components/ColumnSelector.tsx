// src/components/ColumnSelector.tsx
import { useState } from "react"
import type { ParsedCSV } from "../types"

type Props = {
  data: ParsedCSV
}

export default function ColumnSelector({ data }: Props) {
  const [x, setX] = useState("")
  const [y, setY] = useState("")

  return (
    <div className="card p-3 mb-3">
      <div className="row">
        <div className="col">
          <label>X Axis</label>
          <select className="form-select" onChange={e => setX(e.target.value)}>
            <option value="">Select</option>
            {data.columns.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>

        <div className="col">
          <label>Y Axis</label>
          <select className="form-select" onChange={e => setY(e.target.value)}>
            <option value="">Select</option>
            {data.columns.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>
    </div>
  )
}
