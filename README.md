# CalcHub - Modern Calculator Web Application

A sleek, modern multi-page calculator application built with React, TypeScript, and Tailwind CSS. CalcHub provides four essential calculators with a beautiful dark theme and responsive design.

## Features

### 🏠 **Home Page**
- Beautiful hero section with CalcHub branding
- Quick access cards for all four calculators
- Feature highlights section
- Modern card-based navigation UI

### 📅 **Age Calculator**
- Calculate exact age in years, months, and days
- View total days lived
- Instant calculations

### 💰 **EMI/Loan Calculator**
- Calculate monthly EMI (Equated Monthly Installment)
- Get total interest and total payment breakdown
- Support for any loan amount, interest rate, and tenure

### ❤️ **BMI & Calorie Calculator**
- Calculate Body Mass Index (BMI)
- Get BMI category (Underweight, Normal, Overweight, Obese)
- Estimate daily calorie requirements (TDEE)
- Gender and age-specific calculations

### 🤰 **Pregnancy Due Date Calculator**
- Calculate expected due date from LMP (Last Menstrual Period)
- Track weeks and days of pregnancy
- Calculate days remaining until due date

## Tech Stack

- **Frontend Framework:** React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Routing:** React Router 7
- **Icons:** Lucide React
- **Build Tool:** Vite
- **Package Manager:** npm

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navigation.tsx   # Main navigation bar
│   ├── Card.tsx         # Reusable card container
│   ├── InputField.tsx   # Form input field
│   ├── ResultBox.tsx    # Result display box
│   ├── Button.tsx       # Reusable button
│   └── PageHeader.tsx   # Page header with icon
├── pages/               # Calculator pages
│   ├── Home.tsx         # Home/Landing page
│   ├── AgeCalculator.tsx
│   ├── EMICalculator.tsx
│   ├── BMICalculator.tsx
│   └── PregnancyCalculator.tsx
├── App.tsx              # Main app with routing
├── App.css              # Global styles
└── main.tsx             # Entry point
```

## Installation

1. Clone the repository:
```bash
git clone <repo-url>
cd Calculator
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Available Routes

- `/` - Home page
- `/age` - Age Calculator
- `/emi` - EMI/Loan Calculator
- `/bmi` - BMI & Calorie Calculator
- `/pregnancy` - Pregnancy Due Date Calculator

## Reusable Components

### Navigation
Sticky navigation bar with links to all pages, active route highlighting.

### Card
Container component for calculator content with dark theme styling.

### InputField
Form input with label, validation, and Tailwind styling.

### ResultBox
Display calculated results with color coding and units.

### Button
Reusable button component with variants (primary, secondary, danger).

### PageHeader
Header section with icon, title, and description for each page.

## Design Highlights

- **Dark Theme:** Modern black and gray color scheme
- **Responsive:** Works on mobile, tablet, and desktop
- **Gradient Accents:** Blue accent colors with gradient borders
- **Smooth Transitions:** Hover effects and smooth animations
- **Accessibility:** Focus states and semantic HTML
- **Mobile-First:** Responsive grid layouts

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized React components with proper memoization
- Lazy-loaded routes with React Router
- Minimal bundle size with Vite
- No external API dependencies

## Future Enhancements

- [ ] Add unit conversion options
- [ ] Implement local storage for saved calculations
- [ ] Add calculation history
- [ ] Dark/Light theme toggle
- [ ] Export calculation results to PDF
- [ ] Add more calculator tools

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License - feel free to use this project for personal or commercial purposes.

---

**Built with ❤️ using React & Tailwind CSS**
