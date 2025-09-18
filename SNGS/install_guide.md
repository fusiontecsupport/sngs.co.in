# MSSQL Setup Guide for SNGS Django Project

## Issue: pyodbc Installation Error
The error occurs because pyodbc requires Microsoft Visual C++ 14.0 or greater to compile from source.

## Solutions (Choose One):

### Solution 1: Install Visual Studio Build Tools (Recommended)
1. Download and install Microsoft C++ Build Tools from:
   https://visualstudio.microsoft.com/visual-cpp-build-tools/
2. During installation, select "C++ build tools" workload
3. After installation, run: `pip install -r requirements.txt`

### Solution 2: Use Pre-compiled Wheel
Try installing pyodbc with a specific version that has pre-compiled wheels:
```bash
pip install pyodbc==4.0.39
pip install Django==5.2.6 django-mssql-backend==2.8.1 python-decouple==3.8
```

### Solution 3: Use Alternative Driver (pymssql)
If pyodbc continues to fail, use pymssql instead:

1. Update requirements.txt:
```
Django==5.2.6
django-mssql-backend==2.8.1
python-decouple==3.8
pymssql==2.2.8
```

2. Update settings.py database OPTIONS:
```python
"OPTIONS": {
    "driver": "pymssql",
},
```

3. Install: `pip install -r requirements.txt`

### Solution 4: Use Conda (Alternative Package Manager)
```bash
conda install pyodbc
pip install Django==5.2.6 django-mssql-backend==2.8.1 python-decouple==3.8
```

## After Successful Installation:

1. Update .env file with your MSSQL credentials
2. Ensure MSSQL Server is running
3. Create database 'SNGS_DB' in MSSQL
4. Run migrations:
```bash
python manage.py makemigrations
python manage.py migrate
```

## Prerequisites:
- MSSQL Server installed and running
- ODBC Driver 17 for SQL Server (if using pyodbc)
- Database user with appropriate permissions
