# Roomora - Airbnb Clone

A full-stack web application built with Node.js and Express that replicates the core features of Airbnb. Users can list properties, browse listings, leave reviews, and manage their accounts.

## Features

- **User Authentication** - Sign up, login, and session management with Passport.js
- **Listings Management** - Create, read, update, and delete property listings
- **Reviews System** - Users can leave reviews and ratings on listings
- **Responsive Design** - Mobile-friendly UI with modern styling
- **Form Validation** - Client-side and server-side validation
- **Error Handling** - Custom error pages and error handling middleware
- **Flash Messages** - User feedback with flash notifications

## Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **Passport.js** - Authentication middleware
- **Express Session** - Session management
- **Connect Flash** - Flash message middleware

### Frontend
- **EJS** - Templating engine
- **CSS** - Custom styling
- **JavaScript** - Client-side interactivity

## Project Structure

```
├── app.js                 # Main application entry point
├── middlewares.js         # Custom middleware setup
├── schema.js              # Data validation schemas
├── package.json           # Project dependencies
│
├── controllers/           # Business logic
│   ├── listing.js
│   ├── review.js
│   └── user.js
│
├── models/                # Database models
│   ├── listing.js
│   ├── review.js
│   └── user.js
│
├── routes/                # API routes
│   ├── listings.js
│   ├── reviews.js
│   └── users.js
│
├── views/                 # EJS templates
│   ├── layouts/
│   ├── includes/
│   ├── listings/
│   └── users/
│
├── public/                # Static assets
│   ├── css/
│   └── js/
│
├── utils/                 # Utility functions
│   ├── ExpressError.js
│   └── wrapAsync.js
│
└── init/                  # Database initialization
    └── data.js
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd project-folder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```
   MONGODB_URL=your_mongodb_connection_string
   SESSION_SECRET=your_session_secret
   ```

4. **Start the server**
   ```bash
   npm start
   ```

5. **Access the application**
   Open your browser and go to `http://localhost:8080`

## Usage

### Creating a Listing
1. Sign up or login to your account
2. Navigate to "Create Listing"
3. Fill in property details and upload images
4. Click "Submit" to create your listing

### Browsing Listings
1. Browse all available listings on the homepage
2. Click on a listing to view details
3. Leave a review and rating if you're logged in

### Managing Your Profile
1. View your listings from your profile
2. Edit or delete your listings
3. View reviews on your properties

## API Endpoints

### Listings
- `GET /listings` - Get all listings
- `GET /listings/:id` - Get listing details
- `POST /listings` - Create new listing (authenticated)
- `PUT /listings/:id` - Update listing (owner only)
- `DELETE /listings/:id` - Delete listing (owner only)

### Reviews
- `POST /listings/:id/reviews` - Create review (authenticated)
- `DELETE /listings/:id/reviews/:reviewId` - Delete review (author only)

### Users
- `GET /signup` - Signup page
- `POST /signup` - Register new user
- `GET /login` - Login page
- `POST /login` - User login
- `GET /logout` - User logout

## Environment Variables

```
MONGODB_URL    - MongoDB connection string
SESSION_SECRET - Secret key for session encryption
PORT           - Server port (default: 8080)
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the MIT License.

## Contact

For questions or support, please reach out to the project maintainer.

---

**Happy coding! 🚀**
