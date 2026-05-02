# 🌿 CropGuard AI — Smart Crop Disease Detection

AI-powered web application that identifies plant diseases from leaf photos, providing instant diagnosis, treatment recommendations, and outbreak mapping.

![CropGuard AI](https://img.shields.io/badge/AI-Powered-10b981?style=for-the-badge) ![Diseases](https://img.shields.io/badge/38%2B-Diseases-f59e0b?style=for-the-badge) ![Crops](https://img.shields.io/badge/11-Crop%20Species-34d399?style=for-the-badge)

## ✨ Features

- **🔬 Disease Scanner** — Upload or capture leaf photos for instant AI analysis
- **📚 Disease Library** — Browse 38+ diseases across 11 crops with treatments
- **🗺️ Outbreak Map** — Geo-tagged disease reports on an interactive dark map
- **📋 Diagnosis History** — Track past scans with CSV export
- **📱 Responsive** — Works on desktop and mobile devices
- **🌙 Dark Mode** — Premium glassmorphism design with emerald accents

## 🚀 Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/Aman7688/crop_disease_detection.git
   cd crop_disease_detection
   ```

2. Start a local server:
   ```bash
   python -m http.server 8888
   ```

3. Open `http://localhost:8888` in your browser.

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| HTML5 | Structure & semantics |
| CSS3 | Dark mode, glassmorphism, animations |
| JavaScript (ES6+) | Application logic |
| Leaflet.js | Interactive outbreak mapping |
| TensorFlow.js ready | AI model integration |

## 📁 Project Structure

```
├── index.html           # Single-page application
├── css/styles.css       # Design system & components
├── js/
│   ├── disease-db.js    # 38 disease database + classification
│   ├── app.js           # Navigation, animations, library
│   ├── scanner.js       # Image upload, camera, AI inference
│   ├── map.js           # Leaflet.js outbreak visualization
│   └── history.js       # LocalStorage persistence & export
```

## 🌾 Supported Crops

Tomato · Potato · Corn · Apple · Grape · Pepper · Wheat · Rice · Strawberry · Cherry · Citrus

## 📊 Disease Classification

Currently uses color-based image analysis. To upgrade with a real CNN model:
1. Train on the [PlantVillage dataset](https://www.kaggle.com/datasets/emmarex/plantdisease)
2. Convert to TensorFlow.js format
3. Replace the `classifyFromImageData()` function in `scanner.js`

## 👤 Author

**Aman Yadav** — [amanyadav22771@gmail.com](mailto:amanyadav22771@gmail.com)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
