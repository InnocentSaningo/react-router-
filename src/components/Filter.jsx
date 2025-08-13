export default function Filter({
  filterTitle,
  setFilterTitle,
  filterRate,
  setFilterRate
}) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Search by title..."
        value={filterTitle}
        onChange={(e) => setFilterTitle(e.target.value)}
        style={{
          marginRight: "10px",
          padding: "5px",
          borderRadius: "4px",
          border: "1px solid #ccc"
        }}
      />
      <input
        type="number"
        min="0"
        max="5"
        placeholder="Min rating"
        value={filterRate}
        onChange={(e) => setFilterRate(Number(e.target.value))}
        style={{
          padding: "5px",
          borderRadius: "4px",
          border: "1px solid #ccc",
          width: "80px"
        }}
      />
    </div>
  );
}
