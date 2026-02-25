import { useState } from "react";

function Practicemap1() {
  const student = [
    { id: 1, name: "A", marks: 80 },
    { id: 2, name: "B", marks: 90 },
    { id: 3, name: "C", marks: 70 },
    { id: 4, name: "D", marks: 40 },
  ];
  const filterStudents = student.filter((student) => student.marks >= 50);
  return (
    <>
      <h1>Student Results</h1>
      <table border={1} cellPadding={10}>
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Marks</th>
            <th>Result</th>
          </tr>
        </thead>
        <tbody>
          {student.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.marks}</td>
              <td>{student.marks < 50 ? "Fail" : "Pass"}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div>
        <h1>Passed Students</h1>
        {filterStudents.map((student) => (
          <div key={student.id}>
            {student.name} - {student.marks}
          </div>
        ))}
      </div>
    </>
  );
}
export default Practicemap1;
