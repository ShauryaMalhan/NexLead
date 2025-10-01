# NexLead - Lead Generation Platform

A modern, futuristic lead generation platform built with React.js frontend and Node.js/Express.js backend with PostgreSQL database.

## 🚀 Features

- **Modern UI/UX**: Futuristic cyber-themed design with glassmorphism effects
- **User Authentication**: JWT-based authentication with secure login/register
- **Workspace Management**: Create and manage multiple workspaces
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Updates**: Dynamic data fetching and updates
- **Professional Styling**: Custom CSS with animations and transitions

## 🛠️ Tech Stack

### Frontend

- **React.js** - JavaScript library for building user interfaces
- **React Router DOM** - Client-side routing
- **Custom CSS** - Futuristic cyber theme with animations
- **LocalStorage** - Client-side data persistence

### Backend

- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **PostgreSQL** - Relational database
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-Origin Resource Sharing

## 📁 Project Structure

```text
NexLead/
├── lead_generation_frontend/     # React.js frontend
│   ├── src/
│   │   ├── components/           # React components
│   │   │   ├── common/          # Shared components
│   │   │   ├── services/        # Service components
│   │   │   └── stylesheets/     # CSS files
│   │   ├── App.jsx              # Main app component
│   │   └── main.jsx             # Entry point
│   ├── package.json
│   └── vite.config.js
├── nexlead-backend/              # Node.js backend
│   ├── config/                   # Database configuration
│   ├── database/                 # Database schema
│   ├── middleware/               # Authentication middleware
│   ├── routes/                   # API routes
│   ├── server.js                 # Server entry point
│   └── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- PostgreSQL
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/NexLead.git
   cd NexLead
   ```

2. **Setup Backend**

   ```bash
   cd nexlead-backend
   npm install
   cp .env.example .env
   # Edit .env with your database credentials
   npm run dev
   ```

3. **Setup Frontend**

   ```bash
   cd lead_generation_frontend
   npm install
   npm run dev
   ```

4. **Setup Database**
   - Create a PostgreSQL database
   - Run the SQL schema from `nexlead-backend/database/schema.sql`
   - Update database credentials in `.env` file

### Environment Variables

Create a `.env` file in the `nexlead-backend` directory:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=nexlead
DB_USER=your_username
DB_PASSWORD=your_password
JWT_SECRET=your_jwt_secret
CORS_ORIGIN=http://localhost:5173
```

## 🎨 Design Features

- **Cyber Theme**: Futuristic design with neon colors and glassmorphism
- **Responsive Layout**: Mobile-first design approach
- **Smooth Animations**: CSS transitions and hover effects
- **Professional Typography**: Custom font combinations
- **Interactive Elements**: Hover states and loading animations

## 🔧 API Endpoints

### Authentication

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Workspaces

- `GET /api/workspaces` - Get user workspaces
- `POST /api/workspaces` - Create new workspace
- `DELETE /api/workspaces/:id` - Delete workspace

## 📱 Screenshots

[Add screenshots of your application here]

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

### Shaurya Malhan

- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

## 🙏 Acknowledgments

- React.js community
- Express.js documentation
- PostgreSQL documentation
- All open source contributors

---

⭐ Star this repository if you found it helpful!
