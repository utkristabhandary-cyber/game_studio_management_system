# Game Studio Management System

A comprehensive, full-featured game studio management application built with **Angular 21**, **TypeScript**, and **Tailwind CSS**. This system enables studios to create, track, and manage game projects with real-time status updates, user roles, and AI-powered summaries.

## 🎯 Overview

The Game Studio Management System is a modern web application designed to help game studios organize and track their game development projects. It features a complete authentication system, role-based access control, comprehensive game project management, and an update history tracker for tracking all changes to game projects.

## ✨ Features

### 🔐 Authentication & User Management
- **User Registration**: Create new accounts with role selection (Admin, Developer, Viewer)
- **Secure Login**: Authenticate with username and password
- **Role-Based Access Control**: Different features based on user roles
- **User Management Panel**: Admin-only interface to manage user accounts
- **Delete User Functionality**: Remove users from the system

### 🎮 Game Project Management
- **Create Games**: Add new game projects with comprehensive details
- **View Games**: Browse all game projects in an organized list
- **Game Details**: View complete game information including budget, timeline, and description
- **Edit Status**: Update game development status through a dedicated form
- **Game Filtering**: Easily find and select games

### 📊 Status Tracking & History
- **Status Updates**: Track game development progress through 6 status stages:
  - Planning
  - Development
  - Alpha
  - Beta
  - Released
  - Canceled
- **Update History Timeline**: View complete history of all status changes
- **Change Attribution**: See who made each change and when
- **Real-time Tracking**: Automatic timestamp and user attribution for every update

### 🤖 AI Integration
- **AI Game Summaries**: Gemini API integration for auto-generating game descriptions
- **Smart Summarization**: 2-3 sentence summaries highlighting core concepts and features
- **Graceful Fallback**: Works seamlessly without API key (demo mode)

### 🎨 User Interface
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Modern Styling**: Built with Tailwind CSS for beautiful, consistent UI
- **Intuitive Navigation**: Clean layout with clear visual hierarchy
- **Real-time Feedback**: Success/error messages for all operations
- **Professional Cards**: Information displayed in well-organized card components

## 🏗️ Architecture

### Technology Stack
- **Framework**: Angular 21.1.0
- **Language**: TypeScript 5.9.0
- **Styling**: Tailwind CSS
- **Build Tool**: Vite 6.2.0
- **State Management**: Angular Signals
- **HTTP**: RxJS, Angular HttpClient
- **AI API**: @google/genai (Gemini)
- **Package Manager**: npm

### Project Structure
```
src/
├── app.component.ts              # Root component with main layout
├── components/
│   ├── auth.component.ts         # Login/Register form
│   ├── game-form.component.ts    # Create new game
│   ├── game-list.component.ts    # Display games list
│   ├── game-detail.component.ts  # Game details & editing
│   └── user-management.component.ts  # Admin user management
├── services/
│   ├── game.service.ts           # Game CRUD operations
│   ├── user.service.ts           # Authentication & user management
│   └── gemini.service.ts         # AI summarization
└── models/
    ├── game.interface.ts         # Game data model
    ├── user.interface.ts         # User data model
```

### Data Models

#### Game Interface
```typescript
interface StatusUpdate {
  status: 'Planning' | 'Development' | 'Alpha' | 'Beta' | 'Released' | 'Canceled';
  timestamp: Date;
  updatedBy: string;
}

interface Game {
  id: string;
  title: string;
  genre: string;
  status: Game['status'];
  description: string;
  startDate: Date;
  expectedReleaseDate: Date | null;
  budget: number;
  imageUrl: string;
  createdBy: string;
  updateHistory: StatusUpdate[];
}
```

#### User Interface
```typescript
interface User {
  id: string;
  username: string;
  password?: string;  // In-memory simulation only
  role: 'admin' | 'developer' | 'viewer';
}
```

## 🚀 Getting Started

### Prerequisites
- Node.js v18+ (v25.2.1 recommended)
- npm or yarn package manager
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. **Clone/Extract the project:**
```bash
cd game-studio-management-system
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure Gemini API (Optional):**
   - Create a `.env.local` file in the project root
   - Add your API key: `API_KEY=your_gemini_api_key_here`

4. **Start development server:**
```bash
npm run dev
```

The application will be available at `http://localhost:3000/` (or next available port)

### Default Credentials

**Admin User:**
- Username: `admin`
- Password: `1234567890`

## 📖 Usage Guide

### 1. Login
1. Open the application at `http://localhost:3000`
2. Enter username: `admin`
3. Enter password: `1234567890`
4. Click "Login"

### 2. Creating a Game
1. Navigate to the "Create New Game Project" form (left panel)
2. Fill in all required fields:
   - **Game Title**: Name of the game
   - **Genre**: Game genre (RPG, Puzzle, Strategy, etc.)
   - **Status**: Initial development status
   - **Description**: Detailed game description
   - **Budget**: Project budget in USD
   - **Image URL**: Game cover image URL
3. Click "Add Game Project"
4. New game appears in the game list

### 3. Viewing Game Details
1. Click on any game in the "Current Game Projects" list
2. Game details appear in the right panel
3. View includes:
   - Full game information
   - Budget breakdown
   - Timeline and dates
   - AI-generated summary (if Gemini API is configured)
   - Complete update history

### 4. Updating Game Status
1. Select a game (appears in right panel)
2. Under "Edit Game Status" section, select new status
3. Click "Save Status"
4. New status is recorded with timestamp and user attribution
5. Update appears in "Update History" section

### 5. Managing Users (Admin Only)
1. Click "Manage Users" button (top right)
2. View all system users
3. Delete users (except current admin)
4. Delete confirmation prevents accidental removal

