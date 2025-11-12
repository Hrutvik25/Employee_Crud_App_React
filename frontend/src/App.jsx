import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    salary: "",
    tenure: "",
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    const res = await axios.get("http://localhost:5000/employees");
    setEmployees(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      // If editing, send a PUT request
      await axios.put(`http://localhost:5000/employees/${editingId}`, form);
      setEditingId(null);
    } else {
      // If creating new
      await axios.post("http://localhost:5000/employees", form);
    }
    setForm({ name: "", email: "", salary: "", tenure: "" });
    fetchEmployees();
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/employees/${id}`);
    fetchEmployees();
  };

  const handleEdit = (employee) => {
    setForm({
      name: employee.name,
      email: employee.email,
      salary: employee.salary,
      tenure: employee.tenure,
    });
    setEditingId(employee.id);
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>{editingId ? "Edit Employee" : "Add Employee"}</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
        <input name="salary" value={form.salary} onChange={handleChange} placeholder="Salary" />
        <input name="tenure" value={form.tenure} onChange={handleChange} placeholder="Tenure" />
        <button type="submit">{editingId ? "Update" : "Add"}</button>
        {editingId && (
          <button type="button" onClick={() => {
            setForm({ name: "", email: "", salary: "", tenure: "" });
            setEditingId(null);
          }}>
            Cancel
          </button>
        )}
      </form>

      <h2>Employee List</h2>
      <ul>
        {employees.map((emp) => (
          <li key={emp.id}>
            {emp.name} - {emp.email} - ₹{emp.salary} - {emp.tenure} yrs
            <button onClick={() => handleEdit(emp)} style={{ marginLeft: "1rem" }}>Edit</button>
            <button onClick={() => handleDelete(emp.id)} style={{ marginLeft: "0.5rem" }}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
