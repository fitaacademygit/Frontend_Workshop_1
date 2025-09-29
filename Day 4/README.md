# React Form with Hook Form and Yup Validation - Day 4

This project demonstrates a React form using React Hook Form for form management and Yup for schema-based validation.

## Features

- **React Hook Form**: Efficient form management with minimal re-renders
- **Yup Validation**: Schema-based validation with clear error messages
- **Beginner-friendly**: Simple validation rules and clear error handling
- **Same Input Fields**: Uses the same input fields from Day 2
- **Real-time Validation**: Form validates on submit and shows errors

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Navigate to the Day 4 directory:

   ```bash
   cd "Day 4"
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Form Fields

The form includes the following input fields with validation:

1. **Full Name** - Required, minimum 2 characters
2. **Email** - Required, valid email format
3. **Password** - Required, minimum 6 characters
4. **Age** - Required, number between 1-120
5. **Date of Birth** - Required, must be in the past
6. **Phone** - Required, valid phone number format
7. **Website** - Optional, but must be valid URL if provided
8. **Country** - Required selection
9. **Gender** - Required radio button selection
10. **Hobbies** - At least one checkbox must be selected
11. **Experience** - Range slider (0-20 years)
12. **Favorite Color** - Color picker
13. **Profile Picture** - File upload (optional)
14. **Bio** - Required, 10-500 characters

## Validation Rules

- **Required Fields**: Marked with red asterisk (\*)
- **Email**: Must be valid email format
- **Password**: Minimum 6 characters
- **Age**: Number between 1-120
- **Phone**: Basic phone number pattern
- **Website**: Must be valid URL if provided
- **Bio**: 10-500 characters
- **Hobbies**: At least one must be selected

## Technologies Used

- React 18
- React Hook Form 7.47.0
- Yup 1.3.3
- @hookform/resolvers

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
Day 4/
├── public/
│   └── index.html
├── src/
│   ├── App.js
│   ├── RegistrationForm.js
│   ├── validationSchema.js
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```
