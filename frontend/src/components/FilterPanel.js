import React, { useState } from 'react';
import Select from 'react-select';
import '../styles/App.css';

const FilterPanel = ({ options = {}, onFilterChange }) => {
  const [selectedFilters, setSelectedFilters] = useState({
    customerRegion: [],
    gender: [],
    productCategory: [],
    tags: [],
    paymentMethod: [],
    ageRange: { min: '', max: '' },
    dateRange: { start: '', end: '' }
  });

  const handleMultiSelect = (field, selected) => {
    const values = selected ? selected.map(item => item.value) : [];
    const newFilters = { ...selectedFilters, [field]: values };
    setSelectedFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleAgeChange = (field, value) => {
    const newAgeRange = { ...selectedFilters.ageRange, [field]: value };
    const newFilters = { ...selectedFilters, ageRange: newAgeRange };
    setSelectedFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleDateChange = (field, value) => {
    const newDateRange = { ...selectedFilters.dateRange, [field]: value };
    const newFilters = { ...selectedFilters, dateRange: newDateRange };
    setSelectedFilters(newFilters);
    onFilterChange(newFilters);
  };

  const getSelectOptions = (items) => {
    if (!items) return [];
    return items.map(item => ({ value: item, label: item }));
  };

  return (
    <div className="filter-panel">
      <h3>Filters</h3>
      <div className="filter-grid">
        <div className="filter-group">
          <label>Customer Region</label>
          <Select
            isMulti
            options={getSelectOptions(options.customerRegions)}
            onChange={(selected) => handleMultiSelect('customerRegion', selected)}
            placeholder="Select regions..."
          />
        </div>

        <div className="filter-group">
          <label>Gender</label>
          <Select
            isMulti
            options={getSelectOptions(options.genders)}
            onChange={(selected) => handleMultiSelect('gender', selected)}
            placeholder="Select genders..."
          />
        </div>

        <div className="filter-group">
          <label>Product Category</label>
          <Select
            isMulti
            options={getSelectOptions(options.productCategories)}
            onChange={(selected) => handleMultiSelect('productCategory', selected)}
            placeholder="Select categories..."
          />
        </div>

        <div className="filter-group">
          <label>Age Range</label>
          <div className="range-inputs">
            <input
              type="number"
              placeholder="Min"
              value={selectedFilters.ageRange.min}
              onChange={(e) => handleAgeChange('min', e.target.value)}
              min={options.ageRange?.min || 0}
              max={options.ageRange?.max || 100}
            />
            <span>to</span>
            <input
              type="number"
              placeholder="Max"
              value={selectedFilters.ageRange.max}
              onChange={(e) => handleAgeChange('max', e.target.value)}
              min={options.ageRange?.min || 0}
              max={options.ageRange?.max || 100}
            />
          </div>
        </div>

        <div className="filter-group">
          <label>Payment Method</label>
          <Select
            isMulti
            options={getSelectOptions(options.paymentMethods)}
            onChange={(selected) => handleMultiSelect('paymentMethod', selected)}
            placeholder="Select payment methods..."
          />
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;