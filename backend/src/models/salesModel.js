const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');

class SalesModel {
  constructor() {
    this.data = [];
    this.isInitialized = false;
  }

  async initializeData() {
    if (this.isInitialized) return;
    
    const csvPath = path.join(__dirname, '../../data/sales_data.csv');
    
    if (fs.existsSync(csvPath)) {
      await this.loadDataFromCSV(csvPath);
    } else {
      await this.generateSampleData();
    }
    
    this.isInitialized = true;
    console.log(`✅ Loaded ${this.data.length} sales records`);
  }

  loadDataFromCSV(csvPath) {
    return new Promise((resolve, reject) => {
      const results = [];
      
      fs.createReadStream(csvPath)
        .pipe(csv())
        .on('data', (row) => {
          const cleanedRow = this.cleanRow(row);
          results.push(cleanedRow);
        })
        .on('end', () => {
          this.data = results;
          resolve();
        })
        .on('error', reject);
    });
  }

  async generateSampleData() {
    const sampleData = [];
    const regions = ['North', 'South', 'East', 'West', 'Central'];
    const genders = ['Male', 'Female'];
    const categories = ['Electronics', 'Clothing', 'Sports', 'Home', 'Beauty'];
    const paymentMethods = ['Credit Card', 'Debit Card', 'UPI', 'Cash'];
    
    for (let i = 1; i <= 100; i++) {
      const quantity = Math.floor(Math.random() * 5) + 1;
      const price = parseFloat((Math.random() * 200 + 20).toFixed(2));
      const discount = Math.floor(Math.random() * 30);
      const total = quantity * price;
      const final = total * (1 - discount / 100);
      
      sampleData.push(this.cleanRow({
        "Customer ID": `C${i.toString().padStart(3, '0')}`,
        "Customer Name": `Customer ${i}`,
        "Phone Number": `9${Math.floor(100000000 + Math.random() * 900000000)}`,
        "Gender": genders[Math.floor(Math.random() * genders.length)],
        "Age": Math.floor(Math.random() * 40) + 20,
        "Customer Region": regions[Math.floor(Math.random() * regions.length)],
        "Customer Type": Math.random() > 0.5 ? 'Regular' : 'Premium',
        "Product ID": `P${i.toString().padStart(3, '0')}`,
        "Product Name": `Product ${i}`,
        "Brand": `Brand ${Math.floor(Math.random() * 10) + 1}`,
        "Product Category": categories[Math.floor(Math.random() * categories.length)],
        "Tags": ['tag1', 'tag2', 'tag3'].slice(0, Math.floor(Math.random() * 3) + 1).join(','),
        "Quantity": quantity,
        "Price per Unit": price,
        "Discount Percentage": discount,
        "Total Amount": parseFloat(total.toFixed(2)),
        "Final Amount": parseFloat(final.toFixed(2)),
        "Date": `2023-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
        "Payment Method": paymentMethods[Math.floor(Math.random() * paymentMethods.length)],
        "Order Status": Math.random() > 0.5 ? 'Delivered' : 'Pending',
        "Delivery Type": Math.random() > 0.5 ? 'Express' : 'Standard',
        "Store ID": `S${Math.floor(Math.random() * 5) + 1}`,
        "Store Location": `Location ${Math.floor(Math.random() * 5) + 1}`,
        "Salesperson ID": `E${Math.floor(Math.random() * 5) + 1}`,
        "Employee Name": `Employee ${Math.floor(Math.random() * 5) + 1}`
      }));
    }
    
    this.data = sampleData;
  }

  cleanRow(row) {
    return {
      customerId: row['Customer ID'] || '',
      customerName: row['Customer Name'] || '',
      phoneNumber: row['Phone Number'] || '',
      gender: row['Gender'] || '',
      age: parseInt(row['Age']) || 0,
      customerRegion: row['Customer Region'] || '',
      customerType: row['Customer Type'] || '',
      productId: row['Product ID'] || '',
      productName: row['Product Name'] || '',
      brand: row['Brand'] || '',
      productCategory: row['Product Category'] || '',
      tags: row['Tags'] ? row['Tags'].split(',').map(tag => tag.trim()) : [],
      quantity: parseInt(row['Quantity']) || 0,
      pricePerUnit: parseFloat(row['Price per Unit']) || 0,
      discountPercentage: parseFloat(row['Discount Percentage']) || 0,
      totalAmount: parseFloat(row['Total Amount']) || 0,
      finalAmount: parseFloat(row['Final Amount']) || 0,
      date: row['Date'] || '',
      paymentMethod: row['Payment Method'] || '',
      orderStatus: row['Order Status'] || '',
      deliveryType: row['Delivery Type'] || '',
      storeId: row['Store ID'] || '',
      storeLocation: row['Store Location'] || '',
      salespersonId: row['Salesperson ID'] || '',
      employeeName: row['Employee Name'] || ''
    };
  }

  getAllData() {
    return this.data;
  }
}

module.exports = new SalesModel();
