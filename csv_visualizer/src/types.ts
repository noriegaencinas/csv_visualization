export type CSVRow = {
  [key: string]: string
}

export type ParsedCSV = {
  columns: string[]
  rows: CSVRow[]
}
