# Job & Internship Tracker

A modern, responsive web application for tracking job and internship applications. Built with React, TypeScript, and Tailwind CSS, this tool helps you manage your career search with ease.

## 🚀 Features

### Core Functionality
- **Application Management**: Add, edit, and delete job/internship applications
- **Status Tracking**: Monitor application progress from "Applied" to "Offer Received"
- **Advanced Filtering**: Filter by type (Job/Internship), status, platform, and location
- **Search**: Quickly find applications by job title, company, or location
- **Responsive Design**: Optimized for desktop and mobile devices

### Data Management
- **Local Storage**: Automatic data persistence in your browser
- **Import/Export**: Import from Excel files and export to Excel or PDF
- **Bulk Operations**: Select and delete multiple applications at once

### Analytics Dashboard
- **Statistics Overview**: View total applications, pending, viewed, in-progress, offers, and expired
- **Visual Indicators**: Color-coded status badges and progress tracking
- **Real-time Updates**: Statistics update automatically as you manage applications

### User Experience
- **Dual View Modes**: Switch between table view (desktop) and card view (mobile)
- **Pagination**: Navigate through large lists efficiently
- **Toast Notifications**: Get feedback on all actions
- **Dark/Light Theme**: Automatic theme detection (built-in support)

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with shadcn/ui components
- **State Management**: React hooks with local storage
- **Routing**: React Router DOM
- **Data Fetching**: TanStack Query (React Query)
- **Form Handling**: React Hook Form with Zod validation
- **Icons**: Lucide React
- **Charts**: Recharts (available for future enhancements)
- **Export Libraries**: XLSX for Excel, jsPDF for PDF
- **Date Handling**: date-fns

## 📋 Prerequisites

- Node.js (version 18 or higher)
- npm or yarn package manager

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd internship-navigator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

## 📖 Usage

### Getting Started
1. The app loads with sample internship applications
2. Click "Add Application" to create new entries
3. Use filters and search to find specific applications
4. Export your data or import from Excel files

### Managing Applications
- **Add**: Click the "Add Application" button and fill in the details
- **Edit**: Click the edit icon on any application row/card
- **Delete**: Click the delete icon, or select multiple for bulk deletion
- **View**: Applications are displayed in a responsive table (desktop) or cards (mobile)

### Filtering and Search
- Use the filter bar to narrow down applications by type, status, platform, or location
- Type in the search box to find applications by job title, company, or location
- Clear filters with the "Clear Filters" button

### Import/Export
- **Import**: Click "Import" and select an Excel file with your application data
- **Export**: Choose "Export" and select Excel or PDF format
- Supported Excel columns: Type, Job Title, Company, Location, Allowance, Platform, Application Date, Deadline, Status, Notes

## 📱 Responsive Design

The application automatically adapts to different screen sizes:
- **Desktop**: Full table view with all columns visible
- **Tablet**: Condensed table with essential columns
- **Mobile**: Card-based layout for easy touch interaction

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── ApplicationCard.tsx
│   ├── ApplicationTable.tsx
│   ├── FilterBar.tsx
│   └── ...
├── data/
│   └── applications.ts # Data types and sample data
├── hooks/
│   └── useApplications.ts # Custom hook for data management
├── lib/
│   ├── exportUtils.ts  # Import/export functionality
│   └── utils.ts        # Utility functions
├── pages/
│   ├── Index.tsx       # Main application page
│   └── NotFound.tsx    # 404 page
└── App.tsx             # Main app component
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build for development
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
