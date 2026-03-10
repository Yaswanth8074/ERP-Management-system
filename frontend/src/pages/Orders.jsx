import { useEffect, useState } from "react";
import axios from "axios";
import { Plus, Trash2 } from "lucide-react";
import "../styles/products-orders.css";

export default function Orders() {
  const token = localStorage.getItem("token");

  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    customer: "",
    product: "",
    quantity: 1
  });

  const [selectedProduct, setSelectedProduct] = useState(null);

  /* ================= FETCH DATA ================= */
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const prodRes = await axios.get("http://localhost:5000/api/products", {
      headers: { Authorization: `Bearer ${token}` }
    });

    const orderRes = await axios.get("http://localhost:5000/api/orders", {
      headers: { Authorization: `Bearer ${token}` }
    });

    setProducts(prodRes.data);
    setOrders(orderRes.data);
  };

  /* ================= HANDLE CREATE ================= */
  const handleCreate = async (e) => {
    e.preventDefault();

    await axios.post(
      "http://localhost:5000/api/orders",
      form,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setShowModal(false);
    setForm({ customer: "", product: "", quantity: 1 });
    fetchData();
  };

  /* ================= DELETE ORDER ================= */
  const handleDelete = async (id) => {
    if (window.confirm("Delete this order?")) {
      await axios.delete(
        `http://localhost:5000/api/orders/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchData();
    }
  };

  /* ================= UPDATE STATUS ================= */
  const handleStatusChange = async (id, status) => {
    await axios.put(
      `http://localhost:5000/api/orders/${id}`,
      { status },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    fetchData();
  };

  /* ================= FILTER ================= */
  const filteredOrders = orders.filter(o =>
    o.customer.toLowerCase().includes(search.toLowerCase())
  );

  /* ================= TOTAL CALCULATION ================= */
  const total =
    selectedProduct && form.quantity
      ? selectedProduct.price * form.quantity
      : 0;

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <h2 className="page-title">Orders</h2>
        <button
          className="primary-btn"
          onClick={() => setShowModal(true)}
        >
          <Plus size={16} /> Create Order
        </button>
      </div>

      {/* SEARCH */}
      <input
        className="search-input"
        placeholder="Search by customer..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* TABLE */}
      <div className="data-table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Product</th>
              <th>Total</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredOrders.map(o => (
              <tr key={o._id}>
                <td>{o.customer}</td>
                <td>{o.product?.name}</td>
                <td>₹{o.total}</td>
                <td>
                  <span className={`badge badge-${o.status.toLowerCase()}`}>
                    {o.status}
                  </span>
                </td>
                <td>
                  <select
                    onChange={(e) =>
                      handleStatusChange(o._id, e.target.value)
                    }
                    defaultValue={o.status}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>

                  <button
                    className="icon-btn delete"
                    onClick={() => handleDelete(o._id)}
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
            <h3>Create Order</h3>

            <form onSubmit={handleCreate}>
              <input
                placeholder="Customer Name"
                value={form.customer}
                onChange={(e) =>
                  setForm({ ...form, customer: e.target.value })
                }
                required
              />

              <select
                value={form.product}
                onChange={(e) => {
                  const product = products.find(
                    p => p._id === e.target.value
                  );
                  setSelectedProduct(product);
                  setForm({ ...form, product: e.target.value });
                }}
                required
              >
                <option value="">Select Product</option>
                {products.map(p => (
                  <option key={p._id} value={p._id}>
                    {p.name} (₹{p.price})
                  </option>
                ))}
              </select>

              <input
                type="number"
                placeholder="Quantity"
                value={form.quantity}
                onChange={(e) =>
                  setForm({ ...form, quantity: e.target.value })
                }
                required
              />

              <p><strong>Total: ₹{total}</strong></p>

              <div className="modal-actions">
                <button className="primary-btn">Create</button>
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