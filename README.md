Product Management Dashboard (Frontend Assignment)

A responsive Product Management Dashboard built using React.js.
This application allows users to add, edit, search, view, and paginate products with a clean and professional UI — no backend required.

📌 Features
✅ Product Listing

Display products in:

Table View

Card View

Toggle seamlessly between views

🔍 Search

Real-time search by product name

500ms debounce for optimized performance

➕ Add & ✏ Edit Product

Product form fields:

Name (required)

Price (number, required)

Category (required)

Stock (number)

Description (optional)

Inline validation with error messages

Toast notifications for success & errors

Edit button auto-scrolls to form

📄 Pagination

Client-side pagination

Clean UI with active/inactive states

🎨 UI & UX

Fixed navbar

Split screen layout:

Left → Image

Right → Form

Fully responsive (desktop & mobile)

Professional color palette

Smooth scrolling behavior

🧠 Data Handling

Product data stored in memory only

No backend or API integration

🛠 Tech Stack
Technology	Usage
React.js	UI Framework
Vite	Build Tool
CSS	Styling
React Toastify	Notifications
📁 Folder Structure
product-management-dashboard/
│
├── public/
│
├── src/
│   ├── assets/
│   │   └── product.png
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── ProductForm.jsx
│   │   ├── ProductTable.jsx
│   │   ├── ProductCard.jsx
│   │   └── Pagination.jsx
│   │
│   ├── styles/
│   │   ├── global.css
│   │   ├── navbar.css
│   │   ├── form.css
│   │   └── product.css
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── vite.config.js
└── README.md

⚙️ Installation & Setup
1️⃣ Clone the Repository
git clone https://github.com/your-username/product-management-dashboard.git
cd product-management-dashboard

2️⃣ Install Dependencies
npm install

3️⃣ Start the Development Server
npm run dev

4️⃣ Open in Browser
http://localhost:5173
