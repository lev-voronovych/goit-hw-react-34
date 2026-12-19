export const Filter = ({ value, onChange }) => (
  <label className="filter">
    Find contacts by name
    <input
      type="text"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  </label>
);
