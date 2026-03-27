# Ayush EduVibe - Form Submission System

## Overview
This is an eligibility form for free IELTS/TOEFL/PTE exam fee sponsorship with an integrated data collection system.

## Files

### 1. **index.html** - Main Registration Form
- User-friendly eligibility form
- Form validation
- Beautiful UI with animations
- Submits data to server for storage

### 2. **save_submission.php** - Backend Handler
- Receives form submissions via AJAX
- Saves data to JSON files
- Creates two types of files:
  - **submissions/submissions.json** - All submissions in one file
  - **submissions/YYYY-MM-DD_HH-MM-SS_UserName.json** - Individual submission files

### 3. **admin.html** - Admin Dashboard
- View all form submissions
- Search and filter data
- Export data as JSON or CSV
- View detailed information for each submission

## How to Use

### For Users (Form Submission):
1. Open `index.html` in a web browser
2. Fill out the eligibility form
3. Click "Submit" button
4. Success message will display with your submitted details
5. Data is automatically saved to the server

### For Admin (Viewing Submissions):
1. Open `admin.html` in a web browser
2. View all submissions in the dashboard
3. Click "View Details" to see full information for any submission
4. Export data using "Download as JSON" or "Download as CSV" buttons
5. Statistics dashboard shows total and today's submissions

## Data Storage

All submissions are saved in the `submissions` folder:
- **submissions.json** - Master file with all submissions
- Individual JSON files for each submission with timestamp

## Requirements
- PHP 5.6+ (for server-side file saving)
- Modern web browser
- Web server (Apache, Nginx, etc.)

## Features
✅ Form validation (real-time and on submit)
✅ Automatic data storage
✅ Admin dashboard with analytics
✅ Export to JSON/CSV
✅ Individual submission files for backup
✅ Responsive design
✅ Success notification with submitted details
✅ LocalStorage fallback if PHP is unavailable

## Note
If PHP is not available, the form will still work and data will be stored in browser's localStorage.
