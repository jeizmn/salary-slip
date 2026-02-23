import React, { useState } from 'react';
import { Download } from 'lucide-react';

const SalarySlipGenerator = () => {
  const [formData, setFormData] = useState({
    companyName: 'ABC Corporation Ltd.',
    companyAddress: '123 Business Park, City - 400001',
    employeeName: 'John Doe',
    employeeId: 'EMP001',
    designation: 'Senior Developer',
    department: 'IT Department',
    dateOfJoining: '01-Jan-2020',
    bankAccount: 'XXXX-XXXX-1234',
    panNumber: 'ABCDE1234F',
    basicSalary: '45000',
    hra: '18000',
    conveyance: '2000',
    medicalAllowance: '1500',
    specialAllowance: '8500',
    pf: '5400',
    professionalTax: '200',
    incomeTax: '5000'
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const calculateTotals = () => {
    const earnings = 
      parseFloat(formData.basicSalary) + 
      parseFloat(formData.hra) + 
      parseFloat(formData.conveyance) + 
      parseFloat(formData.medicalAllowance) + 
      parseFloat(formData.specialAllowance);
    
    const deductions = 
      parseFloat(formData.pf) + 
      parseFloat(formData.professionalTax) + 
      parseFloat(formData.incomeTax);
    
    return {
      totalEarnings: earnings,
      totalDeductions: deductions,
      netSalary: earnings - deductions
    };
  };

  const totals = calculateTotals();

  const SalarySlip = ({ month, year }) => {
    const daysInMonth = month === 'November' ? 30 : 31;
    
    return (
      <div className="bg-white p-8 mb-8 border-2 border-gray-800" style={{ width: '210mm', minHeight: '297mm', margin: '0 auto' }}>
        {/* Header */}
        <div className="text-center border-b-2 border-gray-800 pb-4 mb-6">
          <h1 className="text-2xl font-bold mb-2">{formData.companyName}</h1>
          <p className="text-sm">{formData.companyAddress}</p>
          <h2 className="text-xl font-semibold mt-4">SALARY SLIP</h2>
          <p className="text-sm mt-2">For the month of {month} {year}</p>
        </div>

        {/* Employee Details */}
        <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
          <div>
            <p><span className="font-semibold">Employee Name:</span> {formData.employeeName}</p>
            <p><span className="font-semibold">Employee ID:</span> {formData.employeeId}</p>
            <p><span className="font-semibold">Designation:</span> {formData.designation}</p>
          </div>
          <div>
            <p><span className="font-semibold">Department:</span> {formData.department}</p>
            <p><span className="font-semibold">Date of Joining:</span> {formData.dateOfJoining}</p>
            <p><span className="font-semibold">PAN Number:</span> {formData.panNumber}</p>
          </div>
        </div>

        <div className="mb-6 text-sm">
          <p><span className="font-semibold">Pay Period:</span> 01-{month.substring(0,3)}-{year} to {daysInMonth}-{month.substring(0,3)}-{year}</p>
          <p><span className="font-semibold">Working Days:</span> {daysInMonth} | <span className="font-semibold">Paid Days:</span> {daysInMonth}</p>
        </div>

        {/* Salary Details Table */}
        <table className="w-full border-2 border-gray-800 text-sm mb-6">
          <thead>
            <tr className="bg-gray-200">
              <th className="border border-gray-800 p-2 text-left">EARNINGS</th>
              <th className="border border-gray-800 p-2 text-right">AMOUNT (₹)</th>
              <th className="border border-gray-800 p-2 text-left">DEDUCTIONS</th>
              <th className="border border-gray-800 p-2 text-right">AMOUNT (₹)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-800 p-2">Basic Salary</td>
              <td className="border border-gray-800 p-2 text-right">{parseFloat(formData.basicSalary).toFixed(2)}</td>
              <td className="border border-gray-800 p-2">Provident Fund</td>
              <td className="border border-gray-800 p-2 text-right">{parseFloat(formData.pf).toFixed(2)}</td>
            </tr>
            <tr>
              <td className="border border-gray-800 p-2">House Rent Allowance</td>
              <td className="border border-gray-800 p-2 text-right">{parseFloat(formData.hra).toFixed(2)}</td>
              <td className="border border-gray-800 p-2">Professional Tax</td>
              <td className="border border-gray-800 p-2 text-right">{parseFloat(formData.professionalTax).toFixed(2)}</td>
            </tr>
            <tr>
              <td className="border border-gray-800 p-2">Conveyance Allowance</td>
              <td className="border border-gray-800 p-2 text-right">{parseFloat(formData.conveyance).toFixed(2)}</td>
              <td className="border border-gray-800 p-2">Income Tax (TDS)</td>
              <td className="border border-gray-800 p-2 text-right">{parseFloat(formData.incomeTax).toFixed(2)}</td>
            </tr>
            <tr>
              <td className="border border-gray-800 p-2">Medical Allowance</td>
              <td className="border border-gray-800 p-2 text-right">{parseFloat(formData.medicalAllowance).toFixed(2)}</td>
              <td className="border border-gray-800 p-2"></td>
              <td className="border border-gray-800 p-2 text-right"></td>
            </tr>
            <tr>
              <td className="border border-gray-800 p-2">Special Allowance</td>
              <td className="border border-gray-800 p-2 text-right">{parseFloat(formData.specialAllowance).toFixed(2)}</td>
              <td className="border border-gray-800 p-2"></td>
              <td className="border border-gray-800 p-2 text-right"></td>
            </tr>
            <tr className="font-semibold bg-gray-100">
              <td className="border border-gray-800 p-2">TOTAL EARNINGS</td>
              <td className="border border-gray-800 p-2 text-right">{totals.totalEarnings.toFixed(2)}</td>
              <td className="border border-gray-800 p-2">TOTAL DEDUCTIONS</td>
              <td className="border border-gray-800 p-2 text-right">{totals.totalDeductions.toFixed(2)}</td>
            </tr>
          </tbody>
        </table>

        {/* Net Salary */}
        <div className="bg-gray-200 border-2 border-gray-800 p-4 mb-6">
          <div className="flex justify-between text-lg font-bold">
            <span>NET SALARY</span>
            <span>₹ {totals.netSalary.toFixed(2)}</span>
          </div>
          <p className="text-sm mt-2 italic">Amount in Words: {numberToWords(totals.netSalary)} Rupees Only</p>
        </div>

        {/* Bank Details */}
        <div className="mb-6 text-sm">
          <p><span className="font-semibold">Payment Mode:</span> Bank Transfer</p>
          <p><span className="font-semibold">Bank Account Number:</span> {formData.bankAccount}</p>
        </div>

        {/* Footer */}
        <div className="mt-12 pt-6 border-t border-gray-400">
          <div className="flex justify-between">
            <div>
              <p className="text-xs text-gray-600">This is a system generated salary slip</p>
            </div>
            <div className="text-center">
              <p className="font-semibold mb-8">Authorized Signatory</p>
              <p className="text-sm">{formData.companyName}</p>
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
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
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

          <button
            onClick={handlePrint}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-blue-700"
          >
            <Download size={20} />
            Print / Save as PDF
          </button>
        </div>

        <div className="space-y-8">
          <SalarySlip month="November" year="2025" />
          <SalarySlip month="December" year="2025" />
        </div>
      </div>
    </div>
  );
};

export default SalarySlipGenerator;