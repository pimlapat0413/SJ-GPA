import { useState } from "react";

type Subject = {
  name: string;
  grade: string;
};

const gradePoints: Record<string, number> = {
  A: 4.0,
  "B+": 3.5,
  B: 3.0,
  "C+": 2.5,
  C: 2.0,
  "D+": 1.5,
  D: 1.0,
  F: 0.0,
  W: 0.0 // ถอนวิชา ไม่คิดเกรด
};

export default function App() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [subjectName, setSubjectName] = useState("");
  const [subjectGrade, setSubjectGrade] = useState("A");
  const [gpa, setGpa] = useState<number | null>(null);

  // เพิ่มรายวิชา
  const addSubject = () => {
    if (!subjectName) return;
    setSubjects([...subjects, { name: subjectName, grade: subjectGrade }]);
    setSubjectName("");
    setSubjectGrade("A");
  };

  // ลบรายวิชา
  const removeSubject = (index: number) => {
    const newSubjects = subjects.filter((_, i) => i !== index);
    setSubjects(newSubjects);
  };

  // คำนวณ GPA
  const calculateGPA = () => {
    const validSubjects = subjects.filter((s) => s.grade !== "W"); // ตัดวิชาถอนออก
    if (validSubjects.length === 0) {
      setGpa(null);
      return;
    }

    const totalPoints = validSubjects.reduce(
      (sum, s) => sum + gradePoints[s.grade],
      0
    );
    setGpa(totalPoints / validSubjects.length);
  };

  return (
    <div style={{ margin: "20px" }}>
      <h1>ระบบจัดเก็บรายวิชาและเกรด</h1>

      <input
        type="text"
        placeholder="รายชื่อวิชา"
        value={subjectName}
        onChange={(e) => setSubjectName(e.target.value)}
      />

      <select
        value={subjectGrade}
        onChange={(e) => setSubjectGrade(e.target.value)}
        style={{ marginLeft: "10px" }}
      >
        {Object.keys(gradePoints).map((grade) => (
          <option key={grade} value={grade}>
            {grade}
          </option>
        ))}
      </select>

      <button onClick={addSubject} style={{ marginLeft: "10px" }}>
        เพิ่มรายวิชา
      </button>

      <h2>รายวิชาที่เพิ่มแล้ว</h2>
      <ul>
        {subjects.map((subject, index) => (
          <li
            key={index}
            style={{
              color: subject.grade === "F" ? "red" : "black",
              marginBottom: "5px"
            }}
          >
            {subject.name} ({subject.grade})
            <button
              onClick={() => removeSubject(index)}
              style={{ marginLeft: "10px" }}
            >
              ลบ
            </button>
          </li>
        ))}
      </ul>

      <button onClick={calculateGPA}>คำนวณ GPA</button>

      {gpa !== null && (
        <h3 style={{ marginTop: "10px" }}>
          GPA: {gpa.toFixed(2)}
        </h3>
      )}
    </div>
  );
}
