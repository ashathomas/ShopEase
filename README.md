# ShopEase - MERN E-Commerce Application (RapidMiner excluded)

A learning project containing a React/Vite frontend and Express/MongoDB backend. It includes registration/login with bcryptjs and JWT, user/admin authorization, product CRUD/search/filter/sort, profile updates, order placement/history, Redux Toolkit cart/auth state, and a validated contact form.

## Requirements
- Node.js 18 or newer
- MongoDB local server or MongoDB Atlas database

## 1. Backend setup
```bash
cd ecommerce-backend
npm install
```
Copy `.env.example` to `.env` and update `MONGO_URI`, `JWT_SECRET`, and `CLIENT_URL`.
```bash
npm run dev
```
Backend runs at `http://localhost:5000`.

## 2. Frontend setup
Open a second terminal:
```bash
cd ecommerce-frontend
npm install
```
Copy `.env.example` to `.env` (default API URL is `http://localhost:5000/api`).
```bash
npm run dev
```
Open the Vite URL, normally `http://localhost:5173`.

## 3. Create an admin user
1. Register a normal account through the website.
2. Open MongoDB Compass or mongosh and select database `ecommerceDB` (or the database name in your MONGO_URI).
3. In the `users` collection, find your account and change its `role` field from `user` to `admin`.
4. Log out and log in again so the new role is included in the JWT and frontend user state.

Example mongosh command (replace the email):
```js
db.users.updateOne({ email: "admin@example.com" }, { $set: { role: "admin" } })
```

## Main API endpoints

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register |
| POST | `/api/auth/login` | Public | Login |
| GET | `/api/auth/me` | User | Validate token/get current user |
| GET | `/api/products` | Public | List + search/filter/sort |
| GET | `/api/products/:id` | Public | Product details |
| POST | `/api/products` | Admin | Create product |
| PUT | `/api/products/:id` | Admin | Update product |
| DELETE | `/api/products/:id` | Admin | Delete product |
| GET | `/api/users/profile` | User | Get profile |
| PUT | `/api/users/profile` | User | Update profile |
| POST | `/api/orders` | User | Place order |
| GET | `/api/orders/my` | User | My orders |
| GET | `/api/orders` | Admin | All orders |
| PATCH | `/api/orders/:id/status` | Admin | Update order status |
| POST | `/api/contact` | Public | Contact form submission |

Product query examples:
- `/api/products?search=phone`
- `/api/products?category=Electronics`
- `/api/products?minPrice=100&maxPrice=1000`
- `/api/products?sort=price-asc`

## Notes / production improvements
- RapidMiner is intentionally not included, as requested. The recommendation-system marks may therefore not be awarded.
- The contact endpoint validates and acknowledges the message but does not send email. Connect an email provider for real delivery.
- The cart is held in Redux memory; add Redux Persist or server-side carts if persistence across refreshes is required.
- For production, use HTTPS, a strong unique JWT secret, secure rate limiting, request validation, payment gateway integration, transactional stock/order handling, and a proper admin creation process. Never expose backend secrets in frontend environment variables.
- For deployment, set `VITE_API_URL` in the frontend host to the deployed backend `/api` URL. Set backend `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` (exact frontend origin), and `NODE_ENV=production` in the backend host.
