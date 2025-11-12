import React, { useEffect, useState } from "react";
import "./Dashboard.css";
import { useSelector, useDispatch } from "react-redux";
import { fetchWatch, fetchPerfs } from "../../../Slices/wpSlice";
import axios from "axios";

export default function Dashboard() {
  const dispatch = useDispatch();
  const { perfs, watch, isLoading } = useSelector((state) => state.wp);

  const [editingItem, setEditingItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [formVisible, setFormVisible] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    image: "",
    type: "perfume",
  });

  // ✅ Fetch perfumes & watches
  useEffect(() => {
    dispatch(fetchPerfs());
    dispatch(fetchWatch());
  }, [dispatch]);

  // ✅ Handle delete
  const handleDelete = async (id, type) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;
    try {
      await axios.delete(
        `http://localhost:3000/${type === "perfume" ? "Perfumelist" : "watchlist"}/${id}`
      );
      type === "perfume" ? dispatch(fetchPerfs()) : dispatch(fetchWatch());
    } catch (err) {
      alert("Error deleting item");
      console.error(err);
    }
  };

  // ✅ Handle edit — opens the same form with pre-filled data
  const handleEdit = (item, type) => {
    setEditingItem(item);
    setFormVisible(true);
    setFormData({ ...item, type });
  };

  // ✅ Handle add new product
  const handleAdd = () => {
    setFormVisible(true);
    setEditingItem(null);
    setFormData({
      title: "",
      description: "",
      price: "",
      image: "",
      type: "perfume",
    });
  };

  // ✅ Handle form submit (add or update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const endpoint =
        formData.type === "perfume" ? "Perfumelist" : "watchlist";

      if (editingItem) {
        // UPDATE existing
        await axios.put(`http://localhost:3000/${endpoint}/${editingItem.id}`, formData);
      } else {
        // ADD new
        await axios.post(`http://localhost:3000/${endpoint}`, formData);
      }

      // Refresh lists
      dispatch(fetchPerfs());
      dispatch(fetchWatch());

      // Reset form
      setFormVisible(false);
      setEditingItem(null);
      setFormData({
        title: "",
        description: "",
        price: "",
        image: "",
        type: "perfume",
      });
    } catch (err) {
      console.error("Submit failed:", err);
      alert("Error saving product");
    }
  };

  // ✅ Filter by search term
  const filteredPerfs = perfs.filter((p) =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const filteredWatch = watch.filter((w) =>
    w.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="dashboard-container">
      {/* Search & Add */}
    <div className="dashboard-actions">
  <div className="search-group">
    <input
      type="text"
      placeholder="🔍 Search products..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      className="search-input"
    />
    <button className="btn btn-success" onClick={handleAdd}>
      {formVisible ? "✖ Close Form" : "➕ Add Product"}
    </button>
  </div>
</div>


      {/* Add/Edit Form */}
      {formVisible && (
        <div className="add-product-panel">
          <h3>{editingItem ? "Edit Product" : "Add New Product"}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <select
                value={formData.type}
                onChange={(e) =>
                  setFormData({ ...formData, type: e.target.value })
                }
                required
              >
                <option value="perfume">Perfume</option>
                <option value="watch">Watch</option>
              </select>
              <input
                type="text"
                placeholder="Title"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                required
              />
            </div>

            <textarea
              placeholder="Description"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              required
            ></textarea>

            <div className="form-row">
              <input
                type="number"
                placeholder="Price"
                value={formData.price}
                onChange={(e) =>
                  setFormData({ ...formData, price: e.target.value })
                }
                required
              />
              <input
                type="text"
                placeholder="Image URL"
                value={formData.image}
                onChange={(e) =>
                  setFormData({ ...formData, image: e.target.value })
                }
                required
              />
            </div>

            <div className="panel-actions">
              <button type="submit" className="btn btn-success">
                {editingItem ? "Save Changes" : "Add Product"}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setFormVisible(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Perfumes */}
      <section className="per-sec">
        <h2 className="text-center fw-bold">Perfumes</h2>
        {isLoading ? (
          <p className="text-center text-white">Loading...</p>
        ) : filteredPerfs.length ? (
          <div className="grid">
            {filteredPerfs.map((p) => (
              <div key={p.id} className="perfume-card">
                <img src={p.image} alt={p.title} />
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <h5>${p.price}</h5>
                <div className="d-flex justify-content-center gap-2 mt-2">
                  <button
                    className="btn btn-sm btn-warning"
                    onClick={() => handleEdit(p, "perfume")}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(p.id, "perfume")}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-muted mt-3">No perfumes found.</p>
        )}
      </section>

      {/* Watches */}
      <section className="watch-sec">
        <h2 className="text-center fw-bold">Watches</h2>
        {isLoading ? (
          <p className="text-center text-white">Loading...</p>
        ) : filteredWatch.length ? (
          <div className="grid">
            {filteredWatch.map((w) => (
              <div key={w.id} className="watch-card">
                <img src={w.image} alt={w.title} />
                <h3>{w.title}</h3>
                <p>{w.description}</p>
                <h5>${w.price}</h5>
                <div className="d-flex justify-content-center gap-2 mt-2">
                  <button
                    className="btn btn-sm btn-warning"
                    onClick={() => handleEdit(w, "watch")}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(w.id, "watch")}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-muted mt-3">No watches found.</p>
        )}
      </section>
    </div>
  );
}
