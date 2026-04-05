# NanūIce — Setup Guide

## Prerequisites

- Node.js 18+ — https://nodejs.org
- Python 3.11+ — https://python.org

---

## Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

Opens at **http://localhost:3000**

---

## Backend (Django)

```bash
cd backend

# Create virtual environment
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # Mac/Linux

# Install dependencies
pip install -r requirements.txt

# Copy env file
copy .env.example .env

# Run migrations
python manage.py migrate

# Create admin user
python manage.py createsuperuser

# Start server
python manage.py runserver
```

Django runs at **http://localhost:8000**

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products/` | List all products |
| GET | `/api/products/<slug>/` | Product detail |
| POST | `/api/inquiries/` | Submit contact inquiry |
| GET | `/admin/` | Django admin panel |

---

## Building for Production

```bash
cd frontend
npm run build
# Output goes to backend/static/dist/
```

---

## Project Structure

```
nanuice-website/
├── frontend/               # React + Vite
│   ├── src/
│   │   ├── components/     # Page sections
│   │   ├── hooks/          # Custom hooks
│   │   ├── App.jsx
│   │   └── index.css       # Global design system
│   └── vite.config.js      # Proxies /api → Django
│
└── backend/                # Django
    ├── config/             # Settings, URLs, WSGI
    ├── api/                # Inquiry model + endpoint
    ├── products/           # Product catalog (e-commerce ready)
    └── manage.py
```
