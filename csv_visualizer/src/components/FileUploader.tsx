// src/components/FileUploader.tsx
import Papa from "papaparse"
import type { ParsedCSV } from "../types"

type Props = {
  onDataLoaded: (data: ParsedCSV) => void
}

export default function FileUploader({ onDataLoaded }: Props) {
  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        const rows = result.data as any[]
        const columns = Object.keys(rows[0])

        onDataLoaded({ rows, columns })
      },
    })
  }

  return (
    <div className="card p-3 mb-3">
      <label className="form-label">Upload CSV</label>
      <input
        type="file"
        accept=".csv"
        className="form-control"
        onChange={handleFile}
      />
    </div>
  )
}
