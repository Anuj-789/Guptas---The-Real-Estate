<p align="center">
  <img src="public/logo.svg" alt="Guptas Real Estate & Properties" width="420"/>
</p>

<h1 align="center">Guptas Real Estate & Properties</h1>

<p align="center"><em>Building Legacies. Creating Homes.</em></p>

<p align="center">
  <a href="https://guptasrealestates.vercel.app/"><img src="https://img.shields.io/badge/Live%20Demo-Visit%20Site-0f3d2e?style=for-the-badge&logo=vercel&logoColor=C6A664" alt="Live Demo"/></a>
  <img src="https://img.shields.io/badge/React-18-0f3d2e?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React"/>
  <img src="https://img.shields.io/badge/Vite-6-0f3d2e?style=for-the-badge&logo=vite&logoColor=C6A664" alt="Vite"/>
  <img src="https://img.shields.io/badge/Tailwind-3-0f3d2e?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS"/>
</p>

---

## 📖 About the Project

**Guptas Real Estate & Properties** is a premium, traditional-luxury real estate website built to showcase residential and commercial properties with a smooth, elegant browsing experience.

The site is a fully front-end application. There is **no custom backend and no database**. Saved properties are stored in the browser with `localStorage`, and the contact form sends enquiries straight to the business owner's inbox through the [MyMail](https://mymail-alpha.vercel.app/) email API.

