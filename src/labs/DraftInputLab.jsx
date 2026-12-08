import { useState } from "react"
import Card from "../components/Card.jsx"

function DraftInput({ to }) {
  const [draft, setDraft] = useState("")

  return (
    <label className="flex flex-col gap-1 text-sm">
      Message to {to}
      <textarea value={draft} onChange={(event) => setDraft(event.target.value)} className="rounded border p-2" />
    </label>
  )
}

function DraftInputLab() {
  const [to, setTo] = useState("Alice")
  const [useKey, setUseKey] = useState(false)

  return (
    <Card title="C. Keep or reset the draft">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => setTo("Alice")} className="rounded bg-gray-200 px-3 py-1">
          Alice
        </button>
        <button type="button" onClick={() => setTo("Bob")} className="rounded bg-gray-200 px-3 py-1">
          Bob
        </button>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={useKey} onChange={(event) => setUseKey(event.target.checked)} />
          Give each person a different key
        </label>
      </div>

      {/* Same position, same type: React keeps the old state, so the draft stays.
          A different key tells React it is a new component, so the draft resets. */}
      {useKey ? <DraftInput key={to} to={to} /> : <DraftInput to={to} />}

      <p className="mt-2 text-sm text-gray-600">
        Type a message, then switch person. Without the key the text stays; with the key it is cleared.
      </p>
    </Card>
  )
}

export default DraftInputLab
