import ParentChildLab from "./labs/ParentChildLab.jsx"
import SameValueLab from "./labs/SameValueLab.jsx"
import DraftInputLab from "./labs/DraftInputLab.jsx"
import StudentListLab from "./labs/StudentListLab.jsx"
import ContactsApp from "./contacts/ContactsApp.jsx"

function App() {
  return (
    <main className="mx-auto max-w-3xl space-y-6 p-6">
      <h1 className="text-3xl font-bold">Render Detective</h1>
      <p className="text-gray-600">Open the browser console to see the render logs.</p>
      <ParentChildLab />
      <SameValueLab />
      <DraftInputLab />
      <StudentListLab />
      <ContactsApp />
    </main>
  )
}

export default App
