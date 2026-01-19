# Quick Start Guide (JavaScript Version)

## ✅ Conversion Complete!

All TypeScript files have been converted to JavaScript. The project is now simpler and faster to run!

## 🚀 Quick Start

### Option 1: Docker (Recommended)
```bash
cd /Users/ayush/Documents/Notification_System
docker-compose up --build
```

### Option 2: Local Development
```bash
# Install dependencies
npm install

# Start PostgreSQL
docker-compose up postgres -d

# Initialize database
npm run db:init

# Start the app
npm start
```

## 🧪 Test the API

```bash
# Health check
curl http://localhost:3000/health

# Create a user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","phone":"+1234567890"}'

# Create an order (triggers notifications!)
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{"userId":1,"totalAmount":99.99}'

# View notifications
curl http://localhost:3000/api/notifications

# Update order status (triggers more notifications!)
curl -X PATCH http://localhost:3000/api/orders/1/status \
  -H "Content-Type: application/json" \
  -d '{"status":"shipped"}'
```

## 📂 File Structure (All JavaScript Now!)

```
src/
├── app.js                          # Main entry point
├── config/
│   └── database.js                 # Singleton pattern
├── patterns/
│   ├── observers/
│   │   ├── Observer.js             # Interface docs
│   │   ├── NotificationManager.js  # Observer pattern
│   │   └── OrderObserver.js        # Concrete observer
│   ├── factories/
│   │   └── NotificationFactory.js  # Factory pattern
│   └── strategies/
│       └── NotificationStrategy.js # Strategy pattern
├── services/
│   ├── OrderService.js
│   ├── UserService.js
│   └── NotificationService.js
├── routes/
│   ├── orderRoutes.js
│   ├── userRoutes.js
│   └── notificationRoutes.js
└── scripts/
    └── initDb.js
```

## 🎯 What Changed?

1. **All `.ts` files** → **`.js` files**
2. **Removed TypeScript** type annotations
3. **Changed imports**: `import` → `require()`
4. **Changed exports**: `export` → `module.exports`
5. **Removed** `tsconfig.json`
6. **Updated** `package.json` (no build step needed!)
7. **Simplified** Dockerfile

## ✨ Benefits

- ✅ **No build step** - Code runs directly
- ✅ **Faster development** - Edit and run immediately
- ✅ **Smaller** - Fewer dependencies
- ✅ **Same functionality** - All design patterns work!

## 📊 Design Patterns (Still Working!)

All 5 patterns are fully functional:

1. **Singleton** - Database connection (`database.js`)
2. **Observer** - Order event notifications (`NotificationManager.js`)
3. **Factory** - Create notifications (`NotificationFactory.js`)
4. **Strategy** - Email/SMS/InApp delivery (`NotificationStrategy.js`)
5. **Template Method** - Notification lifecycle (`BaseNotification` class)

## 🔧 Troubleshooting

### Port already in use
```bash
docker-compose down
docker-compose up
```

### Database connection error
```bash
docker-compose restart postgres
sleep 5
npm run db:init
```

### Clear everything and restart
```bash
docker-compose down -v
docker-compose up --build
```

## 📝 Notes

- Node.js 18+ recommended
- PostgreSQL runs on port 5432
- API runs on port 3000
- All features identical to TypeScript version
- No type checking at compile time (use runtime validation if needed)

## 🎉 You're Ready!

The notification system is now running on pure JavaScript. Enjoy faster development! 🚀
