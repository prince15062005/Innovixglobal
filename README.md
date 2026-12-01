# INNOVIX GLOBAL - Architectural Hardware Website

A premium corporate website and interactive architectural hardware product catalogue for INNOVIX GLOBAL.

## Features

- **Premium Design**: Black/charcoal backgrounds with champagne gold accents, elegant typography, cinematic animations
- **Complete Product Catalogue**: 41 products (19 Main Door Handles + 22 Mortise Handles) with full specifications
- **Product Detail Pages**: Image galleries, specifications, enquiry forms, WhatsApp integration
- **Admin Dashboard**: Secure authentication, product/category/enquiry management
- **Responsive**: Desktop, tablet, mobile optimized
- **SEO Optimized**: Meta tags, structured data, sitemap, robots.txt
- **Security**: Helmet.js CSP, rate limiting, secure sessions, bcrypt passwords

## Tech Stack

- **Frontend**: Vanilla HTML/CSS/JS with GSAP animations, Lenis smooth scroll
- **Backend**: Node.js + Express.js
- **Database**: JSON file-based (easily migratable to MongoDB)
- **Auth**: Session-based with bcrypt password hashing
- **Styling**: Custom CSS with Tailwind-inspired design system

## Project Structure

```
innovix-global/
├── public/                     # Frontend static files
│   ├── index.html              # Homepage
│   ├── about.html              # About page
│   ├── products.html           # Product catalogue
│   ├── product-detail.html     # Dynamic product detail
│   ├── how-to-clean.html       # Care guide
│   ├── contact.html            # Contact/enquiry page
│   ├── services.html           # Services page
│   ├── manufacturing.html      # Quality page
│   ├── dealership.html         # Dealer application
│   ├── privacy-policy.html     # Legal
│   ├── terms-and-conditions.html # Legal
│   ├── 404.html                # Custom 404
│   ├── css/
│   │   └── style.css           # Complete design system
│   ├── js/
│   │   └── main.js             # Frontend JavaScript
│   ├── images/                 # Product images
│   ├── admin/                  # Admin panel
│   │   ├── login.html
│   │   ├── dashboard.html
│   │   ├── products.html
│   │   ├── categories.html
      │   ├── enquiries.html
      │   └── settings.html
│   ├── robots.txt
│   └── sitemap.xml
├── data/                       # JSON database
│   ├── products.json           # 41 products
│   ├── categories.json         # 2 categories
│   ├── site.json               # Site settings
│   ├── inquiries.json          # Customer enquiries
│   └── user-store.json         # Admin users
├── server.js                   # Express server with all APIs
├── package.json
└── .env.example
```

## Installation (macOS)

### Prerequisites
- Node.js 18+ 
- npm 9+

### Steps

```bash
# 1. Navigate to project
cd /path/to/innovix-global

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env
# Edit .env with your settings

# 4. Start development server
npm run dev

# 5. Access website
# Frontend: http://localhost:3000
# Admin: http://localhost:3000/admin/login
# Default admin: admin@innovixglobal.in / ChangeMe123!
```

## Environment Variables

Create `.env` file:

```env
# Server Configuration
PORT=3000
HOST=0.0.0.0
NODE_ENV=development

# Session Security (CHANGE IN PRODUCTION!)
SESSION_SECRET=your-super-secret-session-key-min-32-chars-change-in-production
SESSION_SECURE=false

# Admin Account (CHANGE IN PRODUCTION!)
ADMIN_EMAIL=admin@innovixglobal.in
ADMIN_PASSWORD=ChangeMe123!

# Database (for future MongoDB migration)
# MONGODB_URI=mongodb://localhost:27017/innovix-global
```

## Production Deployment

### 1. Build for Production
```bash
NODE_ENV=production npm start
```

### 2. Process Manager (PM2)
```bash
npm install -g pm2
pm2 start server.js --name innovix-global
pm2 startup
pm2 save
```

### 3. Reverse Proxy (Nginx)
```nginx
server {
    listen 80;
    server_name www.innovixglobal.in innovixglobal.in;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name www.innovixglobal.in innovixglobal.in;

    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### 4. SSL Certificate (Let's Encrypt)
```bash
sudo certbot --nginx -d www.innovixglobal.in -d innovixglobal.in
```

## API Endpoints

### Public
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/products` | GET | List products (with filters) |
| `/api/products?id=IGPH-211` | GET | Single product |
| `/api/site` | GET | Site settings |
| `/api/contact` | POST | Contact form |
| `/api/quote` | POST | Quote request |
| `/api/dealership` | POST | Dealer application |

### Admin (require authentication)
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/admin/summary` | GET | Dashboard stats |
| `/api/admin/products` | GET/POST | Product CRUD |
| `/api/admin/categories` | GET/POST | Category CRUD |
| `/api/admin/enquiries` | GET | All enquiries |
| `/api/admin/enquiries/:id` | PATCH/DELETE | Update/delete |
| `/api/admin/settings` | GET/POST | Site settings |
| `/api/admin/profile` | GET/PUT | Admin profile |

## Product Data Structure

```json
{
  "id": "IGPH-211",
  "productCode": "IGPH-211",
  "name": "Aura Lattice Imperial Pull Handle",
  "modelCode": "IGPH-211",
  "category": "pull",
  "categoryName": "Main Door Handles",
  "image": "/images/IGPH-211.jpg",
  "material": "SS + Brass",
  "finishes": ["Black/R.Gold", "AB/Gold", "R.Gold/TT"],
  "sizes": ["300mm", "450mm", "600mm", "900mm", "1200mm"],
  "description": "Premium main door handle...",
  "features": ["Feature 1", "Feature 2"],
  "status": "published",
  "featured": true,
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

## Admin Panel Guide

### Access
- URL: `/admin/login`
- Default: admin@innovixglobal.in / ChangeMe123!
- **Change password immediately in production!**

### Features
- **Dashboard**: Overview stats, recent enquiries
- **Products**: Full CRUD with image, finishes, sizes, materials
- **Categories**: Manage product categories
- **Enquiries**: View, update status, delete
- **Settings**: Company info, hero content, SEO, admin profile

## Customization

### Colors (CSS Variables in style.css)
```css
:root {
  --deep-black: #050505;
  --charcoal: #111111;
  --champagne-gold: #C5A15A;
  --metallic-gold: #D6B56F;
  --warm-ivory: #F5F1E9;
  --white: #FFFFFF;
}
```

### Adding Products
1. Add product image to `public/images/`
2. Add entry to `data/products.json`
3. Or use Admin Panel → Products → Add Product

### Adding Categories
1. Use Admin Panel → Categories → Add Category
2. Or add to `data/categories.json`

## Performance

- Static file serving with Express
- Optimized images (WebP recommended)
- Minified CSS/JS in production
- Proper caching headers
- Lazy loading for images
- Code splitting ready

## Security

- Helmet.js for security headers
- Rate limiting (60 req/min public, 8/15min auth)
- Secure session cookies (HttpOnly, SameSite)
- bcrypt password hashing (10 rounds)
- CSP headers configured
- Input validation and sanitization

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

MIT License - see LICENSE file for details.

## Support

For technical support or customization requests, contact the development team.

---

**INNOVIX GLOBAL** - THE STRUCTURE OF STYLE
Premium Architectural Hardware since 2026