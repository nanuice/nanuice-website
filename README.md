# NanūIce — Luxury Clear Ice

Premium clear ice brand for Saudi Arabia's finest hospitality and private clients.

**Stack:** React + Vite (frontend) · Django REST Framework (backend)

---

## Repository Structure

```
nanuice-website/
├── frontend/          # React + Vite — deployed to Vercel
├── backend/           # Django REST API — deployed to cPanel
├── vercel.json        # Vercel build config
└── README.md
```

---

## Frontend — Deploy to Vercel

### 1. Import the Repository

1. Go to [vercel.com](https://vercel.com) and click **Add New → Project**
2. Import your GitHub repo (`nanuice/nanuice-website`)

### 2. Configure Build Settings

Vercel auto-detects settings from `vercel.json`. Confirm these values:

| Setting | Value |
|---|---|
| Root Directory | `frontend` |
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |

### 3. Environment Variables

Add these in **Project Settings → Environment Variables**:

| Variable | Value | Notes |
|---|---|---|
| `VITE_API_URL` | `https://api.yourdomain.com` | Your cPanel backend URL |

### 4. Deploy

Click **Deploy**. Every push to `main` triggers an automatic redeploy.

### 5. Custom Domain (optional)

Go to **Project Settings → Domains** and add your domain (e.g. `nanuice.sa`).

---

## Backend — Deploy to cPanel

### Prerequisites

- cPanel hosting with **Python 3.11+** support (Setup Python App)
- Access to **File Manager** or **SSH/SFTP**

### Step 1 — Upload Files

Upload the entire `backend/` folder to your cPanel home directory, for example:

```
/home/youraccount/nanuice_backend/
```

You can use:
- cPanel **File Manager** → upload a ZIP, then extract
- **SFTP** (FileZilla or similar)
- **Git Version Control** if your host supports it

### Step 2 — Setup Python App in cPanel

1. In cPanel, open **Setup Python App**
2. Click **Create Application** and fill in:

| Field | Value |
|---|---|
| Python version | 3.11 (or latest available) |
| Application root | `nanuice_backend` |
| Application URL | `api.yourdomain.com` or `yourdomain.com/api` |
| Application startup file | `config/wsgi.py` |
| Application entry point | `application` |

3. Click **Create** — cPanel generates a virtual environment

### Step 3 — Install Dependencies

Open the **Terminal** (or SSH) and activate the virtual environment cPanel created:

```bash
source /home/youraccount/virtualenv/nanuice_backend/3.11/bin/activate
cd ~/nanuice_backend
pip install -r requirements.txt
```

> **MySQL note:** If your host uses MySQL instead of PostgreSQL, replace `psycopg2-binary`
> in `requirements.txt` with `mysqlclient`, and update `DATABASES` in `config/settings.py`:
>
> ```python
> DATABASES = {
>     'default': {
>         'ENGINE': 'django.db.backends.mysql',
>         'NAME': 'youraccount_dbname',
>         'USER': 'youraccount_dbuser',
>         'PASSWORD': 'your_db_password',
>         'HOST': 'localhost',
>         'PORT': '3306',
>     }
> }
> ```
>
> For a simple launch, **SQLite works fine** — no database changes needed.

### Step 4 — Create the .env File

In `~/nanuice_backend/`, create a `.env` file:

```env
SECRET_KEY=replace-with-a-long-random-string
DEBUG=False
ALLOWED_HOSTS=api.yourdomain.com,yourdomain.com
CORS_ALLOWED_ORIGINS=https://nanuice.vercel.app,https://nanuice.sa
DEFAULT_FROM_EMAIL=hello@nanuice.sa
```

Generate a secret key with:

```bash
python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
```

### Step 5 — Run Migrations & Collect Static Files

```bash
python manage.py migrate
python manage.py collectstatic --noinput
python manage.py createsuperuser   # optional — for Django admin
```

### Step 6 — Restart the App

In cPanel **Setup Python App**, click **Restart** next to your app.

### Step 7 — Test

Visit `https://api.yourdomain.com/api/` — you should see the DRF browsable API or a JSON response.

### Step 8 — CORS

Make sure `CORS_ALLOWED_ORIGINS` in your `.env` includes your Vercel frontend URL:

```env
CORS_ALLOWED_ORIGINS=https://your-project.vercel.app,https://nanuice.sa
```

---

## Local Development

### Frontend

```bash
cd frontend
npm install
npm run dev
# → http://localhost:3000
```

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env          # then edit .env
python manage.py migrate
python manage.py runserver
# → http://localhost:8000
```

The Vite dev server proxies `/api` requests to `http://localhost:8000` automatically.

---

## Django Admin

After running `createsuperuser`, access the admin panel at:

```
https://api.yourdomain.com/admin/
```

Manage inquiries, products, and all content from there.
