import React, { useEffect } from "react";
import { useWorkoutsContext } from "../hooks/useWorkoutsContext";
import { workoutsUrl } from "../api";
import "../index.css";

function Students() {
  const { workouts, dispatch } = useWorkoutsContext();

  useEffect(() => {
    const fetchStudents = async () => {
      const response = await fetch(workoutsUrl());
      const json = await response.json();

      if (response.ok) {
        dispatch({ type: "SET_WORKOUTS", payload: json });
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
          {students.length === 0 ? (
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