# E-commerce Notification System

A comprehensive notification system for an e-commerce application built with Node.js, JavaScript, PostgreSQL, and Docker. This project demonstrates the implementation of multiple design patterns including Observer, Factory, Strategy, Singleton, and Template Method patterns.

## 🏗️ Architecture & Design Patterns

### Design Patterns Implemented

1. **Singleton Pattern** (Creational)
   - Location: `src/config/database.js`
   - Purpose: Ensures only one database connection pool exists throughout the application
   - Benefit: Resource optimization and consistent database connections

2. **Observer Pattern** (Behavioral)
   - Location: `src/patterns/observers/`
   - Purpose: Event-driven notification system where observers are notified when order events occur
   - Components:
     - `NotificationManager`: Manages observers and broadcasts events
     - `OrderObserver`: Listens to order events and triggers notifications
   - Benefit: Loose coupling between order processing and notifications

3. **Factory Pattern** (Creational)
   - Location: `src/patterns/factories/NotificationFactory.js`
   - Purpose: Creates different types of notification objects (Email, SMS, In-App)
   - Benefit: Centralized object creation and easy extensibility

4. **Strategy Pattern** (Behavioral)
   - Location: `src/patterns/strategies/NotificationStrategy.js`
   - Purpose: Different delivery strategies for notifications (Email, SMS, In-App)
   - Benefit: Interchangeable notification delivery methods

5. **Template Method Pattern** (Behavioral)
   - Location: `src/patterns/factories/NotificationFactory.js` (BaseNotification class)
   - Purpose: Defines the skeleton of notification sending algorithm
   - Benefit: Common lifecycle management (beforeSend, send, afterSend, onError)

## 📊 Database Schema

### Users Table
- `id`: Primary key
- `name`: User's full name
- `email`: Unique email address
- `phone`: Phone number (optional)
- `created_at`: Timestamp

### Orders Table
- `id`: Primary key
- `user_id`: Foreign key to users
- `order_number`: Unique order identifier
- `status`: Order status (pending, processing, shipped, delivered, cancelled)
- `total_amount`: Order total
- `created_at`, `updated_at`: Timestamps

### Notifications Table
- `id`: Primary key
- `user_id`: Foreign key to users
- `order_id`: Foreign key to orders
- `type`: Notification type (email, sms, in_app)
- `message`: Notification content
- `status`: Delivery status (pending, sent, failed)
- `created_at`, `sent_at`: Timestamps

## 🚀 Getting Started

### Prerequisites
- Docker and Docker Compose installed
- Node.js 18+ (for local development)
- Git

### Installation & Running

#### Option 1: Using Docker (Recommended)

1. **Clone and navigate to the project**
   ```bash
   cd /Users/ayush/Documents/Notification_System
   ```

2. **Start the application with Docker Compose**
   ```bash
   docker-compose up --build
   ```

   This will:
   - Start PostgreSQL database on port 5432
   - Initialize the database schema
   - Start the Node.js application on port 3000

3. **Access the application**
   - API: http://localhost:3000
   - PostgreSQL: localhost:5432

#### Option 2: Local Development

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start PostgreSQL with Docker**
   ```bash
   docker-compose up postgres -d
   ```

3. **Initialize the database**
   ```bash
   npm run db:init
   ```

4. **Run the application**
   ```bash
   npm run dev
   ```

## 📡 API Endpoints

### Users

- **Create User**
  ```bash
  POST http://localhost:3000/api/users
  Content-Type: application/json

  {
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "phone": "+1234567893"
  }
  ```

- **Get All Users**
  ```bash
  GET http://localhost:3000/api/users
  ```

- **Get User by ID**
  ```bash
  GET http://localhost:3000/api/users/1
  ```

### Orders

- **Create Order** (Triggers notifications automatically)
  ```bash
  POST http://localhost:3000/api/orders
  Content-Type: application/json

  {
    "userId": 1,
    "totalAmount": 149.99
  }
  ```

- **Get All Orders**
  ```bash
  GET http://localhost:3000/api/orders
  ```

- **Get User Orders**
  ```bash
  GET http://localhost:3000/api/orders/user/1
  ```

- **Update Order Status** (Triggers notifications automatically)
  ```bash
  PATCH http://localhost:3000/api/orders/1/status
  Content-Type: application/json

  {
    "status": "shipped"
  }
  ```
  Valid statuses: `pending`, `processing`, `shipped`, `delivered`, `cancelled`

### Notifications

- **Get All Notifications**
  ```bash
  GET http://localhost:3000/api/notifications
  ```

- **Get User Notifications**
  ```bash
  GET http://localhost:3000/api/notifications/user/1
  ```

- **Get Order Notifications**
  ```bash
  GET http://localhost:3000/api/notifications/order/1
  ```

- **Get Notification Statistics**
  ```bash
  GET http://localhost:3000/api/notifications/stats
  ```

## 🧪 Testing the Notification System

### Complete Flow Test

1. **Check health**
   ```bash
   curl http://localhost:3000/health
   ```

