import React from 'react'
import { useNavigate } from 'react-router-dom';

export default function Studentlist() {
  const navigate = useNavigate();

  const handleViewProfile = (student) => {
    navigate(`/student/${student.id}?highlight=true`, { state: student });
  };
  const students = [
  { id: 1, name: "SADIQUE S", roll: 1078, email: "sadique789@gmail.com",dept: "B.E CSE" },
  { id: 2, name: "THASIN S", roll: 1035, email: "thasin789@gmail.com",dept:  "CSBS" },
  { id: 3, name: "SIDDIQA S", roll: 1060, email: "siddiqa789@gmail.com",dept: "BTech IT" },
  { id: 4, name: "SHEEBA S", roll: 1064, email: "sheeba789@gmail.com",dept: "AIDS" },
];
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-3 p-3">STUDENT DIRECTORY</h2>
      <ul className="space-y-2">
        {students.map((student) => (
          <li
            key={student.id}
            className="border p-5 rounded-lg hover:bg-gray-100 cursor-pointer "
            onClick={() => handleViewProfile(student)}
          >
           {student.id}.{student.name} - {student.dept}
          </li>
        ))}
      </ul>
    </div>
  )
}
