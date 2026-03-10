import { useEffect, useState } from "react";
import axios from "axios";
import { Pencil, Trash2, Plus } from "lucide-react";
import "../styles/products-orders.css";

export default function Products() {
  const token = localStorage.getItem("token");

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    price: "",
    stock: ""
  });

  /* ================= FETCH PRODUCTS ================= */
  const fetchProducts = async () => {
    const res = await axios.get("http://localhost:5000/api/products", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  /* ================= HANDLE ADD / UPDATE ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await axios.put(
        `http://localhost:5000/api/products/${editingId}`,
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );
    } else {
      await axios.post(
        "http://localhost:5000/api/products",
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );
    }

    setShowModal(false);
    setEditingId(null);
    setForm({ name: "", price: "", stock: "" });
    fetchProducts();
  };

  /* ================= EDIT PRODUCT ================= */
  const handleEdit = (product) => {
    setForm(product);
    setEditingId(product._id);
    setShowModal(true);
  };

  /* ================= DELETE PRODUCT ================= */
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      await axios.delete(
        `http://localhost:5000/api/products/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchProducts();
    }
  };

  /* ================= SEARCH FILTER ================= */
  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <h2 className="page-title">Products</h2>
        <button
          className="primary-btn"
          onClick={() => setShowModal(true)}
        >
          <Plus size={16} /> Add Product
        </button>
      </div>

      {/* SEARCH */}
      <input
        className="search-input"
        placeholder="Search product..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* TABLE */}
      <div className="data-table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.map(p => (
              <tr key={p._id}>
                <td>{p.name}</td>
                <td>₹{p.price}</td>
                <td>
                  {p.stock < 5 ? (
                    <span className="badge badge-low">
                      Low ({p.stock})
                    </span>
                  ) : (
                    p.stock
                  )}
                </td>
                <td>
                  <button
                    className="icon-btn edit"
                    onClick={() => handleEdit(p)}
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    className="icon-btn delete"
                    onClick={() => handleDelete(p._id)}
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
            <h3>{editingId ? "Edit Product" : "Add Product"}</h3>

            <form onSubmit={handleSubmit}>
              <input
                placeholder="Product Name"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                required
              />

              <input
                type="number"
                placeholder="Price"
                value={form.price}
                onChange={(e) =>
                  setForm({ ...form, price: e.target.value })
                }
                required
              />

              <input
                type="number"
                placeholder="Stock"
                value={form.stock}
                onChange={(e) =>
                  setForm({ ...form, stock: e.target.value })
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