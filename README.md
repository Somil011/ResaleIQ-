
# 🚗 ResaleIQ – AI-Powered Used Car Price Prediction

ResaleIQ is an AI-powered platform designed to predict the resale value of second-hand cars. It helps users estimate a vehicle's market price based on important specifications such as manufacturing year, kilometers driven, fuel type, transmission, ownership history, engine capacity, and other relevant features.

The platform aims to make the used car buying and selling process smarter, easier, and more transparent through machine learning and a modern web interface.

## ✨ Features

- **AI-Based Car Price Prediction** – Predict the estimated resale value of used cars using machine learning.
- **Car Marketplace** – Explore and browse available second-hand cars.
- **Car Details** – View detailed information about vehicles.
- **User Authentication** – Login and registration functionality.
- **Interactive Dashboard** – Access user-related information and platform features.
- **AI Chat Interface** – Chat-based user interaction.
- **Image Upload** – Upload car images through the platform.
- **Booking & Payment Pages** – User interface for car booking and payment workflows.
- **Responsive UI** – Modern and user-friendly interface.

## 🛠️ Tech Stack

### Frontend
- React.js
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

### Backend
- Python
- Flask
- REST API

### Machine Learning
- Scikit-learn
- Pandas
- NumPy
- Machine Learning Models
- Pickle / Joblib Model Persistence

### Tools & Technologies
- Git
- GitHub
- Visual Studio Code
- npm

## 🧠 Machine Learning

ResaleIQ uses machine learning to estimate the resale price of used cars based on their specifications.

### Input Features

- Car Name
- Manufacturing Year
- Kilometers Driven
- Fuel Type
- Seller Type
- Transmission
- Ownership Type
- Mileage
- Engine Capacity
- Maximum Power
- Number of Seats

The trained model is stored as a serialized model file and integrated with the backend for prediction.

## 📂 Project Structure

```text
ResaleIQ/
│
├── backend/
│   ├── app/
│   │   ├── ml_models/
│   │   ├── models/
│   │   ├── schemas/
│   │   └── main.py
│   ├── uploads/
│   ├── requirements.txt
│   └── README.md
│
├── src/
│   ├── app/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── services/
│   │
│   ├── assets/
│   └── styles/
│
├── guidelines/
├── package.json
├── package-lock.json
├── vite.config.ts
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Somil011/ResaleIQ-.git
```

### 2. Navigate to the Project Directory

```bash
cd ResaleIQ-
```

### 3. Install Frontend Dependencies

```bash
npm install
```

### 4. Start the Frontend Development Server

```bash
npm run dev
```

The frontend will run on the local development URL provided by Vite, usually:

```text
http://localhost:5173
```

### 5. Setup Backend

Open a new terminal:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment on Windows:

```bash
venv\Scripts\activate
```

Install backend dependencies:

```bash
pip install -r requirements.txt
```

Start the backend using the appropriate Flask entry point configured in the project.

## 🔮 Future Scope

- Improved car damage and condition analysis.
- More accurate resale price estimation.
- Integration with real-time used car market data.
- Car recommendation system based on user budget.
- Vehicle insurance and challan verification.
- Enhanced AI-based vehicle inspection.
- Deployment to a cloud platform.

## 🎯 Project Objective

The main objective of ResaleIQ is to develop an intelligent and user-friendly platform that helps users estimate used car prices, explore vehicles, and make informed decisions in the second-hand car market.

## 👨‍💻 Developer

**Somil Behal**

B.Tech – Computer Science and Engineering

GitHub: [Somil011](https://github.com/Somil011)

Project Repository: [ResaleIQ](https://github.com/Somil011/ResaleIQ-)

---

⭐ If you find this project interesting, consider giving it a star on GitHub.


  
