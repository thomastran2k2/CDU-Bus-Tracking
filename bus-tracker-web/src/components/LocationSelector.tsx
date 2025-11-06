// src/features/timetable/LocationSelector.tsx
import React, { useState } from "react";
import { locations } from "../feature/locations";

type Props = {
  onSelect: (location: string) => void;
};

export default function LocationSelector({ onSelect }: Props) {
  const [selected, setSelected] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setSelected(value);
    onSelect(value);
  };

  return (
    <div style={{ marginBottom: "1rem" }}>
      <label htmlFor="location-select" style={{ marginRight: "0.5rem" }}>
        Choose starting point:
      </label>
      <select id="location-select" value={selected} onChange={handleChange}>
        <option value="">-- Select --</option>
        {Object.keys(locations).map((loc) => (
          <option key={loc} value={loc}>
            {loc}
          </option>
        ))}
      </select>
    </div>
  );
}