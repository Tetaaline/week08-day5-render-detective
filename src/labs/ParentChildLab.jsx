import { useState } from "react"
import Card from "../components/Card.jsx"

function Child() {
  console.log("Child rendered")
  return <p className="rounded bg-gray-50 p-2">I am the child. I have no props or state.</p>
}

function ParentChildLab() {
  const [count, setCount] = useState(0)

  return (
    <Card title="B1. Parent re-render">
      <button type="button" onClick={() => setCount(count + 1)} className="mb-3 rounded bg-blue-600 px-3 py-1 text-white">
        Parent count: {count}
      </button>
      <Child />
      <p className="mt-2 text-sm text-gray-600">
        Each click logs "Child rendered": when a parent renders, its children render too.
      </p>
    </Card>
  )
}

export default ParentChildLab