2. **Create a new order for an existing user**
   ```bash
   curl -X POST http://localhost:3000/api/orders \
     -H "Content-Type: application/json" \
     -d '{"userId": 1, "totalAmount": 99.99}'
   ```

   This will trigger:
   - Order creation
   - Observer pattern: NotificationManager notifies OrderObserver
   - Factory pattern: Creates Email, SMS, and In-App notifications
   - Strategy pattern: Each notification uses its delivery strategy
   - Template method: Follows beforeSend → send → afterSend lifecycle

3. **View the notifications created**
   ```bash
   curl http://localhost:3000/api/notifications/user/1
   ```

4. **Update order status (e.g., to shipped)**
   ```bash
   curl -X PATCH http://localhost:3000/api/orders/1/status \
     -H "Content-Type: application/json" \
     -d '{"status": "shipped"}'
   ```

5. **Check notifications again**
   ```bash
   curl http://localhost:3000/api/notifications/order/1
   ```

6. **View notification statistics**
   ```bash
   curl http://localhost:3000/api/notifications/stats
   ```

### Expected Console Output

When you create or update an order, you'll see output like:

```
Notifying 1 observers about ORDER_CREATED
OrderObserver received event: ORDER_CREATED
📧 Sending EMAIL to john@example.com: Your order ORD-ABC123 has been created...
✅ EMAIL sent successfully to john@example.com
📱 Sending SMS to +1234567890: Your order ORD-ABC123 has been created...
✅ SMS sent successfully to +1234567890
🔔 Sending IN-APP notification to user 1: Your order ORD-ABC123 has been created...
✅ IN-APP notification sent successfully to user 1
All notifications sent for order ORD-ABC123
```

## 📁 Project Structure

```
notification-system/
├── src/
│   ├── config/
│   │   └── database.js              # Singleton: DB connection pool
│   ├── patterns/
│   │   ├── observers/               # Observer Pattern
│   │   │   ├── Observer.js          # Observer interface documentation
│   │   │   ├── NotificationManager.js  # Subject implementation
│   │   │   └── OrderObserver.js     # Concrete observer
│   │   ├── factories/               # Factory Pattern
│   │   │   └── NotificationFactory.js  # Creates notification objects
│   │   └── strategies/              # Strategy Pattern
│   │       └── NotificationStrategy.js # Delivery strategies
│   ├── services/
│   │   ├── OrderService.js          # Order business logic
│   │   ├── UserService.js           # User business logic
│   │   └── NotificationService.js   # Notification queries
│   ├── routes/
│   │   ├── orderRoutes.js           # Order endpoints
│   │   ├── userRoutes.js            # User endpoints
│   │   └── notificationRoutes.js    # Notification endpoints
│   ├── scripts/
│   │   └── initDb.js                # Database initialization
│   └── app.js                       # Main application
├── docker-compose.yml               # Docker orchestration
├── Dockerfile                       # App container config
├── package.json
└── README.md
```

## 🔍 How It Works

1. **Order Creation Flow**:
   - Client sends POST request to `/api/orders`
   - `OrderService` creates order in database
   - Emits `ORDER_CREATED` event to `NotificationManager` (Observer Pattern)
   - `NotificationManager` notifies all attached observers
   - `OrderObserver` receives event and uses `NotificationFactory` (Factory Pattern)
   - Factory creates Email, SMS, and In-App notification objects
   - Each notification uses its strategy (Strategy Pattern) to send
   - Template method ensures consistent lifecycle (beforeSend, send, afterSend)
   - Notifications are saved to database with status tracking

2. **Order Update Flow**:
   - Similar to creation, but event type differs (ORDER_SHIPPED, ORDER_DELIVERED, etc.)
   - Different message templates are used based on event type

## 🛑 Stopping the Application

```bash
# Stop Docker containers
docker-compose down

# Stop and remove volumes (clears database)
docker-compose down -v
```

## 📝 Environment Variables

Create a `.env` file in the root directory:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=notification_db
DB_USER=postgres
DB_PASSWORD=postgres123
PORT=3000
NODE_ENV=development
```

## 🎯 Key Features

- ✅ Event-driven notification system
- ✅ Multiple notification channels (Email, SMS, In-App)
- ✅ Automatic notification triggering on order events
- ✅ Notification status tracking
- ✅ Dockerized setup for easy deployment
- ✅ RESTful API design
- ✅ TypeScript for type safety
- ✅ PostgreSQL with proper indexing
- ✅ Five design patterns implemented
- ✅ JavaScript ES6+ with modern syntax

## 🔧 Troubleshooting

### Database connection issues
```bash
# Check if PostgreSQL is running
docker-compose ps

# View PostgreSQL logs
docker-compose logs postgres

# Restart PostgreSQL
docker-compose restart postgres
```

### Application errors
```bash
# View application logs
docker-compose logs app

# Rebuild containers
docker-compose up --build --force-recreate
```

## 📚 Learning Resources

This project demonstrates real-world applications of:
- Observer Pattern for event-driven architectures
- Factory Pattern for object creation
- Strategy Pattern for interchangeable algorithms
- Singleton Pattern for resource management
- Template Method Pattern for algorithm skeletons

Each pattern solves specific problems and makes the code more maintainable, extensible, and testable.

## 👤 Author

Built as a demonstration of design patterns in a practical notification system.

## 📄 License

ISC
