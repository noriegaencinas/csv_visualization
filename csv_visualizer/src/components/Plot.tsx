// src/components/Plot.tsx
import type { ParsedCSV } from "../types"
import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts"

type Props = {
  data: ParsedCSV
}

export default function Plot({ data }: Props) {
  return (
    <div className="card p-3">
      <LineChart width={600} height={300} data={data.rows}>
        <XAxis dataKey={data.columns[0]} />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey={data.columns[1]} />
      </LineChart>
    </div>
  )
}
