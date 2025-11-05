import React from 'react'
import { useNavigate, useLocation, useParams } from 'react-router-dom';

export default function Studentdetails() {
    const { id } = useParams();             
  const location = useLocation();          
  const navigate = useNavigate();
''
  const student = location.state;          
  const query = new URLSearchParams(location.search);
  const highlight = query.get("highlight");
  return (
    <div>
     <div
      className={`p-48 border rounded-lg ${
        highlight ? "bg-green-50 border-amber-100 " : "bg-white"
      }`}
    >
      <h2 className="text-lg font-bold mb-2">Student Details (ID: {id})</h2>

      {student ? (
        <div className="space-y-1">
          <p><strong> 1️⃣ NAME:</strong> {student.name}</p>
          <p><strong> 2️⃣ ROLL NO:</strong> {student.roll}</p>
          <p><strong> 3️⃣ EMAIL:</strong> {student.email}</p>
          <p><strong> 4️⃣ DEPT:</strong> {student.dept}</p>
        </div>
      ) : (
        <p>No student data available. Try navigating from the list.</p>
      )}

      <button
        onClick={() => navigate(-1)}
        className="mt-4 bg-teal-700 text-white px-3 py-1 rounded hover:bg-teal-600 cursor-pointer "
      >
        ← Go Back
      </button>
    </div>
    </div>
  )
}
