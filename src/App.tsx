import React, { useState, useEffect } from 'react';
import { Download } from 'lucide-react';

const App = () => {
  const [formData, setFormData] = useState({
    companyName: 'Risposta IT Solutions',
    companyAddress: '38/285 1st Floor Ashirvad Karshaka Road,',
    companyAddress2: 'MG Road P.O, Kerala 682016',
    companyLogo: '',
    employeeName: 'John Doe',
    employeeId: 'EMP001',
    designation: 'Senior Developer',
    department: 'IT Department',
    dateOfJoining: '01-Jan-2020',
    bankAccount: 'XXXX-XXXX-1234',
    panNumber: 'ABCDE1234F',
    basicSalary: '45000',
    hra: '18000',
    dearnessAllowance: '5000',
    performanceAllowance: '3000',
    conveyance: '2000',
    medicalAllowance: '1500',
    specialAllowance: '8500',
    pf: '0',
    professionalTax: '0',
    incomeTax: '0',
    selectedMonth: 'January',
    selectedYear: '2026'
  });

  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: 'John Doe',
      employeeId: 'EMP001',
      designation: 'Senior Developer',
      department: 'IT Department',
      dateOfJoining: '01-Jan-2020',
      bankAccount: 'XXXX-XXXX-1234',
      panNumber: 'ABCDE1234F',
      basicSalary: '45000',
      hra: '18000',
      dearnessAllowance: '5000',
      performanceAllowance: '3000',
      conveyance: '2000',
      medicalAllowance: '1500',
      specialAllowance: '8500',
      pf: '0',
      professionalTax: '0',
      incomeTax: '0'
    }
  ]);

  const [showMultiple, setShowMultiple] = useState(false);

  // Prevent backspace from navigating back
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Backspace') {
        const target = e.target;
        const isInput = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable;
        if (!isInput) {
          e.preventDefault();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({
          ...formData,
          companyLogo: reader.result
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const addEmployee = () => {
    const newEmployee = {
      id: employees.length + 1,
      name: `Employee ${employees.length + 1}`,
      employeeId: `EMP00${employees.length + 1}`,
      designation: 'Developer',
      department: 'IT Department',
      dateOfJoining: '01-Jan-2026',
      bankAccount: 'XXXX-XXXX-XXXX',
      panNumber: 'ABCDE1234F',
      basicSalary: '45000',
      hra: '18000',
      dearnessAllowance: '5000',
      performanceAllowance: '3000',
      conveyance: '2000',
      medicalAllowance: '1500',
      specialAllowance: '8500',
      pf: '0',
      professionalTax: '0',
      incomeTax: '0'
    };
    setEmployees([...employees, newEmployee]);
  };

  const removeEmployee = (id) => {
    setEmployees(employees.filter(emp => emp.id !== id));
  };

  const updateEmployee = (id, field, value) => {
    setEmployees(employees.map(emp => 
      emp.id === id ? { ...emp, [field]: value } : emp
    ));
  };

  const calculateTotals = (empData = null) => {
    const data = empData || formData;
    const earnings = 
      parseFloat(data.basicSalary) + 
      parseFloat(data.hra) + 
      parseFloat(data.dearnessAllowance) + 
      parseFloat(data.performanceAllowance) + 
      parseFloat(data.conveyance) + 
      parseFloat(data.medicalAllowance) + 
      parseFloat(data.specialAllowance);
    
    const deductions = 
      parseFloat(data.pf) + 
      parseFloat(data.professionalTax) + 
      parseFloat(data.incomeTax);
    
    return {
      totalEarnings: earnings,
      totalDeductions: deductions,
      netSalary: earnings - deductions
    };
  };

  const totals = calculateTotals();

  const getDaysInMonth = (month, year) => {
    const monthIndex = months.indexOf(month);
    return new Date(parseInt(year), monthIndex + 1, 0).getDate();
  };

  const SalarySlip = ({ month, year, employeeData = null }) => {
    const daysInMonth = getDaysInMonth(month, year);
    const empData = employeeData || formData;
    const totals = calculateTotals(empData);
    
    return (
      <div className="bg-white p-6 mb-8 border-2 border-gray-800 page-break" style={{ width: '210mm', minHeight: '297mm', margin: '0 auto', boxSizing: 'border-box' }}>
        {/* Header */}
        <div className="border-b-2 border-gray-800 pb-1 mb-2">
          <div className="flex items-center justify-between gap-4">
            <div className="flex-shrink-0">
              {formData.companyLogo ? (
                <img src={formData.companyLogo} alt="Company Logo" className="h-16 w-auto max-w-[120px] object-contain" />
              ) : (
                <div className="h-16 w-16 bg-gray-100 flex items-center justify-center text-xs text-gray-400">Logo</div>
              )}
            </div>
            <div className="flex-1 text-center">
              <h2 className="text-base font-semibold leading-tight">SALARY SLIP</h2>
              <p className="text-xs mt-0.5">For the month of {month} {year}</p>
            </div>
            <div className="flex-shrink-0 text-right">
              <h1 className="text-xs font-bold leading-tight">{formData.companyName}</h1>
              <p className="text-xs leading-tight">{formData.companyAddress}</p>
              {formData.companyAddress2 && <p className="text-xs leading-tight">{formData.companyAddress2}</p>}
            </div>
          </div>
        </div>

        {/* Employee Details */}
        <div className="grid grid-cols-2 gap-8 mb-3 text-xs">
          <div className="space-y-1">
            <div className="flex">
              <span className="font-semibold w-36">Employee Name:</span>
              <span className="flex-1">{empData.name || empData.employeeName}</span>
            </div>
            <div className="flex">
              <span className="font-semibold w-36">Employee ID:</span>
              <span className="flex-1">{empData.employeeId}</span>
            </div>
            <div className="flex">
              <span className="font-semibold w-36">Designation:</span>
              <span className="flex-1">{empData.designation}</span>
            </div>
          </div>
          <div className="space-y-1 text-right">
            <div className="flex justify-end">
              <span className="font-semibold w-36 text-left">Department:</span>
              <span className="flex-1 text-right">{empData.department}</span>
            </div>
            <div className="flex justify-end">
              <span className="font-semibold w-36 text-left">Date of Joining:</span>
              <span className="flex-1 text-right">{empData.dateOfJoining}</span>
            </div>
            <div className="flex justify-end">
              <span className="font-semibold w-36 text-left">PAN Number:</span>
              <span className="flex-1 text-right">{empData.panNumber}</span>
            </div>
          </div>
        </div>

        <div className="mb-4 text-xs">
          <p><span className="font-semibold">Pay Period:</span> 01-{month.substring(0,3)}-{year} to {daysInMonth}-{month.substring(0,3)}-{year}</p>
          <p><span className="font-semibold">Working Days:</span> {daysInMonth} | <span className="font-semibold">Paid Days:</span> {daysInMonth}</p>
        </div>

        {/* Salary Details Table */}
        <table className="w-full border-2 border-gray-800 text-xs mb-4">
          <thead>
            <tr className="bg-gray-200">
              <th className="border border-gray-800 p-1.5 text-left">EARNINGS</th>
              <th className="border border-gray-800 p-1.5 text-right">AMOUNT (₹)</th>
              <th className="border border-gray-800 p-1.5 text-left">DEDUCTIONS</th>
              <th className="border border-gray-800 p-1.5 text-right">AMOUNT (₹)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-800 p-1.5">Basic Salary</td>
              <td className="border border-gray-800 p-1.5 text-right">{parseFloat(empData.basicSalary).toFixed(2)}</td>
              <td className="border border-gray-800 p-1.5">Provident Fund</td>
              <td className="border border-gray-800 p-1.5 text-right">{parseFloat(empData.pf).toFixed(2)}</td>
            </tr>
            <tr>
              <td className="border border-gray-800 p-1.5">House Rent Allowance</td>
              <td className="border border-gray-800 p-1.5 text-right">{parseFloat(empData.hra).toFixed(2)}</td>
              <td className="border border-gray-800 p-1.5">Professional Tax</td>
              <td className="border border-gray-800 p-1.5 text-right">{parseFloat(empData.professionalTax).toFixed(2)}</td>
            </tr>
            <tr>
              <td className="border border-gray-800 p-1.5">Dearness Allowance</td>
              <td className="border border-gray-800 p-1.5 text-right">{parseFloat(empData.dearnessAllowance).toFixed(2)}</td>
              <td className="border border-gray-800 p-1.5">Income Tax (TDS)</td>
              <td className="border border-gray-800 p-1.5 text-right">{parseFloat(empData.incomeTax).toFixed(2)}</td>
            </tr>
            <tr>
              <td className="border border-gray-800 p-1.5">Performance Allowance</td>
              <td className="border border-gray-800 p-1.5 text-right">{parseFloat(empData.performanceAllowance).toFixed(2)}</td>
              <td className="border border-gray-800 p-1.5"></td>
              <td className="border border-gray-800 p-1.5 text-right"></td>
            </tr>
            <tr>
              <td className="border border-gray-800 p-1.5">Conveyance Allowance</td>
              <td className="border border-gray-800 p-1.5 text-right">{parseFloat(empData.conveyance).toFixed(2)}</td>
              <td className="border border-gray-800 p-1.5"></td>
              <td className="border border-gray-800 p-1.5 text-right"></td>
            </tr>
            <tr>
              <td className="border border-gray-800 p-1.5">Medical Allowance</td>
              <td className="border border-gray-800 p-1.5 text-right">{parseFloat(empData.medicalAllowance).toFixed(2)}</td>
              <td className="border border-gray-800 p-1.5"></td>
              <td className="border border-gray-800 p-1.5 text-right"></td>
            </tr>
            <tr>
              <td className="border border-gray-800 p-1.5">Special Allowance</td>
              <td className="border border-gray-800 p-1.5 text-right">{parseFloat(empData.specialAllowance).toFixed(2)}</td>
              <td className="border border-gray-800 p-1.5"></td>
              <td className="border border-gray-800 p-1.5 text-right"></td>
            </tr>
            <tr className="font-semibold bg-gray-100">
              <td className="border border-gray-800 p-1.5">TOTAL EARNINGS</td>
              <td className="border border-gray-800 p-1.5 text-right">{totals.totalEarnings.toFixed(2)}</td>
              <td className="border border-gray-800 p-1.5">TOTAL DEDUCTIONS</td>
              <td className="border border-gray-800 p-1.5 text-right">{totals.totalDeductions.toFixed(2)}</td>
            </tr>
          </tbody>
        </table>

        {/* Net Salary */}
        <div className="bg-gray-200 border-2 border-gray-800 p-3 mb-4">
          <div className="flex justify-between text-base font-bold">
            <span>NET SALARY</span>
            <span>₹ {totals.netSalary.toFixed(2)}</span>
          </div>
          <p className="text-xs mt-1 italic">Amount in Words: {numberToWords(totals.netSalary)} Rupees Only</p>
        </div>

        {/* Bank Details */}
        <div className="mb-4 text-xs">
          <p><span className="font-semibold">Payment Mode:</span> Bank Transfer</p>
          <p><span className="font-semibold">Bank Account Number:</span> {empData.bankAccount}</p>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-4 border-t border-gray-400">
          <div className="flex justify-between items-end">
            <div>
              <p className="text-xs text-gray-600">This is a system generated salary slip</p>
            </div>
            <div className="text-center">
              <p className="font-semibold mb-6 text-xs">Authorized Signatory</p>
              <p className="text-xs">{formData.companyName}</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const numberToWords = (num) => {
    const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
    const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
    const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
    
    const convert = (n) => {
      if (n < 10) return ones[n];
      if (n < 20) return teens[n - 10];
      if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 ? ' ' + ones[n % 10] : '');
      if (n < 1000) return ones[Math.floor(n / 100)] + ' Hundred' + (n % 100 ? ' ' + convert(n % 100) : '');
      if (n < 100000) return convert(Math.floor(n / 1000)) + ' Thousand' + (n % 1000 ? ' ' + convert(n % 1000) : '');
      return convert(Math.floor(n / 100000)) + ' Lakh' + (n % 100000 ? ' ' + convert(n % 100000) : '');
    };
    
    return convert(Math.floor(num));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6 print:hidden">
          <h2 className="text-2xl font-bold mb-4">Salary Slip Generator</h2>
          <p className="text-gray-600 mb-4">Customize your salary slip details below</p>
          
          {/* Toggle for single/multiple employees */}
          <div className="mb-4 flex gap-4">
            <button
              onClick={() => setShowMultiple(false)}
              className={`px-4 py-2 rounded ${!showMultiple ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
            >
              Single Employee
            </button>
            <button
              onClick={() => setShowMultiple(true)}
              className={`px-4 py-2 rounded ${showMultiple ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
            >
              Multiple Employees
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {/* Company Details */}
            <div>
              <label className="block text-sm font-medium mb-1">Company Name</label>
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Company Address</label>
              <input
                type="text"
                name="companyAddress"
                value={formData.companyAddress}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Company Address Line 2</label>
              <input
                type="text"
                name="companyAddress2"
                value={formData.companyAddress2}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-3 py-2"
              />
            </div>
            
            {/* Company Logo */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">Company Logo</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                className="w-full border border-gray-300 rounded px-3 py-2"
              />
              {formData.companyLogo && (
                <div className="mt-2">
                  <img src={formData.companyLogo} alt="Company Logo" className="h-20" />
                </div>
              )}
            </div>

            {/* Month and Year Selection */}
            <div>
              <label className="block text-sm font-medium mb-1">Month</label>
              <select
                name="selectedMonth"
                value={formData.selectedMonth}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-3 py-2"
              >
                {months.map(month => (
                  <option key={month} value={month}>{month}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Year</label>
              <input
                type="text"
                name="selectedYear"
                value={formData.selectedYear}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-3 py-2"
              />
            </div>
          </div>

          {!showMultiple ? (
            // Single Employee Form
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {/* Employee Details */}
                <div>
                  <label className="block text-sm font-medium mb-1">Employee Name</label>
                  <input
                    type="text"
                    name="employeeName"
                    value={formData.employeeName}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Employee ID</label>
                  <input
                    type="text"
                    name="employeeId"
                    value={formData.employeeId}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Designation</label>
                  <input
                    type="text"
                    name="designation"
                    value={formData.designation}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Department</label>
                  <input
                    type="text"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Date of Joining</label>
                  <input
                    type="text"
                    name="dateOfJoining"
                    value={formData.dateOfJoining}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">PAN Number</label>
                  <input
                    type="text"
                    name="panNumber"
                    value={formData.panNumber}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Bank Account Number</label>
                  <input
                    type="text"
                    name="bankAccount"
                    value={formData.bankAccount}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>

                {/* Earnings */}
                <div className="md:col-span-2">
                  <h3 className="text-lg font-semibold mb-3 mt-4">Earnings</h3>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Basic Salary (₹)</label>
                  <input
                    type="number"
                    name="basicSalary"
                    value={formData.basicSalary}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">HRA (₹)</label>
                  <input
                    type="number"
                    name="hra"
                    value={formData.hra}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Dearness Allowance (₹)</label>
                  <input
                    type="number"
                    name="dearnessAllowance"
                    value={formData.dearnessAllowance}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Performance Allowance (₹)</label>
                  <input
                    type="number"
                    name="performanceAllowance"
                    value={formData.performanceAllowance}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Conveyance Allowance (₹)</label>
                  <input
                    type="number"
                    name="conveyance"
                    value={formData.conveyance}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Medical Allowance (₹)</label>
                  <input
                    type="number"
                    name="medicalAllowance"
                    value={formData.medicalAllowance}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Special Allowance (₹)</label>
                  <input
                    type="number"
                    name="specialAllowance"
                    value={formData.specialAllowance}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>

                {/* Deductions */}
                <div className="md:col-span-2">
                  <h3 className="text-lg font-semibold mb-3 mt-4">Deductions</h3>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Provident Fund (₹)</label>
                  <input
                    type="number"
                    name="pf"
                    value={formData.pf}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Professional Tax (₹)</label>
                  <input
                    type="number"
                    name="professionalTax"
                    value={formData.professionalTax}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Income Tax (₹)</label>
                  <input
                    type="number"
                    name="incomeTax"
                    value={formData.incomeTax}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
              </div>

              {/* Summary */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-sm text-gray-600">Total Earnings</p>
                    <p className="text-xl font-bold text-green-600">₹ {totals.totalEarnings.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Deductions</p>
                    <p className="text-xl font-bold text-red-600">₹ {totals.totalDeductions.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Net Salary</p>
                    <p className="text-xl font-bold text-blue-600">₹ {totals.netSalary.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            </>
          ) : (
            // Multiple Employees Section
            <div className="mb-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Employees ({employees.length})</h3>
                <button
                  onClick={addEmployee}
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                  + Add Employee
                </button>
              </div>

              <div className="space-y-4 max-h-96 overflow-y-auto">
                {employees.map((emp, index) => (
                  <div key={emp.id} className="border border-gray-300 rounded p-4 bg-gray-50">
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="font-semibold">Employee {index + 1}</h4>
                      <button
                        onClick={() => removeEmployee(emp.id)}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        Remove
                      </button>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                      <input
                        type="text"
                        value={emp.name}
                        onChange={(e) => updateEmployee(emp.id, 'name', e.target.value)}
                        placeholder="Name"
                        className="border border-gray-300 rounded px-2 py-1"
                      />
                      <input
                        type="text"
                        value={emp.employeeId}
                        onChange={(e) => updateEmployee(emp.id, 'employeeId', e.target.value)}
                        placeholder="Employee ID"
                        className="border border-gray-300 rounded px-2 py-1"
                      />
                      <input
                        type="text"
                        value={emp.designation}
                        onChange={(e) => updateEmployee(emp.id, 'designation', e.target.value)}
                        placeholder="Designation"
                        className="border border-gray-300 rounded px-2 py-1"
                      />
                      <input
                        type="text"
                        value={emp.department}
                        onChange={(e) => updateEmployee(emp.id, 'department', e.target.value)}
                        placeholder="Department"
                        className="border border-gray-300 rounded px-2 py-1"
                      />
                      <input
                        type="number"
                        value={emp.basicSalary}
                        onChange={(e) => updateEmployee(emp.id, 'basicSalary', e.target.value)}
                        placeholder="Basic Salary"
                        className="border border-gray-300 rounded px-2 py-1"
                      />
                      <input
                        type="number"
                        value={emp.hra}
                        onChange={(e) => updateEmployee(emp.id, 'hra', e.target.value)}
                        placeholder="HRA"
                        className="border border-gray-300 rounded px-2 py-1"
                      />
                      <input
                        type="number"
                        value={emp.pf}
                        onChange={(e) => updateEmployee(emp.id, 'pf', e.target.value)}
                        placeholder="PF"
                        className="border border-gray-300 rounded px-2 py-1"
                      />
                      <input
                        type="number"
                        value={emp.incomeTax}
                        onChange={(e) => updateEmployee(emp.id, 'incomeTax', e.target.value)}
                        placeholder="Income Tax"
                        className="border border-gray-300 rounded px-2 py-1"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={handlePrint}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors"
          >
            <Download size={20} />
            Print / Save as PDF
          </button>
        </div>

        <div className="space-y-0">
          {showMultiple ? (
            employees.map((emp) => (
              <SalarySlip 
                key={emp.id}
                month={formData.selectedMonth} 
                year={formData.selectedYear}
                employeeData={emp}
              />
            ))
          ) : (
            <SalarySlip month={formData.selectedMonth} year={formData.selectedYear} />
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
