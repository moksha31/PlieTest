# 🌟 Plie - Event Management App

> A premium React Native application built for the Plie Technical Assessment, focusing on high-performance state management and immersive UI.

---

## 🚀 Key Highlights

*   **🛡️ Secure Session**: Robust authentication with token-based persistence using Redux & MMKV.
*   **🌍 Event Explorer**: Dynamic discovery of dance events via the Plie API.
*   **❤️ Smart Favourites**: Custom **Composite Key** logic to handle non-unique backend IDs.
*   **🎨 Premium UI**: Edge-to-edge design, custom design tokens, and smooth transitions.
*   **⚡ Ultra Fast**: Zero-latency storage powered by MMKV.

---

## 🛠️ Technology Stack

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **Core** | `React Native 0.85` | Cross-platform framework |
| **Language** | `TypeScript` | Type-safe development |
| **State** | `Redux Toolkit` | Centralized app state |
| **Persistence** | `Redux Persist` | State hydration across restarts |
| **Storage** | `MMKV` | High-performance C++ based storage |
| **Navigation** | `React Navigation 7` | Native-feeling navigation flow |
| **Networking** | `Axios` | API communication with interceptors |
| **Validation** | `Yup` | Schema-based data validation |

---

## 🏗️ Project Architecture

The project follows a modular, scalable architecture designed for maintainability:

### 🧩 Design Patterns
- **VM Hook Pattern**: Business logic is separated into custom hooks (e.g., `useActivityListVM`), keeping components clean.
- **Service Layer**: API endpoints and logic are centralized in `src/services`.
- **Composite Unique Keys**: A custom utility `getEventUniqueId` ensures stable identification of events even with duplicate backend IDs.

### 📁 Folder Structure
```text
src/
├── assets/      # Static resources (images, fonts)
├── components/  # Reusable UI components
├── core/        # Atomic UI elements (Buttons, Inputs)
├── hooks/       # API and UI-specific custom hooks
├── navigation/  # Navigation configuration
├── screens/     # Page-level components
├── services/    # API and external service logic
├── store/       # Redux state management
└── utils/       # Shared helper functions & constants
```

---

## 📦 Getting Started

### 1️⃣ Prerequisites
- Node.js >= 22.11.0
- React Native Development Environment (Android Studio / Xcode)

### 2️⃣ Installation
```bash
# Clone the repository
git clone <repo-url>

# Install dependencies
npm install
```

### 3️⃣ Running the App
| Platform | Command |
| :--- | :--- |
| **Android** | `npm run android` |
| **iOS** | `cd ios && pod install && cd .. && npm run ios` |
| **Metro** | `npm start` |

---

## 🛠️ Troubleshooting

If you encounter issues with Redux state or duplicate items:
- The app uses **Composite Keys** (`event_id` + `event_name` + `date`) to uniquely identify events.
- Ensure your `.env` file points to the correct API base URL.

---
*Developed with ❤️ for the Plie Technical Assessment.*
