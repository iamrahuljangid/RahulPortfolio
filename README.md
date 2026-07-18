# 🚀 RahulPortfolio

A full-stack, dynamically content-managed developer portfolio. Every section of the site — Projects, Skills, Experience, Education, Certifications, Study Notes, and Contact — is powered by a Django REST API and editable through a single admin panel, with no code changes required to update content.

**Author:** Rahul Kumar Jangid

---

## ✨ Features

- **Fully dynamic content** — Projects, Skills, Experience, About, Education, Certifications, and Study Notes are all managed through Django Admin and rendered live on the frontend.
- **AI Chatbot** — An integrated assistant (powered by Groq's Llama model) that answers visitor questions about skills, experience, and projects.
- **Contact form** — Visitor messages are securely stored in the database, viewable only by the site owner.
- **Study Notes library** — Organized by subject, with downloadable PDF notes.
- **Dynamic social links** — Social media links and icons (GitHub, LinkedIn, Instagram, WhatsApp, etc.) are managed centrally from the backend and reflected everywhere on the site automatically.
- **Resume download** — PDF resume served directly from the About section.
- **Responsive, animated UI** — Smooth page transitions and micro-interactions throughout.

---

## 🛠️ Tech Stack

### Backend
| Technology | Purpose |
|---|---|
| **Python / Django 6** | Core web framework |
| **Django REST Framework** | REST API layer |
| **PostgreSQL** | Production database |
| **django-cors-headers** | Cross-origin access control for the frontend |
| **python-dotenv** | Environment-based configuration |
| **Pillow** | Image processing for uploads |
| **WhiteNoise** | Static file serving in production |
| **Gunicorn** | Production WSGI server |
| **Cloudinary** | Cloud storage for media uploads (images, PDFs) in production |
| **Groq API (Llama 3.1)** | Powers the AI chatbot assistant |

### Frontend
| Technology | Purpose |
|---|---|
| **React 19** | UI library |
| **Vite 7** | Build tool & dev server |
| **React Router DOM** | Client-side routing |
| **Tailwind CSS** | Utility-first styling |
| **Framer Motion** | Animations & transitions |
| **GSAP** | Advanced animation sequences |
| **react-icons** | Iconography (skills, tech stack) |
| **Axios** | HTTP client for API communication |
| **Typewriter Effect** | Hero section typing animation |

---

## 📁 Project Structure

```
RahulPortfolio/
├── backend-django/
│   ├── core/               # Django project settings, URLs, WSGI
│   ├── portfolio/          # Main app: models, views, serializers, permissions
│   ├── media/              # User-uploaded files (local dev only)
│   ├── requirements.txt
│   └── manage.py
│
├── frontend-vite/
│   ├── src/
│   │   ├── assets/         # Images, icons
│   │   ├── components/     # Navbar, Footer, ChatWidget, etc.
│   │   ├── context/        # Global data provider (fetches all API data once)
│   │   ├── pages/          # Home, About, Skills, Projects, Experience,
│   │   │                     Certification, Notes, Contact
│   │   └── App.jsx
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

---

## ⚙️ Getting Started

### Prerequisites
- Python 3.11+
- Node.js 22+
- PostgreSQL (optional — falls back to SQLite for local development)

### 1. Backend Setup

```bash
cd backend-django
python -m venv venv

# Windows
venv\Scripts\activate
# macOS/Linux
source venv/bin/activate

pip install -r requirements.txt
cp .env.example .env   # then fill in your own values
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

### 2. Frontend Setup

```bash
cd frontend-vite
npm install
cp .env.example .env
npm run dev
```

The frontend runs on `http://localhost:5173` and the backend API on `http://127.0.0.1:8000`.

---

## 🔑 Environment Variables

Create a `.env` file inside `backend-django/` with the following keys:

```env
DJANGO_SECRET_KEY=
DJANGO_DEBUG=True
DJANGO_ALLOWED_HOSTS=localhost,127.0.0.1

GROQ_API_KEY=

DB_NAME=
DB_USER=
DB_PASSWORD=
DB_HOST=
DB_PORT=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

CORS_ALLOWED_ORIGINS=http://localhost:5173
CSRF_TRUSTED_ORIGINS=
```

> ⚠️ Never commit `.env` to version control. It's already excluded via `.gitignore`.

---

## 🔒 Security

- Public visitors have **read-only** API access; all create/update/delete operations require an authenticated admin session.
- The contact form allows anonymous **submission only** — messages can't be read, edited, or deleted without admin login.
- All secrets (API keys, database credentials, Django secret key) are loaded from environment variables — nothing is hardcoded.
- API requests are rate-limited to prevent abuse (including the AI chatbot endpoint).
- Standardized error responses ensure raw stack traces are never exposed to the client.
- `DEBUG` is disabled in production, with HSTS, secure cookies, and SSL redirection enforced.

---

## 📡 API Overview

All endpoints are served under `/api/`:

| Endpoint | Access |
|---|---|
| `/api/projects/` | Public read, admin write |
| `/api/skills/` | Public read, admin write |
| `/api/experience/` | Public read, admin write |
| `/api/about/` | Public read, admin write |
| `/api/education/` | Public read, admin write |
| `/api/certifications/` | Public read only |
| `/api/notes/` | Public read, admin write |
| `/api/contact/` | Public **create only**, admin read/write |
| `/api/chat/` | Public (rate-limited) — AI chatbot |

---

## 📦 Deployment

- **Backend:** Designed for platforms like Render or Railway (Gunicorn + WhiteNoise + Cloudinary already configured).
- **Frontend:** Designed for static hosting platforms like Vercel or Netlify.
- Remember to set all environment variables on your hosting platform's dashboard — `.env` files are never uploaded.

---

## 📄 License

This project is personal portfolio software. All rights reserved © Rahul Kumar Jangid.