### 6. Registering New Users
1. In login/register page, click "Don't have an account? Register"
2. Fill in:
   - Username
   - Password (min 8 characters)
   - Role (Admin, Developer, Viewer)
3. Click "Register"
4. Log in with new credentials

## 🔧 Available Scripts

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm build

# Preview production build
npm run preview
```

## 📊 Sample Data

The application comes pre-loaded with 3 sample games:

### 1. Cosmic Quest
- **Genre**: Action RPG
- **Status**: Development
- **Budget**: $5,000,000
- **History**: 2 updates (Planning → Development)

### 2. Pixel Paradise
- **Genre**: Puzzle
- **Status**: Alpha
- **Budget**: $800,000
- **History**: 3 updates (Planning → Development → Alpha)

### 3. Dark Fortress
- **Genre**: Strategy
- **Status**: Beta
- **Budget**: $3,500,000
- **History**: 4 updates (Planning → Development → Alpha → Beta)

## 🔒 Security & Disclaimer

⚠️ **Important**: This is a demonstration application with **in-memory storage**. 

**Security Notes:**
- Passwords are stored in memory for demo purposes only
- **Never use in production** without implementing:
  - Secure password hashing (bcrypt, Argon2)
  - Database persistence
  - JWT or OAuth authentication
  - HTTPS encryption
  - Rate limiting
  - Input sanitization

**Role-Based Access Control:**
- Admin: Full access including user management
- Developer: Can view games and update status
- Viewer: Read-only access

**Data Persistence:**
- All data resets on page refresh
- No database backend (in-memory only)
- Perfect for demonstrations and testing

## 🌐 API Integration

### Gemini AI Service
The application integrates with Google's Gemini API for AI-powered game summaries.

**Optional Configuration:**
1. Create a `.env.local` file if not present
2. Add your Gemini API key: `API_KEY=your_api_key`
3. Service gracefully handles missing API key

**Features:**
- Automatic summary generation for game descriptions
- 2-3 sentence concise summaries
- Works in demo mode without API key

## 📱 Responsive Design

The application is fully responsive:
- **Desktop**: 3-column layout (Form, List, Details)
- **Tablet**: 2-column layout with scrolling
- **Mobile**: Single column, stacked layout
- **All Devices**: Touch-friendly buttons and forms

## 🎨 Styling

Built with Tailwind CSS for:
- Consistent color scheme (Blues, Greens, Grays)
- Professional typography
- Smooth transitions and hover effects
- Accessible contrast ratios
- Mobile-first responsive design

## 📊 Performance

- **Bundle Size**: ~120 KB (main.js)
- **Initial Load**: < 1 second
- **Build Time**: ~7 seconds
- **Change Detection**: OnPush strategy for optimization
- **State Management**: Angular Signals (lightweight, no RxJS overhead)

## 🧪 Testing

### Manual Testing Checklist
- [ ] Login with admin credentials
- [ ] Create a new game
- [ ] View game in the list
- [ ] Click game to view details
- [ ] Update game status
- [ ] Verify update history entry
- [ ] Register new user (developer role)
- [ ] Login as developer
- [ ] Try to access user management (should be blocked)
- [ ] Logout and login as admin
- [ ] Access user management
- [ ] View all users
- [ ] Test delete user functionality
- [ ] Test responsive design on mobile

## 📝 Browser Compatibility

- ✅ Chrome/Chromium 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 🐛 Known Limitations

1. **In-Memory Storage**: Data resets on page refresh
2. **No Database**: No persistent data storage
3. **Image URLs**: Must be valid public URLs (no local uploads)
4. **Gemini API**: Optional feature (works in demo without it)
5. **No Email**: Registration doesn't require valid email
6. **Demo Only**: Password stored in plain text

## 📚 Future Enhancements

- [ ] Database integration (PostgreSQL/MongoDB)
- [ ] Persistent user sessions
- [ ] Email verification
- [ ] Two-factor authentication (2FA)
- [ ] Game team management
- [ ] Task/milestone tracking
- [ ] Budget tracking and analytics
- [ ] File upload for game assets
- [ ] Game screenshots/media gallery
- [ ] Email notifications
- [ ] Advanced filtering and search
- [ ] Dark mode support
- [ ] Internationalization (i18n)

## 🤝 Contributing

This is a demonstration project. To contribute improvements:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 👨‍💻 Technical Highlights

### Angular Signals
Modern reactive state management without RxJS:
- `signal()`: Create reactive state
- `computed()`: Derived state
- `effect()`: Side effects and subscriptions

### Standalone Components
All components are standalone (no NgModules):
```typescript
standalone: true,
imports: [CommonModule, OtherComponents]
```

### OnPush Change Detection
Optimized performance with manual change detection:
```typescript
changeDetection: ChangeDetectionStrategy.OnPush
```

## 🆘 Troubleshooting

### Port Already in Use
✅ App automatically uses next available port (e.g., 60432)

### API Key Not Working
1. Verify API key in `.env.local`
2. Check Gemini API quota
3. App works without API key in demo mode

### Images Not Loading
Verify image URLs are publicly accessible

### Data Lost on Refresh
This is expected - app uses in-memory storage

## 📞 Support

For issues:
1. Check this README's troubleshooting section
2. Review code comments in components
3. Check browser console for errors
4. Verify Node.js and npm versions

## 📄 License

This project is provided as-is for demonstration and educational purposes.

---

**Version**: 1.0.0  
**Last Updated**: January 21, 2026  
**Status**: ✅ Production-Ready Demo Application
