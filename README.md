# Salary Slip Generator

A professional React-based salary slip generator application that allows you to create and print customizable salary slips for any month.

## Features

- 📝 **Customizable Fields**: Edit company details, employee information, earnings, and deductions
- 📅 **Monthly Selection**: Choose any month and year for generating salary slips
- 💰 **Automatic Calculations**: Automatically calculates total earnings, deductions, and net salary
- 🔢 **Number to Words**: Converts net salary to words (Indian format)
- 🖨️ **Print/PDF Support**: Print directly or save as PDF using browser's print function
- 📱 **Responsive Design**: Works on desktop and mobile devices
- 🎨 **Professional Layout**: Clean, professional A4-sized salary slip format

## Installation

1. Install dependencies:
```bash
npm install
```

## Usage

1. Start the development server:
```bash
npm run dev
```

2. Open your browser and navigate to `http://localhost:5173`

3. Customize the salary slip:
   - Edit company information (name, address)
   - Enter employee details (name, ID, designation, department, etc.)
   - Select the month and year
   - Input earnings (basic salary, HRA, allowances, etc.)
   - Input deductions (PF, professional tax, income tax)
   - View real-time calculations

4. Generate PDF:
   - Click the "Print / Save as PDF" button
   - Use your browser's print dialog to save as PDF or print directly

## Project Structure

```
salary_slip/
├── src/
│   ├── App.tsx          # Main application component
│   ├── main.tsx         # Application entry point
│   └── index.css        # Global styles with Tailwind
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── tailwind.config.js   # Tailwind CSS configuration
├── postcss.config.js    # PostCSS configuration
├── tsconfig.json        # TypeScript configuration
└── vite.config.ts       # Vite configuration
```

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library

## Customization

### Adding More Fields

Edit `src/App.tsx` and add new fields to the `formData` state:

```typescript
const [formData, setFormData] = useState({
  // ... existing fields
  newField: 'default value'
});
```

Then add the input field in the form and display it in the salary slip template.

### Modifying Salary Slip Layout

Edit the `SalarySlip` component in `src/App.tsx` to customize the layout, styling, and content of the salary slip.

## Building for Production

Build the application for production:

```bash
npm run build
```

The built files will be in the `dist/` directory, ready to be deployed to any static hosting service.

## Preview Production Build

```bash
npm run preview
```

## License

MIT

## Support

For issues or questions, please create an issue in the project repository.
