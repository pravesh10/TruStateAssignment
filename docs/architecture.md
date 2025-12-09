# Retail Sales Management System - Architecture Document

## Overview
The Retail Sales Management System is a full-stack application built with a React frontend and Node.js/Express backend. It provides search, filtering, sorting, and pagination functionalities for sales data.

## Backend Architecture

### Technology Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Data Processing**: CSV-parser for data import
- **API**: RESTful endpoints

### Folder Structure

backend/
├── src/
│ ├── controllers/ # Request handlers
│ ├── services/ # Business logic
│ ├── models/ # Data models
│ ├── routes/ # API routes
│ └── utils/ # Utility functions
├── data/ # CSV data files
└── package.json

### Key Components
1. **SalesModel**: Handles data loading from CSV/sample data
2. **SalesService**: Contains search, filter, sort, and pagination logic
3. **SalesController**: Processes HTTP requests and responses
4. **SalesRoutes**: Defines API endpoints

### Data Flow
1. Client sends request with query parameters
2. Routes direct to appropriate controller
3. Controller calls service methods
4. Service processes data with filters/search/sort
5. Response sent back to client

## Frontend Architecture

### Technology Stack
- **Framework**: React.js
- **HTTP Client**: Axios
- **UI Components**: React Select for dropdowns
- **Styling**: CSS modules

### Folder Structure
frontend/
├── src/
│ ├── components/ # Reusable UI components
│ ├── pages/ # Page components
│ ├── services/ # API service layer
│ ├── styles/ # CSS files
│ ├── App.js # Main App component
│ └── index.js # Entry point
├── public/ # Static assets
└── package.json