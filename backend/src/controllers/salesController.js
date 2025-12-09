const SalesService = require('../services/salesService');
const salesModel = require('../models/salesModel');

const salesService = new SalesService(salesModel);

exports.getSales = async (req, res) => {
  try {
    const {
      search = '',
      page = 1,
      sortBy = 'date',
      customerRegion,
      gender,
      productCategory,
      tags,
      paymentMethod,
      minAge,
      maxAge,
      startDate,
      endDate
    } = req.query;

    let allData = salesModel.getAllData();

    allData = salesService.searchSales(search, allData);

    const filters = {};
    
    if (customerRegion) {
      filters.customerRegion = Array.isArray(customerRegion) 
        ? customerRegion 
        : customerRegion.split(',');
    }
    
    if (gender) {
      filters.gender = Array.isArray(gender) 
        ? gender 
        : gender.split(',');
    }
    
    if (productCategory) {
      filters.productCategory = Array.isArray(productCategory)
        ? productCategory
        : productCategory.split(',');
    }
    
    if (tags) {
      filters.tags = Array.isArray(tags) 
        ? tags 
        : tags.split(',');
    }
    
    if (paymentMethod) {
      filters.paymentMethod = Array.isArray(paymentMethod)
        ? paymentMethod
        : paymentMethod.split(',');
    }
    
    if (minAge || maxAge) {
      filters.ageRange = {
        min: minAge ? parseInt(minAge) : 0,
        max: maxAge ? parseInt(maxAge) : 100
      };
    }
    
    if (startDate || endDate) {
      filters.dateRange = {
        start: startDate || '2000-01-01',
        end: endDate || '2100-12-31'
      };
    }

    allData = salesService.filterSales(filters, allData);
    allData = salesService.sortSales(sortBy, allData);

    const pageNum = parseInt(page) || 1;
    const pageSize = 10;
    const result = salesService.paginate(allData, pageNum, pageSize);

    res.json({
      success: true,
      data: result.data,
      pagination: result.pagination,
      totalCount: allData.length
    });
  } catch (error) {
    console.error('Error in getSales:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching sales data',
      error: error.message
    });
  }
};

exports.getFilterOptions = async (req, res) => {
  try {
    const allData = salesModel.getAllData();
    const options = salesService.getFilterOptions(allData);
    
    res.json({
      success: true,
      data: options
    });
  } catch (error) {
    console.error('Error in getFilterOptions:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching filter options',
      error: error.message
    });
  }
};

exports.getHealth = (req, res) => {
  res.json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    recordCount: salesModel.getAllData().length
  });
};
