# Content Creator Hub - Interactive Product Documentation

A modern, well-structured Vue 3 application for the Content Creator Hub development team documentation.

## 🚀 Tech Stack

- **Framework**: Vue 3 with Composition API
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: Vue Router
- **Icons**: Font Awesome 6

## 📁 Project Structure

```
vue-docs-app/
├── src/
│   ├── assets/
│   │   └── main.css              # Global styles with Tailwind directives
│   ├── components/
│   │   ├── layout/
│   │   │   ├── MainLayout.vue    # Main layout wrapper
│   │   │   └── SideNavigation.vue # Left sidebar navigation
│   │   └── ui/
│   │       ├── SectionCard.vue   # Reusable section wrapper
│   │       └── UploadZone.vue    # File upload component
│   ├── composables/
│   │   ├── useStateMachine.ts    # State machine logic composable
│   │   └── useFileUpload.ts      # File upload handling composable
│   ├── views/
│   │   ├── OverviewView.vue      # Product overview
│   │   ├── StateMachineView.vue  # Interactive state machine
│   │   ├── TrainingTestView.vue  # Training & test system
│   │   ├── TaskTemplatesView.vue # Task templates
│   │   ├── DataStructureView.vue # Data models
│   │   ├── PermissionsView.vue   # Role permissions
│   │   ├── ApiDesignView.vue     # API documentation
│   │   ├── NavigationView.vue    # Navigation flow
│   │   ├── MessagesView.vue      # Message types
│   │   ├── InterfacesView.vue    # UI components
│   │   ├── AdminRoleView.vue     # Admin capabilities
│   │   ├── ModRoleView.vue       # Moderator capabilities
│   │   └── CreatorRolesView.vue  # Creator roles
│   ├── router/
│   │   └── index.ts              # Vue Router configuration
│   ├── App.vue                   # Root component
│   └── main.ts                   # Application entry point
├── index.html                    # HTML template
├── tailwind.config.js            # Tailwind configuration
├── postcss.config.js             # PostCSS configuration
├── tsconfig.json                 # TypeScript configuration
├── vite.config.ts                # Vite configuration
└── package.json                  # Dependencies

```

## 🛠️ Installation

```bash
# Install dependencies
npm install
```

## 🏃 Development

```bash
# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

## 📦 Build

```bash
# Build for production
npm run build
```

## 🎨 Features

### Core Features
- **Left-frame Navigation**: Organized sections with active state highlighting
- **Interactive State Machine**: Visual FSM with clickable states and transitions
- **Training & Test System**: Comprehensive upload capabilities with retry logic
- **Task Templates**: Standardized task creation with reusable templates
- **Role Permissions**: Detailed permission matrix for all user roles

### Data & Architecture
- **Data Models**: Complete Task and User models with specifications
- **API Design**: REST APIs and automation endpoints
- **Content Types**: Support for videos, images, audio, and documents

### User Interface
- **Navigation Flow**: Complete user journey and sitemap
- **Message Types**: Communication system with various message categories
- **UI Components**: Reusable interface designs and examples

### User Roles
- **Admin**: Full system control and user management
- **Moderator**: Channel management and task evaluation
- **Creator**: Basic task completion capabilities
- **Super Creator**: Enhanced permissions and peer review

## 🎯 Key Improvements Over Original

1. **Modular Architecture**: Code split into logical components and views
2. **Type Safety**: Full TypeScript support for better development experience
3. **Reusability**: Composables for shared logic (state machine, file upload)
4. **Maintainability**: Clear separation of concerns with organized folder structure
5. **Performance**: Vite for fast development and optimized production builds
6. **Scalability**: Easy to add new features or modify existing ones

## 📝 Documentation Sections

1. **Product Overview**: Core features and key differences
2. **State Machine**: Interactive FSM visualization for tasks and attempts
3. **Training & Test System**: Flexible components with upload capabilities
4. **Task Templates**: Template system for standardized task creation
5. **Data Structure**: Task and user models with content type specifications
6. **Role Permissions**: Comprehensive permission matrix
7. **API Design**: REST APIs and automation endpoints
8. **Navigation Flow**: User journey and sitemap
9. **Message Types**: Communication system design
10. **UI Components**: Interface designs and examples
11. **User Roles**: Detailed capabilities for Admin, Moderator, and Creators

## 🤝 Contributing

1. Create a new branch for your feature
2. Make your changes in the appropriate files
3. Test your changes locally
4. Submit a pull request for review

## 📄 License

This project is part of the Content Creator Hub internal documentation.