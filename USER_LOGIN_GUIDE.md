# Locked - User Login Guide

This guide explains how to access Locked including all services, test credentials, and account creation.

## Table of Contents
- [Quick Start](#quick-start)
- [Database & Infrastructure Access](#database--infrastructure-access)
- [Test User Accounts](#test-user-accounts)
- [Creating a New Account](#creating-a-new-account)
- [Login Process](#login-process)
- [User Features](#user-features)
- [Troubleshooting](#troubleshooting)

## Quick Start

1. **Start all services:**
   ```bash
   # Recommended: Use setup.sh to start everything
   ./setup.sh start

   # Or manually:
   docker compose up -d   # Start Neo4j & MinIO
   npm run dev            # Start Next.js
   ```

2. **Verify services are running:**
   - Locked: http://localhost:3000
   - Neo4j Browser: http://localhost:7474
   - MinIO Console: http://localhost:9001

3. **Login with test credentials:**
   - **Admin:** `testadmin@locked.com` / `Admin123!`
   - **Neo4j:** `neo4j` / `locked123`
   - **MinIO:** `locked` / `locked123`

4. **Or create a new customer account:**
   - Navigate to: http://localhost:3000/en/signup
   - Fill in the registration form
   - Auto-login after signup

---

## Database & Infrastructure Access

### Neo4j Browser (Database Management)

Access the Neo4j graph database interface:

| Property | Value |
|----------|-------|
| **URL** | http://localhost:7474 |
| **Username** | `neo4j` |
| **Password** | `locked123` |
| **Status** | ✅ Verified |

**What you can do:**
- View and query the graph database
- Inspect users, products, orders, and relationships
- Run custom Cypher queries
- Monitor database performance

### MinIO Console (Object Storage)

Access the MinIO web interface for managing product images:

| Property | Value |
|----------|-------|
| **URL** | http://localhost:9001 |
| **Access Key** | `locked` |
| **Secret Key** | `locked123` |
| **Status** | ✅ Verified |

**What you can do:**
- Browse product images
- Upload/ manage files
- Create buckets
- Monitor storage usage

---

## Test User Accounts

### Local Development Accounts

These accounts are automatically created when you run `npm run db:seed`:

| Account Type | Email | Password | Role | Access |
|--------------|-------|----------|------|--------|
| **Administrator** | `testadmin@locked.com` | `Admin123!` | ADMIN | ✅ Full access |
| **Customer** | `test@example.com` | `Customer123!` | CUSTOMER | ✅ Verified Working |

**Account Features:**
- **Admin:** Full access to dashboard, products, orders, inventory management
- **Customer:** Shopping cart, order placement, profile management

### Docker Container Access

For direct database access via command line:

```bash
# Neo4j Cypher Shell
docker exec locked-neo4j cypher-shell -u neo4j -p locked123 \
  "MATCH (u:User) RETURN u.email, u.role"

# List all users
docker exec locked-neo4j cypher-shell -u neo4j -p locked123 \
  "MATCH (u:User) RETURN u.email, u.role, u.createdAt"
```

---

## Creating a New Account

### Sign Up Process

1. **Navigate to signup page:**
   - Local: http://localhost:3000/en/signup
   - Production: https://locked.example.com/en/signup

2. **Fill in registration form:**
   - First Name
   - Last Name
   - Email address
   - Password (min 8 characters, 1 uppercase, 1 number)

3. **Complete registration:**
   - Click "Create Account"
   - Account created instantly
   - Auto-logged in after signup

4. **Get started:**
   - Browse premium men's t-shirts
   - Add items to cart
   - Place your first order

---

## Login Process

### Step-by-Step Login

**Option 1: Admin Login**
1. Navigate to: http://localhost:3000/en/login
2. Enter credentials:
   - Email: `testadmin@locked.com`
   - Password: `Admin123!`
3. Click "Sign In"
4. Access admin dashboard: http://localhost:3000/en/admin/dashboard

**Option 2: Customer Login**
1. Navigate to: http://localhost:3000/en/login
2. Enter credentials:
   - Email: `test@example.com`
   - Password: `Customer123!`
3. Click "Sign In"
4. Start shopping premium t-shirts

### Service Access Summary

| Service | URL | Login Credentials | Purpose |
|---------|-----|-------------------|---------|
| **Locked (Main)** | http://localhost:3000/en/login | `testadmin@locked.com` / `Admin123!` | ✅ Working |
| **Admin Dashboard** | http://localhost:3000/en/admin/dashboard | Same as above | ✅ Working |
| **Neo4j Browser** | http://localhost:7474 | `neo4j` / `locked123` | ✅ Working |
| **MinIO Console** | http://localhost:9001 | `locked` / `locked123` | ✅ Working |

---

## User Features

### Customer Features
- **Browse Products:** Explore premium men's t-shirts
- **Shopping Cart:** Add/remove items, real-time updates
- **Order Placement:** Simple checkout process
- **Order History:** Track past orders
- **Profile Management:** Update preferences and measurements
- **Size Recommendations:** Get personalized fit suggestions

### Admin Features
- **Product Management:** Add, edit, delete t-shirts
- **Inventory Tracking:** Monitor stock levels
- **Order Management:** View and update orders
- **Category Management:** Organize t-shirt categories
- **Hero Slides:** Manage promotional banners
- **Promotional Sections:** Create collections

---

## Troubleshooting

### Login Issues

**Problem: Can't login with test credentials**
```bash
# Solution 1: Check if users exist in database
docker exec locked-neo4j cypher-shell -u neo4j -p locked123 \
  "MATCH (u:User) RETURN u.email, u.role"

# Solution 2: Reseed database if no users found
npm run db:seed

# Solution 3: Clear browser cookies and try again
```

**Problem: Database connection failed**
```bash
# Solution 1: Check if Neo4j container is running
docker ps | grep locked-neo4j

# Solution 2: Restart Neo4j container
docker restart locked-neo4j

# Solution 3: Check Neo4j logs
docker logs locked-neo4j
```

**Problem: Images not loading**
```bash
# Solution 1: Check if MinIO is running
docker ps | grep locked-minio

# Solution 2: Verify MinIO credentials
docker logs locked-minio

# Solution 3: Check bucket exists
docker exec locked-minio mc alias set local http://localhost:9000 locked locked123
docker exec locked-minio mc ls local/product-images
```

### Service Issues

**Problem: All services down**
```bash
# Solution: Restart everything
./setup.sh restart

# Or manual restart:
docker compose down
docker compose up -d
npm run dev
```

**Problem: Port conflicts**
```bash
# Solution: Kill processes using ports 3000, 7474, 7687, 9000, 9001
lsof -ti:3000 | xargs kill -9  # Next.js
lsof -ti:7474 | xargs kill -9  # Neo4j HTTP
lsof -ti:7687 | xargs kill -9  # Neo4j Bolt
lsof -ti:9000 | xargs kill -9  # MinIO API
lsof -ti:9001 | xargs kill -9  # MinIO Console
```

---

## Additional Resources

- **[README.md](./README.md)** - Project overview and setup
- **[INFRASTRUCTURE.md](./INFRASTRUCTURE.md)** - Complete infrastructure guide
- **[CLAUDE.md](./CLAUDE.md)** - Developer documentation

---

**Locked** - Lock in to Life. Premium men's t-shirts designed for comfort and style.
