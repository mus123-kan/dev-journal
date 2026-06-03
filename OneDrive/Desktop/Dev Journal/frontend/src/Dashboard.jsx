import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import EntryForm from "./components/EntryForm";
import EntryList from "./components/EntryList";
import Stats from "./components/Stats";

function Dashboard() {
  const [entries, setEntries] = useState([]);
  const [editingEntry, setEditingEntry] = useState(null);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // 🔐 Auth check
  useEffect(() => {
    const user = localStorage.getItem("user");

    if (!user) {
      navigate("/");
    } else {
      fetchEntries();
    }
  }, [navigate]);

  // 📥 Get all entries
  const fetchEntries = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:5000/entries");
      setEntries(res.data);
    } catch (error) {
      console.log("Error fetching entries:", error);
    }
  };

  // ➕ Add entry
  const addEntry = async (data) => {
    try {
      await axios.post("http://127.0.0.1:5000/entries", data);
      fetchEntries();
    } catch (error) {
      console.log("Error adding entry:", error);
    }
  };

  // ✏️ Update entry
  const updateEntry = async (id, data) => {
    try {
      await axios.put(`http://127.0.0.1:5000/entries/${id}`, data);
      setEditingEntry(null);
      fetchEntries();
    } catch (error) {
      console.log("Error updating entry:", error);
    }
  };

  // 🗑️ Delete entry
  const deleteEntry = async (id) => {
    try {
      await axios.delete(`http://127.0.0.1:5000/entries/${id}`);
      fetchEntries();
    } catch (error) {
      console.log("Error deleting entry:", error);
    }
  };

  // 🔍 Search filter
  const filteredEntries = entries.filter((entry) =>
    entry.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <div className="container mt-4">

        {/* 🚀 HEADER SECTION (FIXED) */}
        <div className="text-center mb-4">
          <h1 className="fw-bold text-primary">
            Dev Journal
          </h1>

          <p className="text-muted">
            Track your daily coding progress like a pro 🚀
          </p>
        </div>

        {/* 📊 STATS */}
        <Stats entries={entries} />

        {/* 🔍 SEARCH BOX */}
        <input
          type="text"
          className="form-control mb-4"
          placeholder="Search Entries..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* ➕ ENTRY FORM */}
        <EntryForm
          addEntry={addEntry}
          updateEntry={updateEntry}
          editingEntry={editingEntry}
        />

        {/* 📄 ENTRY LIST */}
        <EntryList
          entries={filteredEntries}
          deleteEntry={deleteEntry}
          editEntry={setEditingEntry}
        />

      </div>
    </>
  );
}

export default Dashboard;