# Army Logistics & Operations Management System

A modern full-stack application for managing army-related logistics, resource distribution, and operation planning.

## Features

- **Inventory Management**: Track weapons, vehicles, equipment, and medical supplies
- **Soldier Management**: Maintain profiles, roles, training status, and deployment history
- **Mission Planning**: Create missions, assign soldiers & equipment, set objectives
- **Alerts & Notifications**: Real-time low inventory alerts, mission reminders, deployment updates

## Tech Stack

### Backend
- Node.js + Express.js + TypeScript
- PostgreSQL + Prisma ORM
- JWT Authentication
- Socket.io for real-time notifications
- Zod validation

### Frontend
- React + TypeScript + Vite
- TailwindCSS for styling
- Zustand for state management
- TanStack Query (React Query)
- Socket.io client
- Recharts for analytics

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- PostgreSQL database

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Update `.env` with your database credentials:
```
DATABASE_URL="postgresql://user:password@localhost:5432/army_logistics"
JWT_SECRET="your-secret-key"
PORT=3000
```

5. Run Prisma migrations:
```bash
npm run prisma:migrate
```

6. Generate Prisma client:
```bash
npm run prisma:generate
```

7. Start development server:
```bash
npm run dev
```

Backend will run on http://localhost:3000

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (optional):
```
VITE_API_URL=http://localhost:3000
```

4. Start development server:
```bash
npm run dev
```

Frontend will run on http://localhost:5173

## Project Structure

```
army-logistics-system/
├── backend/
│   ├── src/
│   │   ├── controllers/     # API controllers
│   │   ├── services/        # Business logic
│   │   ├── repositories/    # Data access layer
│   │   ├── middlewares/     # Express middlewares
│   │   ├── routes/          # API routes
│   │   ├── socket/          # Socket.io handlers
│   │   ├── config/          # Configuration
│   │   └── utils/           # Utilities
│   ├── prisma/
│   │   └── schema.prisma    # Database schema
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/      # React components
    │   ├── pages/           # Page components
    │   ├── hooks/           # Custom hooks
    │   ├── stores/          # Zustand stores
    │   ├── services/        # API services
    │   ├── types/           # TypeScript types
    │   └── utils/           # Utilities
    └── package.json
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout

### Inventory
- `GET /api/inventory` - List all inventory
- `GET /api/inventory/:id` - Get inventory item
- `POST /api/inventory` - Create inventory item
- `PUT /api/inventory/:id` - Update inventory item
- `DELETE /api/inventory/:id` - Delete inventory item
- `GET /api/inventory/low-stock` - Get low stock items

### Soldiers
- `GET /api/soldiers` - List all soldiers
- `GET /api/soldiers/:id` - Get soldier profile
- `POST /api/soldiers` - Create soldier
- `PUT /api/soldiers/:id` - Update soldier
- `DELETE /api/soldiers/:id` - Delete soldier
- `GET /api/soldiers/:id/training` - Get training records
- `POST /api/soldiers/:id/training` - Add training record

### Missions
- `GET /api/missions` - List all missions
- `GET /api/missions/:id` - Get mission details
- `POST /api/missions` - Create mission
- `PUT /api/missions/:id` - Update mission
- `DELETE /api/missions/:id` - Delete mission
- `POST /api/missions/:id/assign-soldier` - Assign soldier to mission
- `POST /api/missions/:id/allocate-equipment` - Allocate equipment

### Notifications
- `GET /api/notifications` - Get user notifications
- `PUT /api/notifications/:id/read` - Mark as read
- `DELETE /api/notifications/:id` - Delete notification

## License

MIT
