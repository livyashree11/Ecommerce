import React, { useEffect, useState } from "react";

interface User {
  _id?: string;
  name: string;
  email: string;
  role: string;
  status: string;
  lastLogin?: string;
}

const UserManagement = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [form, setForm] = useState<User>({
    name: "",
    email: "",
    role: "Customer",
    status: "Active",
  });

  const fetchUsers = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/users");
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

 
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch("http://localhost:3000/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setForm({ name: "", email: "", role: "Customer", status: "Active" });
      fetchUsers();
    } catch (err) {
      console.error("Error adding user:", err);
    }
  };

  
  const handleDelete = async (id: string) => {
    try {
      await fetch(`http://localhost:3000/api/users/${id}`, { method: "DELETE" });
      fetchUsers();
    } catch (err) {
      console.error("Error deleting user:", err);
    }
  };

  return (
    <div className="min-h-screen bg-[#fbf7f3] p-10">
      <h1 className="text-3xl font-bold mb-6 text-slate-800">👥 User Management</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow-md border"
        >
          <h2 className="text-xl font-semibold mb-4">Add New User</h2>

          <input
            type="text"
            placeholder="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full p-2 border mb-3 rounded"
            required
          />
          <input
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full p-2 border mb-3 rounded"
            required
          />

          <select
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            className="w-full p-2 border mb-3 rounded"
          >
            <option value="Admin">Admin</option>
            <option value="Staff">Staff</option>
            <option value="Customer">Customer</option>
          </select>

          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            className="w-full p-2 border mb-4 rounded"
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Pending">Pending</option>
          </select>

          <button
            type="submit"
            className="bg-orange-500 text-white px-4 py-2 rounded-md hover:bg-orange-600"
          >
            Add User
          </button>
        </form>

        
        <div className="bg-white p-6 rounded-xl shadow-md border">
          <h2 className="text-xl font-semibold mb-4">Existing Users</h2>
          {users.length === 0 ? (
            <p className="text-slate-500">No users found.</p>
          ) : (
            <table className="w-full border text-left">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-2">Name</th>
                  <th className="border p-2">Email</th>
                  <th className="border p-2">Role</th>
                  <th className="border p-2">Status</th>
                  <th className="border p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id} className="hover:bg-gray-50">
                    <td className="border p-2">{user.name}</td>
                    <td className="border p-2">{user.email}</td>
                    <td className="border p-2">{user.role}</td>
                    <td className="border p-2">{user.status}</td>
                    <td className="border p-2">
                      <button
                        onClick={() => handleDelete(user._id!)}
                        className="text-red-500 hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserManagement;
