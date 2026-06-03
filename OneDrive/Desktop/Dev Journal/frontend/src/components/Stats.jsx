function Stats({ entries }) {

  const totalEntries = entries.length;

  const totalHours = entries.reduce(
    (sum, entry) =>
      sum + Number(entry.hours || 0),
    0
  );

  return (

    <div className="row mb-4">

      <div className="col-md-6">

        <div className="card text-center shadow-sm">

          <div className="card-body">

            <h5>Total Entries</h5>

            <h1>{totalEntries}</h1>

          </div>

        </div>

      </div>

      <div className="col-md-6">

        <div className="card text-center shadow-sm">

          <div className="card-body">

            <h5>Total Coding Hours</h5>

            <h1>{totalHours}</h1>

          </div>

        </div>

      </div>

    </div>

  );
}

export default Stats;