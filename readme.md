## API Endpoint

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/car` |Create a car |
| GET | `/car/:id` | Get all cars |
| GET | `/car/:id` | Get car detail  |
| PATCH | `/car/:id` | Update a car |
| DELETE | `/car/:id` | Delete a car |

# How to Run (Docker)

## 1. Clone repository

```bash
git clone 
cd project-root
```

## 2. Start all services

```bash
docker compose up --build
```

## 3. Access the application

* Frontend: http://localhost:5173
* Backend: http://localhost:3000

## Backend Setup (Without Docker)

```bash
cd backend
npm install
npm run start:dev
```

## Frontend Setup (Without Docker)

```bash
cd frontend

npm install
npm run dev
```

## Environment Variables

Example `.env`:

```
MONGO_URI=mongodb+srv://dbuser
VITE_API_URL=http://localhost:3000
```