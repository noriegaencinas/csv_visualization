// src/App.tsx
import { useState } from "react"
import FileUploader from "./components/FileUploader"
import ColumnSelector from "./components/ColumnSelector"
import Plot from "./components/Plot"
import type { ParsedCSV } from "./types"

function App() {
  const [data, setData] = useState<ParsedCSV | null>(null)

  return (
    <div className="container mt-4">
      <h2 className="mb-4">CSV Plotter</h2>

      <FileUploader onDataLoaded={setData} />

      {data && (
        <>
          <ColumnSelector data={data} />
          <Plot data={data} />
        </>
      )}
    </div>
  )
}

export default App