> **Founder & Owner:** Anuj Gupta
> **Live Website:** [guptasrealestates.vercel.app](https://guptasrealestates.vercel.app/)

---

## ✨ Features

- 🏡 **Property listings** with photos, price, location, bedrooms, bathrooms and area
- 🔍 **Search, filter and sort** by name, location, property type and price
- 🖼️ **Property details page** with an image slider, amenities and an enquiry form
- ❤️ **Save favourite properties**, remembered in the browser through `localStorage`
- 📬 **Contact and enquiry forms** that deliver an HTML email to the owner using MyMail
- ✅ **Form validation** for name, phone, email and message, with loading and error states
- 🎞️ **Smooth animations** and a hero slider
- 📱 **Fully responsive** layout for mobile, tablet and desktop
- 🎨 **Traditional luxury design** in Forest Green, Ivory and Gold
- ⚡ **Fast and lightweight** thanks to Vite

---

## 🎨 Design System

| Item | Value |
| --- | --- |
| Style | Traditional Luxury |
| Main colours | Forest Green `#0f3d2e`, Ivory `#F8F5EE`, Gold `#C6A664` |
| Heading font | Playfair Display |
| Body font | Lato |
| Tagline | Building Legacies. Creating Homes. |

---

## 🛠️ Tech Stack

| Category | Technology |
| --- | --- |
| Framework | React.js + Vite |
| Styling | Tailwind CSS |
| Routing | React Router DOM |
| Animation | Framer Motion |
| Icons | Lucide React |
| Sliders | Swiper.js |
| Forms | React Hook Form |
| Storage | Browser `localStorage` |
| Email delivery | [MyMail](https://mymail-alpha.vercel.app/) API |
| Hosting | Vercel |
| Version control | Git and GitHub |

---

## 📄 Pages

| Page | Route | Description |
| --- | --- | --- |
| Home | `/` | Hero slider, featured properties, about teaser and services |
| Properties | `/properties` | Full listing with search, filter and sort |
| Property Details | `/properties/:id` | Gallery, amenities, description and enquiry form |
| About Us | `/about` | Company story, values and founder message |
| Services | `/services` | What Guptas offers and how the process works |
| Our Projects | `/projects` | Completed, ongoing and upcoming projects |
| Contact Us | `/contact` | Contact details and enquiry form |
| Not Found | `*` | Friendly 404 page |

---

## 📁 Project Structure

```text
Guptas-Real-Estate/
├── public/
│   ├── favicon.svg
│   ├── logo.svg
│   └── images/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── PropertyCard.jsx
│   │   ├── EnquiryForm.jsx
│   │   ├── SectionHeading.jsx
│   │   └── ScrollToTop.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Properties.jsx
│   │   ├── PropertyDetails.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   ├── Projects.jsx
│   │   ├── Contact.jsx
│   │   └── NotFound.jsx
│   ├── data/
│   │   └── properties.js
│   ├── context/
│   │   └── FavoritesContext.jsx
│   ├── hooks/
│   ├── utils/
│   │   ├── api.js
│   │   └── images.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vercel.json
└── vite.config.js
```

---

## 📬 How the Contact Form Works

The site has no backend of its own. When a visitor submits the enquiry form, the data goes directly to the **MyMail** email API, which renders a branded HTML template and sends it to the business inbox.

```text
Visitor fills form
        │
        ▼
React Hook Form validates the data
        │
        ▼
POST  /api/email/send   (MyMail API, x-api-key header)
        │
        ▼
MyMail fills the HTML template and sends the email
        │
        ▼
Owner receives the enquiry in the inbox
```

**Request format**

```json
{
  "to": "owner@example.com",
  "data": {
    "name": "Customer name",
    "phone": "Customer phone",
    "email": "customer@example.com",
    "message": "[Property: The Ivory Villa] Customer message"
  }
}
```

**Email template variables:** `{{name}}`, `{{phone}}`, `{{email}}`, `{{message}}`

MyMail is another project built by the same developer: [mymail-alpha.vercel.app](https://mymail-alpha.vercel.app/)

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or higher
- npm
- A MyMail API key

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Anuj-789/Guptas---The-Real-Estate.git

# 2. Move into the project folder
cd Guptas---The-Real-Estate

# 3. Install dependencies
npm install
```

### Environment variables

Copy `.env.example` to a new file named `.env` in the project root and fill in your values:

```env
VITE_MYMAIL_URL=https://mymail-backend.vercel.app/api/email/send
VITE_MYMAIL_KEY=your_mymail_api_key
VITE_MYMAIL_TO=owner@example.com
```

> The `.env` file is ignored by Git. Never commit your API key.

### Run locally

```bash
npm run dev
```

Open the local URL shown in the terminal, usually `http://localhost:5173`.

### Build for production

```bash
npm run build
npm run preview
```

---

## 🌐 Deployment on Vercel

1. Push the project to GitHub.
2. Import the repository in [Vercel](https://vercel.com).
3. Add the three `VITE_MYMAIL_*` environment variables in the project settings.
4. Click **Deploy**.

The included `vercel.json` rewrites every route to `index.html`, so direct links and page refreshes work with React Router:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

Every push to the `main` branch triggers a fresh deployment automatically.

---

## 🔧 Customisation

- **Properties:** edit `src/data/properties.js` to add, remove or change listings.
- **Images:** replace the image URLs in `src/data/properties.js` and `src/utils/images.js` with your own photography.
- **Colours and fonts:** adjust the theme in `tailwind.config.js`.
- **Company details:** update the phone, email and address in `Navbar.jsx`, `Footer.jsx` and `Contact.jsx`.

> Property listings, prices and statistics are sample content. Verify all business claims and details before using the site commercially.

---

## 🗺️ Roadmap

- [ ] Admin dashboard to manage listings
- [ ] Map view for properties
- [ ] EMI calculator
- [ ] Hindi and English language toggle
- [ ] WhatsApp enquiry button

---

# 🙏 Thank You!

Thank you for taking the time to check out this project. Your interest, feedback, and contributions are always appreciated.

If you have any suggestions, find a bug, or want to contribute, feel free to open an issue or submit a pull request.

**Let's make this project better together!**

Stay connected and happy coding! 🚀

---

# 📞 Contact & Community

You can easily connect with **Guptas Real Estate & Properties** and provide feedback:

* **Call / Phone:** 📞 +91 7480982980
* **Email:** 📧 [anuj437795@gmail.com](mailto:anuj437795@gmail.com)
* **Website:** 🌐 [guptasrealestates.vercel.app](https://guptasrealestates.vercel.app/)
* **GitHub:** 👉 [Anuj-789](https://github.com/Anuj-789)
* **LinkedIn:** 👉 [Connect](https://www.linkedin.com/in/gupta-a-549184327)

---

# 🔗 Connect with Me

<p align="center">

<a href="https://www.linkedin.com/in/gupta-a-549184327">
<img src="https://img.shields.io/badge/LinkedIn-Connect-blue?style=for-the-badge&logo=linkedin" alt="LinkedIn"/>
</a>

<a href="https://github.com/Anuj-789">
<img src="https://img.shields.io/badge/GitHub-Anuj--789-gray?style=for-the-badge&logo=github" alt="GitHub"/>
</a>

<a href="mailto:anuj437795@gmail.com">
<img src="https://img.shields.io/badge/Email-Contact-red?style=for-the-badge&logo=gmail" alt="Email"/>
</a>

</p>

---

<h2 align="center">
  🌟 Thanks for checking out <span style="color:#C6A664">Guptas Real Estate</span>!
</h2>

<p align="center">
  Hope you enjoyed exploring the project 😊
</p>

<p align="center">
  <strong>Built with ❤️, React, Vite, Tailwind CSS & a lot of 🚀</strong>
</p>

<p align="center">
  🏡 <strong>Guptas — Building Legacies. Creating Homes.</strong>
</p>

<p align="center">
  Email delivery powered by <a href="https://mymail-alpha.vercel.app/"><strong>MyMail</strong></a>
</p>
