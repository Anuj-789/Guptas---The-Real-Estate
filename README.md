🏡 Guptas Real Estate & Properties

<p align="center">
<img src="public/logo.svg" alt="Guptas Real Estate & Properties" width="380"/>
</p>

<h2 align="center">Building Legacies. Creating Homes.</h2>

<p align="center">
<a href="https://guptasrealestates.vercel.app/">
<img src="https://img.shields.io/badge/🌐_Live_Demo-Visit_Website-0f3d2e?style=for-the-badge" alt="Live Website"/>
</a>
<img src="https://img.shields.io/badge/React-18-0f3d2e?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React"/>
<img src="https://img.shields.io/badge/Vite-6-0f3d2e?style=for-the-badge&logo=vite&logoColor=C6A664" alt="Vite"/>
<img src="https://img.shields.io/badge/Tailwind_CSS-3-0f3d2e?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind"/>
<img src="https://img.shields.io/badge/Hosted_on-Vercel-black?style=for-the-badge&logo=vercel" alt="Vercel"/>
</p>

<p align="center">
A premium real estate website designed to showcase residential and commercial properties with elegance, simplicity, and a seamless browsing experience.
</p>

🌐 Live Website

Explore Guptas Real Estate & Properties

🔗 https://guptasrealestates.vercel.app/

📖 About the Project

Guptas Real Estate & Properties is a premium, traditional-luxury real estate website built to showcase residential and commercial properties.

The website combines an elegant visual identity with practical property discovery features, allowing visitors to explore listings, view property details, save their favourite properties, and contact the business directly.

Designed with a sophisticated Forest Green, Ivory, and Gold colour palette, the platform delivers a refined and responsive experience across desktop, tablet, and mobile devices.

Founder & Owner: Anuj Gupta

Tagline: Building Legacies. Creating Homes.

✨ Features
🏡 Property Discovery
Browse residential and commercial property listings.
View property photos, prices, locations, and descriptions.
Explore bedrooms, bathrooms, and property areas.
Dedicated property details pages.
Image gallery with slider functionality.
🔍 Search & Filtering
Search properties by name and location.
Filter by property type.
Sort listings by price.
Explore properties through an organized listing interface.
❤️ Favourite Properties
Save favourite properties.
Persistent favourites using browser localStorage.
Easily revisit saved property listings.
📬 Contact & Enquiry System
Dedicated contact and enquiry forms.
Collect customer name, phone number, email, and message.
Form validation using React Hook Form.
HTML email notifications powered by MyMail.
Loading, success, and error states.
🎨 User Experience
Traditional luxury design.
Smooth animations and transitions.
Interactive hero slider.
Responsive navigation.
Mobile-first responsive layouts.
Clean and accessible interface.
🎨 Design System
Element	Design
Design Style	Traditional Luxury
Primary Colour	Forest Green #0F3D2E
Secondary Colour	Ivory #F8F5EE
Accent Colour	Gold #C6A664
Heading Font	Playfair Display
Body Font	Lato
Brand Tagline	Building Legacies. Creating Homes.
🛠️ Tech Stack
Category	Technology
Frontend Framework	React.js 18
Build Tool	Vite 6
Styling	Tailwind CSS 3
Routing	React Router DOM
Animations	Framer Motion
Icons	Lucide React
Image Slider	Swiper.js
Form Management	React Hook Form
Browser Storage	localStorage
Email Delivery	MyMail API
Hosting	Vercel
Version Control	Git & GitHub
📄 Website Pages
Page	Route	Description
Home	/	Hero slider, featured properties, company introduction, and services
Properties	/properties	Property listings with search, filters, and sorting
Property Details	/properties/:id	Property gallery, amenities, description, and enquiry form
About Us	/about	Company story, values, and founder introduction
Services	/services	Real estate services and working process
Our Projects	/projects	Completed, ongoing, and upcoming projects
Contact Us	/contact	Business information and enquiry form
Not Found	*	Custom 404 page
📁 Project Structure
text
Guptas-Real-Estate/
│
├── public/
│   ├── favicon.svg
│   ├── logo.svg
│   └── images/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── PropertyCard.jsx
│   │   ├── EnquiryForm.jsx
│   │   ├── SectionHeading.jsx
│   │   └── ScrollToTop.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Properties.jsx
│   │   ├── PropertyDetails.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   ├── Projects.jsx
│   │   └── Contact.jsx
│   │
│   ├── data/
│   │   └── properties.js
│   │
│   ├── context/
│   │   └── FavoritesContext.jsx
│   │
│   ├── hooks/
│   │
│   ├── utils/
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
└── vite.config.js

📬 Email Enquiry System

The website integrates with MyMail, an email delivery service, to send customer enquiries directly to the business owner's inbox.

Visitors can submit their contact information through property-specific enquiry forms or the main contact page.

How It Works
text
       Customer visits website
                │
                ▼
       Fills in enquiry form
                │
                ▼
       React Hook Form validates
                │
                ▼
        MyMail Email API
                │
                ▼
       HTML Email Template
                │
                ▼
       Owner receives enquiry

