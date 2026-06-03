function EntryList({
  entries,
  deleteEntry,
  editEntry
}) {
  return (
    <div>

      {/* 📌 HEADER */}
      <h2 className="mb-3 fw-bold">
        Journal Entries
      </h2>

      {/* 📭 EMPTY STATE */}
      {entries.length === 0 ? (
        <div className="text-center text-muted p-4">
          <h5>No entries found 😴</h5>
          <p>Start by adding your first Dev Journal entry!</p>
        </div>
      ) : (

        entries.map((entry) => (

          <div
            className="card mb-3 shadow-sm"
            key={entry.id}
          >

            <div className="card-body">

              {/* 📝 TITLE */}
              <h4 className="card-title">
                {entry.title}
              </h4>

              {/* 📘 LEARNING */}
              <p className="card-text">
                <strong>Learning:</strong>{" "}
                {entry.learning}
              </p>

              {/* 😃 MOOD BADGE */}
              <p>
                <strong>Mood:</strong>{" "}

                <span className={`badge ${
                  entry.mood === "Great"
                    ? "bg-success"
                    : entry.mood === "Good"
                    ? "bg-primary"
                    : entry.mood === "Neutral"
                    ? "bg-warning text-dark"
                    : "bg-danger"
                }`}>
                  {entry.mood}
                </span>
              </p>

              {/* ⏱ HOURS BADGE */}
              <p>
                <strong>Hours:</strong>{" "}
                <span className="badge bg-dark">
                  {entry.hours} hrs
                </span>
              </p>

              {/* 🧠 SKILLS TAGS */}
              <p>
                <strong>Skills:</strong>{" "}
                {entry.skills?.split(",").map((skill, i) => (
                  <span
                    key={i}
                    className="badge bg-info text-dark me-1"
                  >
                    {skill.trim()}
                  </span>
                ))}
              </p>

              {/* 🎯 ACTION BUTTONS */}
              <div className="mt-3">

                <button
                  className="btn btn-warning me-2"
                  onClick={() => editEntry(entry)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger"
                  onClick={() => deleteEntry(entry.id)}
                >
                  Delete
                </button>

              </div>

            </div>
          </div>

        ))
      )}

    </div>
  );
}

export default EntryList;