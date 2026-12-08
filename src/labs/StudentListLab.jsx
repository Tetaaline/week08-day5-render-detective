import { memo, useState } from "react"
import Card from "../components/Card.jsx"
import { students } from "../data/students.js"

function StudentList({ students, label }) {
  console.log(label + " StudentList rendered")
  return (
    <ul className="list-inside list-disc rounded bg-gray-50 p-2">
      {students.map((student) => (
        <li key={student.id}>{student.name}</li>
      ))}
    </ul>
  )
}

// memo skips the render when the props are the same as last time
const MemoStudentList = memo(StudentList)

function StudentListLab() {
  const [count, setCount] = useState(0)

  return (
    <Card title="D. memo">
      <button type="button" onClick={() => setCount(count + 1)} className="mb-3 rounded bg-blue-600 px-3 py-1 text-white">
        Parent count: {count}
      </button>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <h3 className="font-semibold">4A: without memo</h3>
          <StudentList students={students} label="4A" />
        </div>
        <div>
          <h3 className="font-semibold">4B: with memo</h3>
          <MemoStudentList students={students} label="4B" />
        </div>
      </div>
      <p className="mt-2 text-sm text-gray-600">
        Click the counter: "4A StudentList rendered" logs every time, "4B" does not.
      </p>
    </Card>
  )
}

export default StudentListLab
