class SalesService {
  constructor(model) {
    this.model = model;
  }

  searchSales(query, data) {
    if (!query || query.trim() === '') return data;
    
    const searchTerm = query.toLowerCase().trim();
    return data.filter(item => 
      item.customerName.toLowerCase().includes(searchTerm) ||
      item.phoneNumber.includes(searchTerm)
    );
  }

  filterSales(filters, data) {
    let filteredData = [...data];

    if (filters.customerRegion && filters.customerRegion.length > 0) {
      filteredData = filteredData.filter(item => 
        filters.customerRegion.includes(item.customerRegion)
      );
    }

    if (filters.gender && filters.gender.length > 0) {
      filteredData = filteredData.filter(item => 
        filters.gender.includes(item.gender)
      );
    }

    if (filters.ageRange && (filters.ageRange.min || filters.ageRange.max)) {
      const min = filters.ageRange.min ? parseInt(filters.ageRange.min) : 0;
      const max = filters.ageRange.max ? parseInt(filters.ageRange.max) : 100;
      filteredData = filteredData.filter(item => 
        item.age >= min && item.age <= max
      );
    }

    if (filters.productCategory && filters.productCategory.length > 0) {
      filteredData = filteredData.filter(item => 
        filters.productCategory.includes(item.productCategory)
      );
    }

    if (filters.tags && filters.tags.length > 0) {
      filteredData = filteredData.filter(item => 
        filters.tags.some(tag => item.tags.includes(tag))
      );
    }

    if (filters.paymentMethod && filters.paymentMethod.length > 0) {
      filteredData = filteredData.filter(item => 
        filters.paymentMethod.includes(item.paymentMethod)
      );
    }

    if (filters.dateRange && (filters.dateRange.start || filters.dateRange.end)) {
      const start = filters.dateRange.start ? new Date(filters.dateRange.start) : new Date('2000-01-01');
      const end = filters.dateRange.end ? new Date(filters.dateRange.end) : new Date('2100-12-31');
      filteredData = filteredData.filter(item => {
        const itemDate = new Date(item.date);
        return itemDate >= start && itemDate <= end;
      });
    }

    return filteredData;
  }

  sortSales(sortBy, data) {
    const sortedData = [...data];
    
    switch(sortBy) {
      case 'date':
        return sortedData.sort((a, b) => new Date(b.date) - new Date(a.date));
      case 'quantity':
        return sortedData.sort((a, b) => b.quantity - a.quantity);
      case 'customerName':
        return sortedData.sort((a, b) => 
          a.customerName.localeCompare(b.customerName)
        );
      default:
        return sortedData;
    }
  }

  paginate(data, page = 1, pageSize = 10) {
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    
    return {
      data: data.slice(startIndex, endIndex),
      pagination: {
        currentPage: page,
        pageSize: pageSize,
        totalItems: data.length,
        totalPages: Math.ceil(data.length / pageSize),
        hasNextPage: endIndex < data.length,
        hasPrevPage: page > 1
      }
    };
  }

  getFilterOptions(data) {
    const regions = [...new Set(data.map(item => item.customerRegion).filter(Boolean))];
    const genders = [...new Set(data.map(item => item.gender).filter(Boolean))];
    const categories = [...new Set(data.map(item => item.productCategory).filter(Boolean))];
    const allTags = data.flatMap(item => item.tags).filter(Boolean);
    const tags = [...new Set(allTags)];
    const paymentMethods = [...new Set(data.map(item => item.paymentMethod).filter(Boolean))];
    
    const ages = data.map(item => item.age);
    const minAge = ages.length > 0 ? Math.min(...ages) : 0;
    const maxAge = ages.length > 0 ? Math.max(...ages) : 100;

    return {
      customerRegions: regions.sort(),
      genders: genders.sort(),
      productCategories: categories.sort(),
      tags: tags.sort(),
      paymentMethods: paymentMethods.sort(),
      ageRange: { min: minAge, max: maxAge }
    };
  }
}

module.exports = SalesService;
