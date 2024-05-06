import React from "react";

export const SelectionList: React.FC<{
  options: string[];
  onSelect: (selectedName: string) => void;
}> = ({ options, onSelect }) => (
  <div>
    {options.map((name, index) => (
      <div key={index}>
        <input
          type="radio"
          id={`option-${index}`}
          name="options"
          value={name}
          onChange={() => onSelect(name)}
        />
        <label htmlFor={`option-${index}`}>{name}</label>
      </div>
    ))}
  </div>
);
