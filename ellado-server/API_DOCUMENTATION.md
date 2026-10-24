# Ellado API Documentation

A complete backend API reference for the Ellado Bulldog-Exchange application.

## 1. Overview

- Project: Ellado Web Programming Long Exam
- Base URL: `http://localhost:8000`
- API Routes: `/api` and `/api/v1` are both registered for compatibility
- Authentication: JWT Bearer token
- Roles: `Admin`, `Customer`

## 2. Response Standards

Common HTTP status codes used across the API:

- `200` OK
- `201` Created
- `400` Bad Request / Validation Error
- `401` Unauthorized
- `403` Forbidden
- `404` Not Found
- `500` Internal Server Error

## 3. Authentication

Most protected endpoints require a bearer token in the request header:

```http
Authorization: Bearer <token>
```

### Public endpoints

- User registration: `POST /api/users/register`
- User login: `POST /api/users/login`
- Public product listing: `GET /api/products`
- Public category listing: `GET /api/categories`
- Public review listing: `GET /api/reviews`

## 4. User APIs

### Authentication endpoints

#### Register a new user

- Method: `POST`
- Endpoint: `/api/users/register`
- Access: Public

Request body:

```json
{
  "name": "Jane Cruz",
  "email": "jane@example.com",
  "password": "Password12345",
  "contact_number": "09123456789",
  "role": "Customer"
}
```

#### Login user

- Method: `POST`
- Endpoint: `/api/users/login`
- Access: Public

Request body:

```json
{
  "email": "jane@example.com",
  "password": "Password12345"
}
```

### Admin and profile management

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/users` | Admin | Get all users |
| `GET` | `/api/users/{id}` | Admin | Get user by ID |
| `POST` | `/api/users` | Admin | Create user |
| `POST` | `/api/users/admin` | Admin | Create user as admin |
| `PUT` | `/api/users/{id}` | Authenticated user | Update own profile |
| `PUT` | `/api/users/admin/{id}` | Admin | Admin update user |
| `PATCH` | `/api/users/admin/{id}/status` | Admin | Activate/deactivate user |
| `PUT` | `/api/users/{id}/password` | Authenticated user | Change password |
| `DELETE` | `/api/users/{id}` | Admin | Delete user |

#### Example: Create user

```json
{
  "name": "Test User",
  "email": "testuser@example.com",
  "password": "Password123",
  "contact_number": "09123456789",
  "role": "Customer"
}
```

#### Example: Change password

```json
{
  "currentPassword": "Password123",
  "newPassword": "NewPassword123"
}
```

## 5. Product APIs

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/products` | Public | Get all products |
| `GET` | `/api/products/{id}` | Public | Get product by ID |
| `POST` | `/api/products` | Admin | Create product |
| `POST` | `/api/products/{id}/upload-image` | Admin | Upload product image |
| `PUT` | `/api/products/{id}` | Admin | Update product |
| `DELETE` | `/api/products/{id}` | Admin | Delete product |

### Query parameters for product listing

- `page`: integer
- `limit`: integer
- `category`: string
- `search`: string
- `sort`: string

### Create product example

```json
{
  "product_name": "Test Shoes",
  "product_description": "A pair of test shoes",
  "price": 599,
  "stock": 10,
  "category_id": "65a123456789abcdef123456",
  "availability_status": "Available"
}
```

For image upload, use `multipart/form-data` with a field named `image`.

## 6. Category APIs

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/categories` | Public | Get all categories |
| `GET` | `/api/categories/{id}` | Public | Get category by ID |
| `POST` | `/api/categories` | Public | Create category |
| `PUT` | `/api/categories/{id}` | Public | Update category |
| `DELETE` | `/api/categories/{id}` | Public | Delete category |

### Create category example

```json
{
  "category_name": "Shoes",
  "slug": "shoes",
  "description": "Different types of shoes"
}
```

## 7. Cart APIs

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/cart` | Public | Get all cart items |
| `GET` | `/api/cart/user/{userId}` | Public | Get cart items for a user |
| `GET` | `/api/cart/{id}` | Public | Get a cart item by ID |
| `POST` | `/api/cart` | Public | Add item to cart |
| `PUT` | `/api/cart/{id}` | Public | Update cart item quantity |
| `DELETE` | `/api/cart/{id}` | Public | Remove cart item |

### Add item to cart example

```json
{
  "user_id": "64d9f123abc456def7890",
  "product_id": "64d9f999abc456def7890",
  "quantity": 2
}
```

## 8. Order APIs

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/orders` | Admin | Get all orders |
| `GET` | `/api/orders/my-orders` | Customer | Get current customer orders |
| `GET` | `/api/orders/{id}` | Authenticated user | Get order by ID |
| `POST` | `/api/orders` | Customer | Create new order |
| `PUT` | `/api/orders/{id}` | Admin | Update order status |
| `DELETE` | `/api/orders/{id}` | Admin | Delete order |

### Order status values

- `Pending`
- `Processing`
- `Ready for Claiming`
- `Claimed`
- `Cancelled`

### Create order example

```json
{
  "items": [
    {
      "product_id": "64d9f999abc456def7890",
      "quantity": 1
    }
  ],
  "total_amount": 1198
}
```

### Update order status example

```json
{
  "order_status": "Processing"
}
```

## 9. Review APIs

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/reviews` | Public | Get all reviews |
| `GET` | `/api/reviews/product/{productId}` | Public | Get reviews by product |
| `GET` | `/api/reviews/{id}` | Public | Get review by ID |
| `POST` | `/api/reviews` | Public | Create review |
| `PUT` | `/api/reviews/{id}` | Public | Update review |
| `DELETE` | `/api/reviews/{id}` | Public | Delete review |

### Create review example

```json
{
  "product_id": "64d9f999abc456def7890",
  "user_id": "64d9f123abc456def7890",
  "rating": 5,
  "review_comment": "This product is good and works as expected."
}
```

## 10. Notes

- The application supports both `/api` and `/api/v1` route prefixes for products and users.
- Product creation and update may require multipart upload if sending an image file.
- All protected routes expect a valid bearer token.
- Some routes are restricted by role-based authorization middleware.

## 11. Example Request Template

```http
GET http://localhost:8000/api/products
Authorization: Bearer <token>
Content-Type: application/json
```

## 12. Development Note

To start the server locally:

```bash
cd ellado-server
npm install
npm start
```

The backend will run on port `8000` by default and expose Swagger documentation at:

```text
http://localhost:8000/api-docs
```