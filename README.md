# 📰 News App (Class-Based React)

A React-based web application that fetches and displays the latest news headlines from various sources.  
This project is built using **Class-Based React Components**, styled with **Bootstrap/CSS**, and powered by a news API to provide users with an easy-to-use interface to stay updated with current affairs.  

---

## 🚀 Features  
- Browse top headlines across multiple categories  
- Infinite scrolling for seamless browsing  
- Responsive design for mobile and desktop  
- Dynamic page titles using React props  
- Loading spinner for better user experience  

---

## 🛠️ Tech Stack  
- ⚛️ **React.js (Class-Based Components)**  
- 🌐 **News API**  
- 🎨 **Bootstrap / CSS**  

---

## 📂 Project Structure  

```
REACT_CLASS_BASED_NEWSAPP/
│
├── News_App_UI_ScreenShot/      # Screenshots of the project
├── node_modules/                 # Installed dependencies
├── public/                       # Public assets
│   ├── favicon.ico
│   ├── index.html
│   ├── logo192.png
│   ├── logo512.png
│   ├── manifest.json
│   └── robots.txt
│
├── src/                          # Source code
│   ├── components/               # Reusable React class-based components
│   │   ├── loading.gif
│   │   ├── NavBar.js
│   │   ├── News.js
│   │   ├── NewsItems.js
│   │   └── Spinner.js
│   │
│   ├── App.css
│   ├── App.js                    # Main App component (Class-based)
│   ├── App.test.js
│   ├── index.css
│   ├── index.js                  # Entry point
│   ├── logo.svg
│   ├── reportWebVitals.js
│   └── setupTests.js
│
├── .env.local                    # Environment variables (API keys, etc.)
├── .gitignore
├── package-lock.json
├── package.json
├── README.md
└── SampleOutput.json             # Sample API response/output
```

---

## ⚡ Installation & Setup  

1. Clone the repository  
   ```bash
   git clone https://github.com/your-username/News-App-ClassBased.git
   cd News-App-ClassBased
   ```

2. Install dependencies  
   ```bash
   npm install
   ```

3. Start the development server  
   ```bash
   npm start
   ```

4. Create a `.env.local` file in the project root and add your API key:  
   ```bash
   REACT_APP_NEWS_API_KEY=your_api_key_here
   ```

---

## 📸 Screenshots  

👉 (Add screenshots from `News_App_UI_ScreenShot/` here)  

Example:  
![News App UI](News_App_UI_ScreenShot/your_screenshot.png)  

---

## 📜 License  
This project is licensed under the **MIT License**.  
