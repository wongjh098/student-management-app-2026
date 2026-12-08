"use client";

import { useState } from "react";
import type { FormEvent } from "react";

type Student = {
  id: number;
  name: string;
  course: string;
  age: number;
};

const initialStudents: Student[] = [
  { id: 1, name: "Ahmad", course: "Computer Science", age: 21 },
  { id: 2, name: "Siti", course: "Information Technology", age: 22 },
  { id: 3, name: "Daniel", course: "Software Engineering", age: 20 },
];

const cell = { border: "1px solid #999", padding: "6px" };

export default function Page() {
  const [students, setStudents] = useState<Student[]>(initialStudents);

  const [nameInput, setNameInput] = useState("");
  const [courseInput, setCourseInput] = useState("");
  const [ageInput, setAgeInput] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const [searchText, setSearchText] = useState("");
  const [courseChoice, setCourseChoice] = useState("All");

  const courseList: string[] = ["All"];
  for (let i = 0; i < students.length; i++) {
    if (!courseList.includes(students[i].course)) {
      courseList.push(students[i].course);
    }
  }

  const displayList = students.filter((student) => {
    const matchName = student.name
      .toLowerCase()
      .includes(searchText.toLowerCase());
    const matchCourse =
      courseChoice === "All" || student.course === courseChoice;
    return matchName && matchCourse;
  });

  function handleAdd(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    if (
      nameInput.trim() === "" ||
      courseInput.trim() === "" ||
      ageInput.trim() === ""
    ) {
      setErrorMessage("Please fill in all fields.");
      return;
    }

    const ageNumber = Number(ageInput);
    if (isNaN(ageNumber) || ageNumber < 18 || ageNumber > 25) {
      setErrorMessage("Age must be between 18 and 25.");
      return;
    }

    const newStudent: Student = {
      id: Date.now(),
      name: nameInput.trim(),
      course: courseInput.trim(),
      age: ageNumber,
    };

    setStudents([...students, newStudent]);
    setNameInput("");
    setCourseInput("");
    setAgeInput("");
  }

  function handleDelete(id: number) {
    const remaining = students.filter((student) => student.id !== id);
    setStudents(remaining);

    if (
      courseChoice !== "All" &&
      !remaining.some((student) => student.course === courseChoice)
    ) {
      setCourseChoice("All");
    }
  }

  return (
    <main style={{ padding: 20, fontFamily: "Arial, sans-serif" }}>
      <h1>Student Management App</h1>

      <form onSubmit={handleAdd} style={{ marginBottom: 20 }}>
        <h2>Add Student</h2>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <input
            placeholder="Name"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
          />
          <input
            placeholder="Course"
            value={courseInput}
            onChange={(e) => setCourseInput(e.target.value)}
          />
          <input
            type="number"
            placeholder="Age"
            value={ageInput}
            onChange={(e) => setAgeInput(e.target.value)}
          />
          <button type="submit">Add</button>
        </div>

        {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}
      </form>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
        <input
          placeholder="Search by name"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <select
          value={courseChoice}
          onChange={(e) => setCourseChoice(e.target.value)}
        >
          {courseList.map((course) => (
            <option key={course} value={course}>
              {course}
            </option>
          ))}
        </select>
      </div>

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={cell}>Name</th>
              <th style={cell}>Course</th>
              <th style={cell}>Age</th>
              <th style={cell}>Action</th>
            </tr>
          </thead>
          <tbody>
            {displayList.length === 0 ? (
              <tr>
                <td style={cell} colSpan={4}>
                  No students found.
                </td>
              </tr>
            ) : (
              displayList.map((student) => (
                <tr key={student.id}>
                  <td style={cell}>{student.name}</td>
                  <td style={cell}>{student.course}</td>
                  <td style={cell}>{student.age}</td>
                  <td style={{ ...cell, padding: 0 }}>
                    <button
                      type="button"
                      onClick={() => handleDelete(student.id)}
                      style={{
                        width: "100%",
                        padding: "6px",
                        border: "none",
                        background: "white",
                        color: "red",
                        cursor: "pointer",
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}