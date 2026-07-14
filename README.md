# 🌿 EcoLife Blog

A single-page, scrolling blog about climate change, recycling, sustainable
living, gardening, and wildlife protection — built with **React (Vite)**,
plain **CSS**, a **Flask** backend, and a **MySQL** database.

Each section has a large image, blog content, a working **like button**,
and a **comment box** where visitors can read and post comments. Likes and
comments are stored in MySQL through a small Flask REST API.

---

## 🗂 Project Structure

```
EcoLife-Blog/
├── backend/
│   ├── app.py            # Flask app + API routes
│   ├── db.py              # MySQL connection helper
│   ├── schema.sql         # Database + tables
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/api.js
│   │   ├── assets/images/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── BlogSection.jsx
│   │   │   ├── CommentSection.jsx
│   │   │   └── Footer.jsx
│   │   ├── data/blogs.js
│   │   ├── styles/
│   │   │   ├── App.css
│   │   │   ├── Components.css
│   │   │   └── Animations.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── README.md   (this file)
```

---

## ✅ Requirements

Install these first if you don't already have them:

- [Node.js](https://nodejs.org/) v18 or newer (includes `npm`)
- [Python](https://www.python.org/) 3.9 or newer
- [MySQL Server](https://dev.mysql.com/downloads/mysql/) (or MySQL Workbench)
- [VS Code](https://code.visualstudio.com/) (recommended)

---

## 1️⃣ Set up the database (MySQL)

1. Open a terminal (or MySQL Workbench) and log in:
   ```bash
   mysql -u root -p
   ```
2. Run the schema file to create the database and tables:
   ```bash
   mysql -u root -p < backend/schema.sql
   ```
   This creates a database called `ecolife_blog` with two tables
   (`likes` and `comments`) and seeds starting data.

---

## 2️⃣ Set up the backend (Flask)

Open a terminal **in VS Code** at the project root:

```bash
cd backend

# Create a virtual environment (recommended)
python -m venv venv

# Activate it:
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create your .env file from the example
# Windows (PowerShell):
copy .env.example .env
# Mac/Linux:
cp .env.example .env
```

Now open `backend/.env` and fill in your real MySQL password:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=ecolife_blog
DB_PORT=3306
```

Start the Flask server:

```bash
python app.py
```

You should see it running at **http://127.0.0.1:5000**.
Test it by visiting http://127.0.0.1:5000/api/health in your browser —
you should see `{"status": "ok", ...}`.

**Keep this terminal running.**

---

## 3️⃣ Set up the frontend (React + Vite)

Open a **second terminal** in VS Code:

```bash
cd frontend
npm install
npm run dev
```

Vite will start the dev server and open your browser automatically at:

**http://localhost:5173**

If it doesn't open automatically, just visit that URL yourself.

---

## 🚀 You're done!

You should now see the EcoLife Blog homepage with a sticky navbar,
hero section, five blog sections (Climate, Recycling, Sustainable Living,
Gardening, Wildlife), like buttons, and comment forms — all connected to
your MySQL database through Flask.

Try:
- Clicking a nav link → smooth scrolls to that section
- Clicking a like button → count increases and saves to the database
- Adding a comment → saves it and shows it in the list instantly

---

## 🛠 Troubleshooting

**"Failed to fetch" errors in the browser / likes show 0:**
Make sure the Flask backend (`python app.py`) is running on port 5000
*before* you load the React app.

**MySQL connection errors:**
Double check `backend/.env` has the correct username/password, and that
your MySQL server is running.

**CORS errors in the browser console:**
The backend already has `flask-cors` enabled for all origins — make sure
you're running the actual `app.py` (not an old cached version) and that
you restarted it after any changes.

**Port already in use:**
- Flask (5000): stop any other process using that port, or change
  `app.run(debug=True, port=5000)` in `app.py` to a different port (and
  update `BASE_URL` in `frontend/src/api/api.js` to match).
- Vite (5173): Vite will automatically offer the next free port if 5173
  is taken.

---

## 🎨 Customizing

- **Colors:** edit the CSS variables at the top of
  `frontend/src/styles/App.css` (`--color-primary`, etc.)
- **Blog text/images:** edit `frontend/src/data/blogs.js`
- **Local images:** see `frontend/src/assets/images/README.txt`

---

Made as a beginner-friendly full-stack learning project. Happy coding! 🌍
