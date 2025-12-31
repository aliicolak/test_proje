# Portfolio Website

Kişisel web sitesi - React + Django

## Proje Yapısı

```
test_proje/
├── backend/          # Django REST API
│   ├── api/          # API endpoints
│   ├── portfolio/    # Django settings
│   ├── manage.py
│   └── requirements.txt
├── frontend/         # React + Vite
│   ├── src/
│   ├── package.json
│   └── vite.config.js
└── deploy.sh         # Deploy script
```

## Kurulum

### Backend
```bash
cd backend
pip install -r requirements.txt
python manage.py runserver
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

- `GET /api/profile/` - Profil bilgileri
- `GET /api/projects/` - Proje listesi
- `GET /api/health/` - Health check

## Deploy

```bash
./deploy.sh
```
