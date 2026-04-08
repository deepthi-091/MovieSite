export default function TitleFilter({ value, onChange }) {
  return (
    <div style={{ marginBottom: "15px" }}>
      <input
        type="text"
        placeholder="Search by title..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ padding: "8px", width: "250px" }}
      />
    </div>
  );
}