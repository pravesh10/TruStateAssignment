import React from 'react';
import Select from 'react-select';
import '../styles/App.css';

const SortDropdown = ({ onSortChange }) => {
  const options = [
    { value: 'date', label: 'Date (Newest First)' },
    { value: 'quantity', label: 'Quantity' },
    { value: 'customerName', label: 'Customer Name (A-Z)' }
  ];

  return (
    <div className="sort-dropdown">
      <Select
        options={options}
        defaultValue={options[0]}
        onChange={(selected) => onSortChange(selected.value)}
        className="sort-select"
      />
    </div>
  );
};

export default SortDropdown;