# Auth API
## Endpoints
### `GET /api/auth/me`
Check your identity if youre logged in
#### Returns
- 200: There is an active user session -> `{ username: string }`
- 401: No active user session
- 500: Internal server error

### `POST /api/auth/login <- { username: string, password: string }`
Authenticate and create a new user session
#### Returns
- 200: Login successful
- 400: Username or password missing from request body
- 401: Authentication failed
- 403: Already logged in
- 500: Internal server error

### `POST /api/auth/register`
Create a new user and a session for them
#### Returns
- 200: Registration successful
- 400: Username or password missing from request body
- 403: Already logged in
- 409: Username is already taken
- 500: Internal server error

### `POST /api/auth/logout`
Destroy the current user session
#### Returns
- 200: User logged out
- 500: Internal server error
