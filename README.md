<p align="center">
<img src="public/guptas-logo.gif" alt="Guptas Real Estate & Properties" width="460" />
</p>

<div align="center">

R E A L E S T A T E & P R O P E R T I E S
🏡 Building Legacies. Creating Homes. 🏡

A premium, traditional-luxury real estate website — fast, responsive and fully front-end.

Browse Properties • Filter & Sort • Save Favourites • View Galleries • Send Enquiries • Instant Email Alerts

![Live Demo](https://img.shields.io/badge/🌐_LIVE_DEMO-Visit_Website-0f3d2e?style=for-the-badge&logo=vercel&logoColor=C6A664)

![Docker Pulls](https://img.shields.io/docker/pulls/anuj789/guptas-realestate?style=for-the-badge&logo=docker&logoColor=white&label=Docker%20Pulls) ![Docker Image](https://img.shields.io/badge/Docker-Available-2496ED?style=for-the-badge&logo=docker&logoColor=white)

!React !Vite !Tailwind CSS !React Router

!Framer Motion !Swiper !React Hook Form !Docker !Vercel

</div>

🌐 Live Project
🏡 Guptas Real Estate — Website

👉 https://guptasrealestates.vercel.app/

📬 Email Delivery — Powered by MyMail

👉 https://mymail-alpha.vercel.app/

The contact form sends enquiries through MyMail, an email infrastructure SaaS built by the same developer.
🐳 Docker Hub — Container Image

👉 https://hub.docker.com/r/anuj789/guptas-realestate

Pull the latest Docker image:

bash
docker pull anuj789/guptas-realestate:latest

🧊 3D Website Overview
text
                     ╔═══════════════════════════════╗
                     ║      🏡  GUPTAS  REAL ESTATE  ║
                     ║   Building Legacies. Creating ║
                     ║            Homes.             ║
                     ╚═══════════════╤═══════════════╝
                                     │
              ┌──────────────────────┼──────────────────────┐
              │                      │                      │
              ▼                      ▼                      ▼
      ┌──────────────┐       ┌──────────────┐       ┌──────────────┐
      │ 🏠 Properties │       │ 🏢 Company   │       │ 📞 Contact   │
      └──────┬───────┘       └──────┬───────┘       └──────┬───────┘
             │                      │                      │
             ▼                      ▼                      ▼
      ┌──────────────┐       ┌──────────────┐       ┌──────────────┐
      │ Search       │       │ About Us     │       │ Enquiry Form │
      │ Filter       │       │ Services     │       │ Validation   │
      │ Sort         │       │ Our Projects │       │ MyMail API   │
      │ Favourites   │       │ Founder Note │       │ Email Alert  │
      └──────┬───────┘       └──────────────┘       └──────┬───────┘
             │                                             │
             ▼                                             ▼
      ┌──────────────┐                              ┌──────────────┐
      │ Property     │ ───── Enquire about home ──► │ 📬 Owner     │
      │ Details Page │                              │    Inbox     │
      └──────────────┘                              └──────────────┘

The site is a front-end application. There is no custom application database. Favourites live in the browser's localStorage, and emails are delivered by the MyMail API.
✨ What is Guptas Real Estate?

Guptas Real Estate & Properties is a premium real estate website designed to showcase residential and commercial properties with a calm, elegant and trustworthy browsing experience.

At Guptas Real Estate, we believe that finding the right property is more than just a transaction — it's about finding a place to build your future.

Founder & Owner: Anuj Gupta

Core Flow
text
👤 Visitor
   ↓
🏠 Browse Properties
   ↓
🔍 Search / Filter / Sort
   ↓
❤️ Save Favourites
   ↓
🖼️ Open Property Details
   ↓
📝 Fill Enquiry Form
   ↓
✅ Form Validation
   ↓
📡 MyMail API
   ↓
📬 Owner Receives Email

🎯 Project Vision

To give property seekers a trustworthy, transparent and beautiful way to discover homes and commercial spaces — while giving the business owner an instant, hassle-free way to receive and respond to enquiries.

Designed For
🏡 Home buyers
🏢 Commercial property seekers
💼 Investors
🌍 NRI and relocating clients
👨‍💼 Real estate business owners
⭐ Core Features
🏠 Property Showcase
Property cards with image, type, status, location, price, beds, baths and area
Featured collection on the home page
Hero slider with smooth fade transitions
Property types: Villa, Estate, Penthouse, Bungalow, Apartment, Farmhouse, Commercial
Status labels: For Sale and For Lease
🔍 Smart Search & Filter
Search by property name or location
Filter by property type
Sort by price: low to high or high to low
Live result count
Friendly empty state when nothing matches
🖼️ Property Details
Full-width image gallery slider
Key facts: bedrooms, bathrooms, area, type
Detailed description
Amenities checklist
Private-viewing call-to-action
Property-specific enquiry form
"You may also like" suggestions
❤️ Favourites
Save or remove properties with one tap
Saved count shown live in the navbar
Persists after refresh using localStorage
📬 Contact & Enquiry System
Validated form: name, phone, email, message
Loading spinner while sending
Clear success and error states
Property name automatically added to the message
Branded HTML email delivered through MyMail
🎨 Design & Experience
Traditional luxury theme
Fully responsive: mobile, tablet, desktop
Smooth scroll animations
Sticky navbar that changes on scroll
Scroll-to-top on every page change
Custom 404 page
🎨 Design System
text
╭───────────────────────────────────────────────╮
│                                               │
│        🏡  Traditional Luxury Theme           │
│                                               │
│   ✦ Forest Green    ✦ Ivory       ✦ Gold      │
│   ✦ Playfair Display + Lato typography        │
│   ✦ Soft shadows    ✦ Elegant spacing         │
│                                               │
╰───────────────────────────────────────────────╯

Brand Colors
text
Guptas Brand
│
├── Forest Green    → #0f3d2e
├── Deep Forest     → #08261d
├── Ivory           → #F8F5EE
├── Gold            → #C6A664
├── Light Gold      → #E4D3A8
└── Dark Gold       → #A8873F

Typography
Use	Font
Headings	Playfair Display
Body text	Lato
📄 Pages & Routes
Page	Route	Description
🏠 Home	/	Hero slider, stats, featured properties, about teaser, CTA
🏘️ Properties	/properties	Full listing with search, filter and sort
🖼️ Property Details	/properties/:id	Gallery, amenities, description, enquiry form
🏢 About Us	/about	Company story, values and founder message
🛎️ Services	/services	Services offered and the working process
🏗️ Our Projects	/projects	Completed, ongoing and upcoming projects
📞 Contact Us	/contact	Contact details and enquiry form
❓ Not Found	*	Friendly 404 page
🧩 Technology Stack
Technology	Purpose
⚛️ React.js	UI development
⚡ Vite	Build tool and dev server
🎨 Tailwind CSS	Utility-first styling
🛣️ React Router DOM	Page routing
🎞️ Framer Motion	Animations and transitions
🧩 Lucide React	Icons
🖼️ Swiper.js	Hero and gallery sliders
📝 React Hook Form	Form handling and validation
💾 LocalStorage	Favourites and browser-side storage
📧 MyMail API	Email delivery
🐳 Docker	Containerization
🐙 Docker Hub	Container image registry
▲ Vercel	Hosting and deployment
🐙 Git & GitHub	Version control
❌ No custom application backend  •  ❌ No database  •  ✅ Front-end application  •  🐳 Dockerized deployment
🏗️ Project Structure
text
Guptas-Real-Estate
│
├── 📁 public
│   ├── favicon.svg
│   ├── logo.svg
│   └── images/
│
├── 📁 src
│   │
│   ├── 🧱 components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── PropertyCard.jsx
│   │   ├── EnquiryForm.jsx
│   │   ├── SectionHeading.jsx
│   │   └── ScrollToTop.jsx
│   │
│   ├── 📄 pages
│   │   ├── Home.jsx
│   │   ├── Properties.jsx
│   │   ├── PropertyDetails.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   ├── Projects.jsx
│   │   ├── Contact.jsx
│   │   └── NotFound.jsx
│   │
│   ├── 🗂️ data
│   │   └── properties.js
│   │
│   ├── 🧠 context
│   │   └── FavoritesContext.jsx
│   │
│   ├── 🪝 hooks
│   │
│   ├── 🛠️ utils
│   │   ├── api.js
│   │   └── images.js
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vercel.json
├── vite.config.js
└── Dockerfile

🧠 Application Architecture
text
                      main.jsx
                          │
                          ▼
                 ┌──────────────────┐
                 │  BrowserRouter   │
                 └────────┬─────────┘
                          ▼
                 ┌──────────────────┐
                 │FavoritesProvider │  ◄── localStorage
                 └────────┬─────────┘
                          ▼
                 ┌──────────────────┐
                 │      App.jsx     │
                 └────────┬─────────┘
                          │
        ┌─────────────────┼─────────────────┐
        ▼                 ▼                 ▼
   ┌─────────┐      ┌───────────┐      ┌─────────┐
   │ Navbar  │      │  Routes   │      │ Footer  │
   └─────────┘      └─────┬─────┘      └─────────┘
                          │
        ┌────────┬────────┼────────┬────────┐
        ▼        ▼        ▼        ▼        ▼
      Home   Properties  Details  About   Contact
                 │          │                │
                 ▼          ▼                ▼
          PropertyCard  PropertyCard    EnquiryForm
                         EnquiryForm

💾 Data & Storage
text
Browser
│
├── 🗂️ properties.js      → Property data (static)
│
└── 💾 localStorage
    ├── guptas_favorites  → Saved property IDs
    └── guptas_enquiries  → Browser-side enquiry history (if implemented)

📬 How the Contact Form Works
text
     👤 Visitor fills the enquiry form
                   │
                   ▼
     ✅ React Hook Form validates the input
                   │
                   ▼
     📡 POST /api/email/send   (x-api-key header)
                   │
                   ▼
     ╔════════════════════════════════════╗
     ║          🟠 MyMail Platform        ║
     ║                                    ║
     ║
