import { useEffect, useState } from "react";
import axios from "axios";
import { Plus, Pencil, Trash2 } from "lucide-react";
import "../styles/products-orders.css";

export default function Customers() {
  const token = localStorage.getItem("token");

  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: ""
  });

  /* ================= FETCH CUSTOMERS ================= */
  const fetchCustomers = async () => {
    const res = await axios.get("http://localhost:5000/api/customers", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setCustomers(res.data);
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  /* ================= ADD / UPDATE ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await axios.put(
        `http://localhost:5000/api/customers/${editingId}`,
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );
    } else {
      await axios.post(
        "http://localhost:5000/api/customers",
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );
    }

    setShowModal(false);
    setEditingId(null);
    setForm({ name: "", email: "", phone: "" });
    fetchCustomers();
  };

  /* ================= EDIT ================= */
  const handleEdit = (customer) => {
    setForm(customer);
    setEditingId(customer._id);
    setShowModal(true);
  };

  /* ================= DELETE ================= */
  const handleDelete = async (id) => {
    if (window.confirm("Delete this customer?")) {
      await axios.delete(
        `http://localhost:5000/api/customers/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchCustomers();
    }
  };

  /* ================= SEARCH ================= */
  const filteredCustomers = customers.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-wrapper">

      <div className="page-header">
        <h2 className="page-title">Customers</h2>

        <button
          className="primary-btn"
          onClick={() => setShowModal(true)}
        >
          <Plus size={16} /> Add Customer
        </button>
      </div>

      {/* SEARCH */}
      <input
        className="search-input"
        placeholder="Search customer..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* TABLE */}
      <div className="data-table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredCustomers.map((c) => (
              <tr key={c._id}>
                <td>{c.name}</td>
                <td>{c.email}</td>
                <td>{c.phone}</td>

                <td>
                  <button
                    className="icon-btn edit"
                    onClick={() => handleEdit(c)}
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    className="icon-btn delete"
                    onClick={() => handleDelete(c._id)}
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">

            <h3>{editingId ? "Edit Customer" : "Add Customer"}</h3>

            <form onSubmit={handleSubmit}>

              <input
                placeholder="Customer Name"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                required
              />

              <input
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                required
              />

              <input
                placeholder="Phone"
                value={form.phone}
                onChange={(e) =>
                  setForm({ ...form, phone: e.target.value })
                }
                required
              />

              <div className="modal-actions">
                <button className="primary-btn">
                  {editingId ? "Update" : "Add"}
                </button>

                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}



