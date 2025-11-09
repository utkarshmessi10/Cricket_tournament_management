# 🚀 How to Run the Cricket Tournament Management System

## Prerequisites Installation

### 1. Install Node.js (Required)
1. Go to https://nodejs.org/
2. Download the LTS version (recommended)
3. Run the installer and follow the setup wizard
4. **Important**: Make sure to check "Add to PATH" during installation
5. Restart your computer after installation

### 2. Install MySQL (Required)
1. Go to https://dev.mysql.com/downloads/mysql/
2. Download MySQL Community Server
3. Install and remember your root password
4. Start MySQL service

## Database Setup

### Step 1: Create Database
1. Open MySQL Command Line Client or MySQL Workbench
2. Run the SQL script from your existing file:
   ```
   Location: C:\Users\utkarsh\Desktop\cricket tournmanet\dbcricket.sql
   ```
3. This will create the 'cricket' database with all tables and sample data

### Step 2: Configure Database Connection
1. Navigate to: `cricket-app\backend\`
2. Open the `.env` file
3. Update with your MySQL credentials:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password_here
   DB_NAME=cricket
   PORT=5000
   ```

## Running the Application

### Method 1: Automatic Installation and Start
1. Open File Explorer
2. Navigate to: `C:\Users\utkarsh\Desktop\cricket tournmanet\cricket-app\`
3. Double-click `install.bat` to install dependencies
4. After installation completes, double-click `start.bat` to run the app

### Method 2: Manual Installation
Open Command Prompt or PowerShell as Administrator:

```cmd
# Navigate to project folder
cd "C:\Users\utkarsh\Desktop\cricket tournmanet\cricket-app"

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ..\frontend
npm install
```

### Method 3: Manual Start (After Installation)

**Terminal 1 (Backend):**
```cmd
cd "C:\Users\utkarsh\Desktop\cricket tournmanet\cricket-app\backend"
npm start
```

**Terminal 2 (Frontend):**
```cmd
cd "C:\Users\utkarsh\Desktop\cricket tournmanet\cricket-app\frontend"
npm start
```

## Accessing the Application

Once both servers are running:
- **Frontend (Main App)**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/api/health

## Troubleshooting

### Node.js Not Found
- Restart your computer after installing Node.js
- Try opening Command Prompt as Administrator
- Verify installation: `node --version` and `npm --version`

### MySQL Connection Issues
- Ensure MySQL service is running
- Check username/password in `.env` file
- Verify database 'cricket' exists

### Port Already in Use
- Close other applications using ports 3000 or 5000
- Or change ports in the configuration files

### Dependencies Installation Fails
- Run Command Prompt as Administrator
- Clear npm cache: `npm cache clean --force`
- Try installing dependencies one by one

## Quick Start Checklist

- [ ] Node.js installed and in PATH
- [ ] MySQL installed and running
- [ ] Database 'cricket' created from dbcricket.sql
- [ ] Updated .env file with MySQL credentials
- [ ] Installed dependencies (npm install)
- [ ] Started backend server (npm start in backend folder)
- [ ] Started frontend server (npm start in frontend folder)
- [ ] Accessed http://localhost:3000

## Need Help?

If you encounter issues:
1. Check that MySQL is running
2. Verify your database credentials
3. Ensure both servers show "running" status
4. Check browser console for any errors

The application includes:
- Dashboard with statistics
- Team and player management
- Match scheduling and results
- Venue management
- Booking system
- Reports and analytics

Happy cricket management! 🏏