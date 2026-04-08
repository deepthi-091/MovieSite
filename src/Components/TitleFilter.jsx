import styles from "./TitleFilter.module.css";

export default function TitleFilter({ value, onChange }) {
  return (
    <div className={styles.container}>
      <input
        type="text"
        className={styles.searchInput}
        placeholder="Search by title..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}