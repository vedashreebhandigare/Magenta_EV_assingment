import { useEffect, useState } from "react";
import logo from "../assets/magenta-logo.png";

const Dashboard = () => {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  
  // Edit state
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editAge, setEditAge] = useState("");

  // Fetch students
  const fetchStudents = async () => {
    const res = await fetch("http://localhost:8001/students");
    const data = await res.json();
    setStudents(data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Add student
  const addStudent = async () => {
    if (!name || !email || !age) return;
    await fetch("http://localhost:8001/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, age: Number(age) }),
    });

    setName("");
    setEmail("");
    setAge("");
    fetchStudents();
  };

  // Delete student
  const deleteStudent = async (id) => {
    await fetch(`http://localhost:8001/students/${id}`, {
      method: "DELETE",
    });
    fetchStudents();
  };

  // Start editing
  const startEdit = (student) => {
    setEditingId(student.id);
    setEditName(student.name);
    setEditEmail(student.email);
    setEditAge(student.age);
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingId(null);
    setEditName("");
    setEditEmail("");
    setEditAge("");
  };

  // Update student
  const updateStudent = async (id) => {
    await fetch(`http://localhost:8001/students/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: editName, email: editEmail, age: Number(editAge) }),
    });
    cancelEdit();
    fetchStudents();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-fuchsia-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-fuchsia-600 to-pink-500 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={logo} alt="Magenta Logo" className="h-10" />
            <h1 className="text-2xl font-bold text-white">Student Dashboard</h1>
          </div>
          <button
            onClick={() => {
              localStorage.removeItem("token");
              window.location.reload();
            }}
            className="px-5 py-2 bg-white/20 hover:bg-white/30 text-white rounded-full font-medium transition-all duration-300 backdrop-blur-sm border border-white/30"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Add Student Card */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border border-fuchsia-100">
          <h2 className="text-xl font-semibold text-fuchsia-700 mb-4 flex items-center gap-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Add New Student
          </h2>
          <div className="flex flex-wrap gap-4">
            <input
              placeholder="Full Name"
              className="flex-1 min-w-[200px] px-4 py-3 bg-gray-50 text-gray-800 rounded-xl border border-fuchsia-200 focus:outline-none focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-200 transition placeholder-gray-400"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              placeholder="Email Address"
              type="email"
              className="flex-1 min-w-[200px] px-4 py-3 bg-gray-50 text-gray-800 rounded-xl border border-fuchsia-200 focus:outline-none focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-200 transition placeholder-gray-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              placeholder="Age"
              type="number"
              className="w-24 px-4 py-3 bg-gray-50 text-gray-800 rounded-xl border border-fuchsia-200 focus:outline-none focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-200 transition placeholder-gray-400"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
            <button
              onClick={addStudent}
              className="px-8 py-3 bg-gradient-to-r from-fuchsia-500 to-pink-500 hover:from-fuchsia-600 hover:to-pink-600 text-white rounded-xl font-semibold shadow-md hover:shadow-lg transition-all duration-300"
            >
              Add Student
            </button>
          </div>
        </div>

        {/* Students Table Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-fuchsia-100">
          <div className="bg-gradient-to-r from-fuchsia-600 to-pink-500 px-6 py-4">
            <h2 className="text-xl font-semibold text-white flex items-center gap-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
              </svg>
              Student Records ({students.length})
            </h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-fuchsia-50 border-b border-fuchsia-100">
                  <th className="text-left px-6 py-4 text-fuchsia-700 font-semibold">Name</th>
                  <th className="text-left px-6 py-4 text-fuchsia-700 font-semibold">Email</th>
                  <th className="text-left px-6 py-4 text-fuchsia-700 font-semibold">Age</th>
                  <th className="text-center px-6 py-4 text-fuchsia-700 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-12 text-center text-gray-400">
                      <svg className="w-16 h-16 mx-auto mb-4 text-fuchsia-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      No students yet. Add your first student above!
                    </td>
                  </tr>
                ) : (
                  students.map((s, index) => (
                    <tr 
                      key={s.id} 
                      className={`border-b border-fuchsia-50 hover:bg-fuchsia-50/50 transition-colors ${
                        index % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                      }`}
                    >
                      {editingId === s.id ? (
                        <>
                          <td className="px-6 py-4">
                            <input
                              value={editName}
                              onChange={(e) => setEditName(e.target.value)}
                              className="w-full px-3 py-2 rounded-lg border border-fuchsia-300 focus:outline-none focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-200"
                            />
                          </td>
                          <td className="px-6 py-4">
                            <input
                              value={editEmail}
                              onChange={(e) => setEditEmail(e.target.value)}
                              className="w-full px-3 py-2 rounded-lg border border-fuchsia-300 focus:outline-none focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-200"
                            />
                          </td>
                          <td className="px-6 py-4">
                            <input
                              type="number"
                              value={editAge}
                              onChange={(e) => setEditAge(e.target.value)}
                              className="w-20 px-3 py-2 rounded-lg border border-fuchsia-300 focus:outline-none focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-200"
                            />
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => updateStudent(s.id)}
                                className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium transition-colors"
                              >
                                Save
                              </button>
                              <button
                                onClick={cancelEdit}
                                className="px-4 py-2 bg-gray-400 hover:bg-gray-500 text-white rounded-lg font-medium transition-colors"
                              >
                                Cancel
                              </button>
                            </div>
                          </td>
                        </>
                      ) : (
                        <>
                          <td className="px-6 py-4 font-medium text-gray-800">{s.name}</td>
                          <td className="px-6 py-4 text-gray-600">{s.email}</td>
                          <td className="px-6 py-4 text-gray-600">{s.age}</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => startEdit(s)}
                                className="px-4 py-2 bg-fuchsia-100 hover:bg-fuchsia-200 text-fuchsia-700 rounded-lg font-medium transition-colors"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => deleteStudent(s.id)}
                                className="px-4 py-2 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg font-medium transition-colors"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-400 text-sm">
          © 2026 Magenta EV. All rights reserved.
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
