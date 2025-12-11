# Nirman - AI 3D Model Generator

Nirman is a cutting-edge web application that empowers creators to transform text descriptions and 2D images into stunning 3D models using artificial intelligence. Built with a modern React frontend and designed to connect with a powerful FastAPI backend, Nirman simplifies the complex process of 3D modeling into a few clicks.

## 🌟 About the Project

The goal of Nirman is to democratize 3D content creation. Whether you are a game developer, architect, or hobbyist, Nirman allows you to prototype and visualize ideas instantly. By leveraging neural networks, the application takes simple inputs—like a text prompt or a reference image—and generates a downloadable 3D mesh file.

## 🚀 Features

* **Multimodal Input**: Generate 3D models from both text descriptions and uploaded images.
* **AI-Powered Generation**: Utilizes advanced neural networks for high-quality, rapid model creation.
* **Modern UI/UX**: A sleek, responsive interface built with **Framer Motion** for smooth animations and transitions.
* **Real-time Processing**: Visual feedback and loading states while the AI processes your request.
* **Market Research Integration**: specialized parameters to tailor generation based on market research data.

## 🛠️ Tech Stack

**Frontend**
* **React 18**: Core framework for building the user interface.
* **Framer Motion**: For complex animations and gesture interactions.
* **Lucide React**: For consistent and beautiful iconography.
* **Axios**: For handling HTTP requests to the backend.
* **CSS Modules**: Custom styling found in `src/styles`.

**Backend (Integration)**
* The frontend is configured to connect to a **FastAPI** server running at `http://127.0.0.1:8000`.

## 📂 Project Structure

```text
nirman/
├── public/                 # Static assets and manifest
├── src/
│   ├── components/
│   │   ├── Layout.js       # Main layout wrapper
│   │   ├── ProcessForm.js  # Input form for Text/Image
│   │   └── ProcessResults.js # Display for generated 3D models
│   ├── pages/
│   │   ├── Home.js         # Landing page
│   │   └── Process.js      # Main generation interface
│   ├── services/
│   │   └── api.js          # Axios configuration and API endpoints
│   ├── styles/             # Global and component-specific CSS
│   ├── utils/              # Helper functions
│   ├── App.js              # Main Router setup
│   └── index.js            # Entry point
└── package.json            # Dependencies and scripts
