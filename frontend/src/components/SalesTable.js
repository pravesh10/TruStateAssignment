import React from 'react';
import '../styles/App.css';

const SalesTable = ({ data }) => {
  if (!data || data.length === 0) {
    return <div className="no-data">No sales data found</div>;
  }

  return (
    <div className="sales-table-container">
      <table className="sales-table">
        <thead>
          <tr>
            <th>Customer Name</th>
            <th>Phone</th>
            <th>Region</th>
            <th>Product</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Total Amount</th>
            <th>Date</th>
            <th>Payment Method</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((sale, index) => (
            <tr key={index}>
              <td>{sale.customerName}</td>
              <td>{sale.phoneNumber}</td>
              <td>{sale.customerRegion}</td>
              <td>{sale.productName}</td>
              <td>{sale.productCategory}</td>
              <td>{sale.quantity}</td>
              <td>${sale.finalAmount.toFixed(2)}</td>
              <td>{new Date(sale.date).toLocaleDateString()}</td>
              <td>{sale.paymentMethod}</td>
              <td>
                <span className={`status-badge ${sale.orderStatus.toLowerCase()}`}>
                  {sale.orderStatus}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SalesTable;