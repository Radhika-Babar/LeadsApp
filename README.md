# LeadsApp 📋

A React Native mobile app built with **React Native CLI** for managing real estate leads. Features a login screen and a lead management dashboard.

---

## 📱 Screens

### Login Screen
- Email / password login form
- Show/hide password toggle
- Remember me checkbox
- Forgot password link

### Manage Leads Screen
- Searchable list of leads
- Lead cards with status badges (Call Later, In Progress)
- One-tap **Call**, **WhatsApp**, and **View** actions
- View all leads & Multiple assign buttons

---

## 🛠 Tech Stack

- [React Native CLI](https://reactnative.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [@react-navigation/native](https://reactnavigation.org/)
- [@react-navigation/native-stack](https://reactnavigation.org/docs/native-stack-navigator/)

---

## ✅ Prerequisites

Make sure you have the following installed before running the project:

| Tool | Version | Link |
|------|---------|------|
| Node.js | v18 or above | [nodejs.org](https://nodejs.org) |
| JDK | 17 | `winget install Microsoft.OpenJDK.17` |
| Android Studio | Latest | [developer.android.com/studio](https://developer.android.com/studio) |
| React Native CLI | Latest | `npm install -g react-native-cli` |

---

## ⚙️ Environment Setup

### 1. Set ANDROID_HOME
Add this to your **System Environment Variables**:
```
ANDROID_HOME = C:\Users\<your-username>\AppData\Local\Android\Sdk
```

### 2. Add to PATH
```
%ANDROID_HOME%\platform-tools
%ANDROID_HOME%\emulator
%ANDROID_HOME%\tools
%ANDROID_HOME%\tools\bin
```

> Restart your PC after setting environment variables.

---

## 🚀 Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/Radhika-Babar/LeadsApp.git
cd LeadsApp
```

### 2. Install dependencies
```bash
npm install
npm install @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context
```

### 3. Start the Metro bundler
```bash
npm start
```

### 4. Run on Android (in a new terminal)
```bash
npm run android
```

> Make sure your Android Emulator is running or a real device is connected via USB with USB Debugging enabled.

---

## 📁 Project Structure

```
LeadsApp/
├── src/
│   └── screens/
│       ├── LoginScreen.tsx         # Login screen
│       └── ManageLeadsScreen.tsx   # Manage Leads screen
├── App.tsx                         # Root navigation setup
├── android/                        # Android native code
├── ios/                            # iOS native code
├── .gitignore
├── app.json
├── babel.config.js
├── tsconfig.json
└── package.json
```

---

## 📲 Running on a Real Android Phone

1. Go to **Settings → About Phone**
2. Tap **Build Number** 7 times to enable Developer Options
3. Go to **Settings → Developer Options**
4. Enable **USB Debugging**
5. Connect phone via USB and allow the prompt
6. Run:
```bash
npm run android
```

---

## 🐛 Common Issues & Fixes

| Error | Fix |
|-------|-----|
| `ANDROID_HOME not set` | Restart PC after setting env variables |
| `SDK not found` | Check SDK path in Android Studio → SDK Manager |
| `Metro not started` | Run `npm start` first in a separate terminal |
| `Build failed` | Run `cd android && gradlew clean` then retry |
| Emulator slow | Enable Hardware Acceleration in BIOS |

---

## 🔗 GitHub

[github.com/Radhika-Babar/LeadsApp](https://github.com/Radhika-Babar/LeadsApp)

---

## 📄 License

MIT
