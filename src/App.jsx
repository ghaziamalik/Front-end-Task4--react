import React, { useState } from "react";
import "./App.css";

function App() {
  const [courses, setCourses] = useState([]);
  const [courseName, setCourseName] = useState("");
  const [creditHours, setCreditHours] = useState("");
  const [grade, setGrade] = useState("");
  const [result, setResult] = useState(null);

  const gradePoints = {
    "A+": 4.0,
    A: 3.7,
    "B+": 3.3,
    B: 3.0,
    "C+": 2.7,
    C: 2.3,
    D: 2.0,
    F: 0.0,
  };

  const addCourse = () => {
    if (!courseName || !creditHours || !grade) {
      alert(" Please fill all fields!");
      return;
    }
    if (isNaN(creditHours) || creditHours <= 0) {
      alert("Credit hours must be positive!");
      return;
    }

    setCourses([
      ...courses,
      { courseName, creditHours: parseFloat(creditHours), grade },
    ]);
    setCourseName("");
    setCreditHours("");
    setGrade("");
  };

  const removeCourse = (index) => {
    setCourses(courses.filter((_, i) => i !== index));
  };

  const calculateCGPA = () => {
    if (courses.length === 0) {
      alert("Add at least one course!");
      return;
    }

    let totalCH = 0;
    let totalGP = 0;

    courses.forEach((c) => {
      totalCH += c.creditHours;
      totalGP += c.creditHours * gradePoints[c.grade];
    });

    const cgpa = totalGP / totalCH;
    setResult({ totalCH, totalGP, cgpa: cgpa.toFixed(2) });
  };

  const resetAll = () => {
    setCourses([]);
    setResult(null);
  };

  return (
    <div className="app-container">
      <header>
        <h1>🎓 CGPA Calculator</h1>
      </header>

      <div className="form-section">
        <input
          type="text"
          placeholder="Course Name"
          value={courseName}
          onChange={(e) => setCourseName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Credit Hours"
          value={creditHours}
          onChange={(e) => setCreditHours(e.target.value)}
        />
        <select value={grade} onChange={(e) => setGrade(e.target.value)}>
          <option value="">Select Grade</option>
          {Object.keys(gradePoints).map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
        <div className="btn-group">
          <button onClick={addCourse}> Add</button>
          <button className="reset" onClick={resetAll}>
             Reset
          </button>
        </div>
      </div>

      {courses.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Course</th>
              <th>Credits</th>
              <th>Grade</th>
              <th>Remove</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c, i) => (
              <tr key={i}>
                <td>{c.courseName}</td>
                <td>{c.creditHours}</td>
                <td>{c.grade}</td>
                <td>
                  <button className="remove" onClick={() => removeCourse(i)}>
                    ❌
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <button className="calc-btn" onClick={calculateCGPA}>
         Calculate CGPA
      </button>

      {result && (
        <div className="result">
          <p>
            <strong>Total Credit Hours:</strong> {result.totalCH}
          </p>
          <p>
            <strong>Total Grade Points:</strong> {result.totalGP.toFixed(2)}
          </p>
          <h2> Final CGPA: {result.cgpa}</h2>
        </div>
      )}
    </div>
  );
}

export default App;
