import React, { useEffect, useState } from "react";
import { useWorkoutsContext } from "../hooks/useWorkoutsContext";
import { readApiResponse, workoutsUrl } from "../api";
import "../index.css";

function Students() {
  const { workouts, dispatch } = useWorkoutsContext();
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await fetch(workoutsUrl());
        const json = await readApiResponse(response);

        if (!response.ok) {
          throw new Error(json.error || `Request failed with status ${response.status}`);
        }

        setError("");
        dispatch({ type: "SET_WORKOUTS", payload: json });
      } catch (error) {
        setError(error.message);
      }
    };

    fetchStudents();
  }, [dispatch]);

  const students = workouts || [];

  return (
    <div>
      <table className="students-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Phone</th>
            <th>Course</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {error ? (
            <tr>
              <td colSpan="7" className="empty-message">{error}</td>
            </tr>
          ) : students.length === 0 ? (
            <tr>
              <td colSpan="7" className="empty-message">
                No registered students found.
              </td>
            </tr>
          ) : (
            students.map((student, index) => (
              <tr key={student._id}>
                <td>ST-{String(index + 1).padStart(4, "0")}</td>
                <td>{student.firstName}</td>
                <td>{student.lastName}</td>
                <td>{student.phone}</td>
                <td>{student.course}</td>
                <td>Registered</td>
                <td>-</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Students;