Enquiry Information
Field	Description
Name	Customer's full name
Phone	Customer's contact number
Email	Customer's email address
Message	Property requirements or enquiry
API Request Format

The MyMail integration uses the following request structure:

Endpoint

http
POST https://mymail-backend.vercel.app/api/email/send


Headers

http
Content-Type: application/json
x-api-key: YOUR_API_KEY


Request Body

json
{
  "to": "owner@example.com",
  "data": {
    "name": "Customer Name",
    "phone": "+91 9876543210",
    "email": "customer@example.com",
    "message": "I am interested in purchasing a property."
  }
}


Email Template Variables

text
{{name}}
{{phone}}
{{email}}
{{message}}


MyMail renders the HTML email template using these variables and delivers the enquiry to the configured recipient.

MyMail Project: https://mymail-alpha.vercel.app/

🚀 Getting Started

Follow these steps to run the project locally.

Prerequisites

Make sure you have installed:

Node.js 18 or higher
npm
Git
A MyMail API key
1. Clone the Repository
bash
git clone https://github.com/Anuj-789/Guptas---The-Real-Estate.git

2. Navigate to the Project
bash
cd Guptas---The-Real-Estate

3. Install Dependencies
bash
npm install

4. Configure Environment Variables

Create a .env file in the project root.

Add the following variables:

env
VITE_MYMAIL_URL=https://mymail-backend.vercel.app/api/email/send
VITE_MYMAIL_KEY=your_mymail_api_key
VITE_MYMAIL_TO=owner@example.com


Important Security Note:

Vite variables prefixed with VITE_ are exposed to the browser. Only use a publishable API key with this approach. Never expose a secret API key in frontend code.

For secret-key authentication, use a Vercel Serverless Function and configure the key as a server-side environment variable.

5. Run the Development Server
bash
npm run dev


Open the local URL displayed in your terminal, usually:

text
http://localhost:5173

6. Build for Production
bash
npm run build

7. Preview Production Build
bash
npm run preview

🌐 Deployment on Vercel

This project is designed for deployment on Vercel.

Deployment Steps
Push your project to GitHub.
Log in to Vercel.
Import your GitHub repository.
Configure the environment variables in Project Settings → Environment Variables.
Select the appropriate production environment.
Click Deploy.
Vercel Environment Variables
Variable	Description
VITE_MYMAIL_URL	MyMail API endpoint
VITE_MYMAIL_KEY	Publishable API key, if supported
VITE_MYMAIL_TO	Business enquiry recipient

After changing environment variables, redeploy the project.

React Router Configuration

The included vercel.json supports client-side routing and direct page access.

json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}

🔧 Customisation

The website can be customised easily.

What to Change	File
Property Listings	src/data/properties.js
Property Images	src/utils/images.js
Colour Theme	tailwind.config.js
Navigation	src/components/Navbar.jsx
Footer Details	src/components/Footer.jsx
Contact Information	src/pages/Contact.jsx
Enquiry Form	src/components/EnquiryForm.jsx

Property listings, prices, and statistics may contain sample content. Verify all information before using it commercially.

🗺️ Roadmap

Future improvements planned for the platform:

Admin dashboard for property management.
Interactive map view for properties.
EMI calculator.
Hindi and English language toggle.
WhatsApp enquiry integration.
Advanced property filtering.
Database integration for property listings.
Customer enquiry management dashboard.
👨‍💻 Founder & Developer

Anuj Gupta

Founder & Owner of Guptas Real Estate & Properties.

Passionate about building modern digital experiences and creating technology-driven solutions for the real estate industry.

Connect With Me

<p align="center">
<a href="https://github.com/Anuj-789">
<img src="https://img.shields.io/badge/GitHub-Anuj--789-181717?style=for-the-badge&logo=github" alt="GitHub"/>
</a>
<a href="https://www.linkedin.com/in/gupta-a-549184327">
<img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin" alt="LinkedIn"/>
</a>
<a href="mailto:anuj437795@gmail.com">
<img src="https://img.shields.io/badge/Email-Contact-EA4335?style=for-the-badge&logo=gmail" alt="Email"/>
</a>
</p>

📞 Contact & Business Information

Guptas Real Estate & Properties

📍 Address: Purani Bazar, Ramnagar, West Champaran, Bihar – 845106
📞 Phone: +91 7480982980
📧 Email: aknuj2378@gmail.com
🌐 Website: https://guptasrealestates.vercel.app/
🙏 Thank You!

Thank you for visiting Guptas Real Estate & Properties.

Your interest, feedback, and support are greatly appreciated.

If you have suggestions, discover an issue, or would like to contribute, feel free to open an issue or submit a pull request.

<p align="center">
<strong>🌟 Guptas Real Estate — Building Legacies. Creating Homes.</strong>
</p>

<p align="center">
Built with ❤️ using React, Vite, Tailwind CSS, and modern web technologies.
</p>

<p align="center">
<sub>Email delivery powered by <a href="https://mymail-alpha.vercel.app/">MyMail</a>.</sub>
</p>
