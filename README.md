# Pet n' Vet Support Services

A professional website for Pet n' Vet Support Services, providing in-home veterinary care, pet sitting, and specialized medical support for pets in San Diego County.

## 🐾 About

Pet n' Vet Support Services, founded by Josh Millerd (RVT), specializes in bringing professional veterinary care directly to your home. With over 18 years of experience, we provide a crucial link between pet owners and veterinary hospitals, especially for pets with complex medical needs.

### Services Offered
- **In-Home Medical Care**: Mobile diagnostics, blood pressure monitoring, glucose testing, insulin administration
- **Special Needs & Hospice Care**: Compassionate end-of-life care and pain management
- **Professional Pet Sitting**: Comprehensive care including medications and overnight companionship
- **Vet Tech Relief Staffing**: Contracted RVT services for local animal hospitals

## 🚀 Features

- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Modern React Architecture**: Built with React 18, TypeScript, and Vite
- **Contact Management**: Admin dashboard for managing client inquiries
- **Professional UI**: Clean, accessible design with smooth animations
- **SEO Optimized**: Proper meta tags and semantic HTML structure

## 🛠️ Technology Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Build Tool**: Vite
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Styling**: Tailwind CSS with custom brand colors

## 📦 Installation & Setup

**Prerequisites:** Node.js (v16 or higher)

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd pet-n-vet-support-services
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   - Copy `.env.local` and update the `GEMINI_API_KEY` if needed
   ```bash
   GEMINI_API_KEY=your_api_key_here
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Build for production:**
   ```bash
   npm run build
   ```

6. **Preview production build:**
   ```bash
   npm run preview
   ```

## 🎨 Design System

### Brand Colors
- **Primary**: Teal/Turquoise (#14b8a6)
- **Background**: Slate 950 (#020617)
- **Text**: Slate 200 (#e2e8f0)
- **Accents**: Various teal shades (50-950)

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700

## 📱 Pages & Components

### Main Pages
- **Home**: Hero section with services overview
- **Services**: Detailed service descriptions
- **About**: Founder biography and credentials
- **Testimonials**: Client success stories
- **Contact**: Contact form and business information
- **Admin Dashboard**: Lead management system

### Key Components
- `Layout`: Navigation and footer wrapper
- `Hero`: Landing section with call-to-action
- `Services`: Service cards with icons
- `Testimonials`: Client review cards
- `Contact`: Contact form with validation
- `AdminDashboard`: Lead management interface

## 🔧 Configuration

### Vite Configuration
- Path aliases configured for clean imports
- Environment variable handling
- React plugin integration

### TypeScript Configuration
- Strict type checking enabled
- Path mapping for `@/*` imports
- Modern ES2022 target

## 🚀 Deployment

The application is configured for easy deployment to various platforms:

### Vercel/Netlify
1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Add environment variables if needed

### Manual Deployment
1. Run `npm run build`
2. Upload the `dist` folder to your web server
3. Configure your server to serve `index.html` for all routes

## 🔒 Admin Access

The admin dashboard is accessible at `/admin` with the following credentials:
- **Email**: admin@petnvetss.com
- **Password**: admin123

*Note: This is a demo implementation. In production, implement proper authentication.*

## 📊 Lead Management

Client inquiries from the contact form are stored in localStorage and can be managed through the admin dashboard:
- View all leads with contact information
- Mark leads as "New" or "Contacted"
- Delete processed leads
- Export functionality (can be extended)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -m 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📄 License

This project is proprietary software for Pet n' Vet Support Services.

## 📞 Contact

**Pet n' Vet Support Services**
- **Address**: 2358 University Ave. #1011, San Diego, CA 92104
- **Phone**: (619) 208-4637
- **Fax**: (619) 599-8064
- **Email**: info@petnvetss.com

---

*Built with ❤️ for the pets and families of San Diego County*