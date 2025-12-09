import React, { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import SalesTable from '../components/SalesTable';
import Pagination from '../components/Pagination';
import SortDropdown from '../components/SortDropdown';
import { fetchSalesData, fetchFilterOptions } from '../services/api';
import '../styles/App.css';

const Dashboard = () => {
  const [salesData, setSalesData] = useState([]);
  const [filterOptions, setFilterOptions] = useState({});
  const [filters, setFilters] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [pagination, setPagination] = useState({
    currentPage: 1,
    pageSize: 10,
    totalItems: 0,
    totalPages: 1
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      const options = await fetchFilterOptions();
      setFilterOptions(options);
      await loadSalesData();
    } catch (error) {
      console.error('Error loading initial data:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadSalesData = async (page = 1) => {
    setLoading(true);
    try {
      const params = {
        search: searchQuery,
        page: page,
        sortBy: sortBy,
        ...filters
      };

      const response = await fetchSalesData(params);
      setSalesData(response.data);
      setPagination(response.pagination);
    } catch (error) {
      console.error('Error loading sales data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    loadSalesData(1);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    loadSalesData(1);
  };

  const handleSortChange = (sortOption) => {
    setSortBy(sortOption);
    loadSalesData(1);
  };

  const handlePageChange = (page) => {
    loadSalesData(page);
  };

  return (
    <div className="dashboard">
      <div className="controls-container">
        <div className="search-sort-container">
          <SearchBar onSearch={handleSearch} />
          <SortDropdown onSortChange={handleSortChange} />
        </div>
        
        <FilterPanel 
          options={filterOptions}
          onFilterChange={handleFilterChange}
        />
      </div>

      <div className="data-section">
        {loading ? (
          <div className="loading">Loading sales data...</div>
        ) : salesData.length === 0 ? (
          <div className="no-data">No sales data found matching your criteria</div>
        ) : (
          <>
            <SalesTable data={salesData} />
            <Pagination 
              pagination={pagination}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
