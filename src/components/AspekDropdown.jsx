import { memo, useCallback } from "react";
import "./AspekDropdown.css";

const AspekDropdown = memo(({ value, onChange, aspekId, mahasiswaId }) => {
  const handleChange = useCallback(
    (e) => {
      onChange(mahasiswaId, aspekId, parseInt(e.target.value));
    },
    [onChange, mahasiswaId, aspekId],
  );

  return (
    <select value={value} onChange={handleChange} className="aspek-dropdown">
      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
        <option key={num} value={num}>
          {num}
        </option>
      ))}
    </select>
  );
});

AspekDropdown.displayName = "AspekDropdown";

export default AspekDropdown;
