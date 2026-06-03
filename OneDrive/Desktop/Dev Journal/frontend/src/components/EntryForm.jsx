import { useState, useEffect } from "react";

function EntryForm({
  addEntry,
  updateEntry,
  editingEntry
}) {

  const [data, setData] = useState({
    title: "",
    learning: "",
    mood: "Good",
    hours: "",
    skills: ""
  });

  useEffect(() => {

    if (editingEntry) {
      setData({
        title: editingEntry.title,
        learning: editingEntry.learning,
        mood: editingEntry.mood,
        hours: editingEntry.hours,
        skills: editingEntry.skills
      });
    }

  }, [editingEntry]);

  const submit = (e) => {

    e.preventDefault();

    if (editingEntry) {
      updateEntry(editingEntry.id, data);
    } else {
      addEntry(data);
    }

    setData({
      title: "",
      learning: "",
      mood: "Good",
      hours: "",
      skills: ""
    });
  };

  return (

    <div className="card mb-4">
      <div className="card-body">

        <h3 className="mb-3">
          {editingEntry
            ? "Update Entry"
            : "Add New Entry"}
        </h3>

        <form onSubmit={submit}>

          <div className="mb-3">
            <label className="form-label">
              Work Done
            </label>

            <input
              type="text"
              className="form-control"
              value={data.title}
              onChange={(e) =>
                setData({
                  ...data,
                  title: e.target.value
                })
              }
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              What Did You Learn?
            </label>

            <textarea
              className="form-control"
              rows="3"
              value={data.learning}
              onChange={(e) =>
                setData({
                  ...data,
                  learning: e.target.value
                })
              }
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Mood
            </label>

            <select
              className="form-select"
              value={data.mood}
              onChange={(e) =>
                setData({
                  ...data,
                  mood: e.target.value
                })
              }
            >
              <option>Great</option>
              <option>Good</option>
              <option>Neutral</option>
              <option>Tough</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">
              Coding Hours
            </label>

            <input
              type="number"
              className="form-control"
              value={data.hours}
              onChange={(e) =>
                setData({
                  ...data,
                  hours: e.target.value
                })
              }
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Skills Practiced
            </label>

            <input
              type="text"
              className="form-control"
              value={data.skills}
              onChange={(e) =>
                setData({
                  ...data,
                  skills: e.target.value
                })
              }
              required
            />
          </div>

          <button
            className="btn btn-primary"
            type="submit"
          >
            {editingEntry
              ? "Update Entry"
              : "Save Entry"}
          </button>

        </form>

      </div>
    </div>

  );
}

export default EntryForm;