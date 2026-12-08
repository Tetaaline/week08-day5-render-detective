import { useState } from "react"
import Card from "../components/Card.jsx"

function SameValueLab() {
  const [color, setColor] = useState("green")
  console.log("SameValueLab rendered with", color)

  return (
    <Card title="B2. Setting the same value">
      <p className="mb-3">
        Colour: <strong>{color}</strong>
      </p>
      <div className="flex gap-2">
        <button type="button" onClick={() => setColor("green")} className="rounded bg-green-600 px-3 py-1 text-white">
          Set green
        </button>
        <button type="button" onClick={() => setColor("blue")} className="rounded bg-blue-600 px-3 py-1 text-white">
          Set blue
        </button>
      </div>
      <p className="mt-2 text-sm text-gray-600">
        Clicking "Set green" while it is already green changes nothing: React sees the same value
        (Object.is) and skips the update.
      </p>
    </Card>
  )
}

export default SameValueLab
