import React, { useEffect, useState } from "react";

interface MenuItem {
  _id?: string;
  name: string;
  description: string;
  price: number;

  image?: string;
}

const MenuManagement = () => {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [form, setForm] = useState<MenuItem>({
    name: "",
    description: "",
    price: 0
  });
  const [file, setFile] = useState<File | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);


  const fetchMenu = async () => {
    const res = await fetch("http://localhost:3000/api/menu");
    const data = await res.json();
    setMenu(data);
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("description", form.description);
    formData.append("price", String(form.price));
    
    if (file) formData.append("image", file);

    const url = editingId
      ? `http://localhost:3000/api/menu/${editingId}`
      : "http://localhost:3000/api/menu";
    const method = editingId ? "PUT" : "POST";

    await fetch(url, { method, body: formData });

    
    setForm({ name: "", description: "", price: 0 });
    setFile(null);
    setEditingId(null);
    fetchMenu();
  };

  
  const handleEdit = (item: MenuItem) => {
    setForm({
      name: item.name,
      description: item.description,
      price: item.price,
     
    });
    setEditingId(item._id || null);
  };


  const cancelEdit = () => {
    setEditingId(null);
    setForm({ name: "", description: "", price: 0});
    setFile(null);
  };

  
  const handleDelete = async (id: string) => {
    await fetch(`http://localhost:3000/api/menu/${id}`, { method: "DELETE" });
    fetchMenu();
  };

  return (
    <div className="min-h-screen bg-[#fbf7f3] p-10">
      <h1 className="text-3xl font-bold mb-6 text-slate-800">🍴 Menu Management</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow-md border"
        >
          <h2 className="text-xl font-semibold mb-4">
            {editingId ? "Edit Item" : "Add New Item"}
          </h2>

          <input
            type="text"
            placeholder="Item Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full p-2 border mb-3 rounded"
            required
          />

          <textarea
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full p-2 border mb-3 rounded"
            required
          />

          <input
            type="number"
            placeholder="Price"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: parseFloat(e.target.value) })}
            className="w-full p-2 border mb-3 rounded"
            required
          />

          

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="w-full mb-3"
          />

          <div className="flex gap-2">
            <button
              type="submit"
              className="bg-orange-500 text-white px-4 py-2 rounded-md hover:bg-orange-600"
            >
              {editingId ? "Update Item" : "Add Item"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={cancelEdit}
                className="bg-gray-300 text-black px-4 py-2 rounded-md hover:bg-gray-400"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

       
        <div className="bg-white p-6 rounded-xl shadow-md border overflow-auto">
          <h2 className="text-xl font-semibold mb-4">Existing Menu</h2>
          <table className="w-full border">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="border p-2">Image</th>
                <th className="border p-2">Item</th>
                <th className="border p-2">Price</th>
                <th className="border p-2 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {menu.map((item) => (
                <tr key={item._id} className="hover:bg-gray-50">
                  <td className="border p-2">
                    {item.image && (
                      <img
                        src={`http://localhost:3000${item.image}`}
                        alt={item.name}
                        className="w-10 h-10 rounded object-cover"
                      />
                    )}
                  </td>
                  <td className="border p-2">{item.name}</td>
                  <td className="border p-2">${item.price.toFixed(2)}</td>
                  <td className="border p-2 text-center space-x-3">
                    <button
                      onClick={() => handleEdit(item)}
                      className="text-blue-600 hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item._id!)}
                      className="text-red-500 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MenuManagement;
