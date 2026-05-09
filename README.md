# MACRO Kigali Website

A modern, responsive website for MACRO Kigali - a technology and training company based in Rwanda.

## 📋 Project Structure

```
Macr/
├── frontend/              # All frontend files
│   ├── index.html         # Homepage
│   ├── about.html         # About Us page
│   ├── contact.html       # Contact Us page
│   ├── impact.html        # Achievements & Awards
│   ├── opportunity.html   # Career Opportunities
│   ├── products.html      # Products & Services
│   ├── training.html      # SANHUB Training Program
│   ├── styles.css         # Main stylesheet
│   └── script.js          # Frontend JavaScript (search, animations)
│
├── backend/               # Backend server
│   ├── server.js          # Express.js server
│   ├── package.json       # Node dependencies
│   ├── .env               # Environment variables (local)
│   └── .env.example       # Environment template
│
├── package.json           # Root project config
└── README.md             # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas account)
- npm or yarn

### Installation

1. **Clone/Download the project**
   ```bash
   cd Macr
   ```

2. **Install dependencies**
   ```bash
   npm run install-backend
   # Or manually:
   cd backend && npm install
   ```

3. **Set up MongoDB connection**
   - Create `.env` file in `backend/` folder (copy from `.env.example`)
   - Add your MongoDB connection string:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/macrdatabase
   PORT=5000
   ```

4. **Start the server**
   ```bash
   npm start
   # Or from backend folder:
   cd backend && npm start
   ```

5. **Open in browser**
   ```
   http://localhost:5000
   ```

## 📖 Features

### Frontend
- **Responsive Design** - Works on all devices (mobile, tablet, desktop)
- **Search Functionality** - Quick navigation using keywords
- **Awards Carousel** - Animated awards section
- **Contact Form** - Save submissions to MongoDB
- **Smooth Navigation** - Anchor link scrolling
- **Modern UI** - Professional design with Font Awesome icons

### Backend
- **Express.js Server** - REST API endpoints
- **MongoDB Integration** - Store contact submissions
- **CORS Support** - Cross-origin requests enabled
- **Environment Configuration** - Secure credential management
- **Error Handling** - Comprehensive error logging

## 🔍 Search Keywords

The website supports searching for:
- `home` - Homepage
- `about` - About Us
- `training`, `sanhub` - Training Program
- `opportunity` - Career Opportunities
- `products` - Products & Services
- `impact`, `achievements`, `awards` - Awards & Recognition
- `contact` - Contact Us
- `web development`, `mobile development`, `cybersecurity`, `data science`, `cloud`, `ai`, `blockchain`, `iot` - Specific services

## 💾 Database Structure

### Collections

**contacts** - Contact form submissions
```json
{
  "name": "string",
  "email": "string",
  "phone": "string",
  "service": "string",
  "message": "string",
  "timestamp": "Date"
}
```

## 🛠 Technology Stack

### Frontend
- HTML5
- CSS3
- JavaScript (Vanilla)
- Font Awesome Icons
- Google Fonts

### Backend
- Node.js
- Express.js
- MongoDB
- dotenv

## 📝 Available Commands

### From root directory
```bash
npm start              # Start backend server
npm run install-backend # Install backend dependencies
npm run dev           # Start in development mode
```

### From backend directory
```bash
npm start             # Start server
npm install           # Install dependencies
```

## 🔐 Environment Variables

Create `.env` file in `backend/` with:
```
MONGODB_URI=your_mongodb_connection_string
PORT=5000
```

For MongoDB Atlas:
1. Go to https://www.mongodb.com/atlas
2. Create free account and cluster
3. Get connection string
4. Add to `.env`

## 📞 Contact Form Handling

When users submit the contact form:
1. Form data is sent to `/contact` endpoint
2. Data is validated and saved to MongoDB
3. User receives success/error confirmation
4. Data appears in MongoDB `contacts` collection

## 🐛 Troubleshooting

### Port 5000 already in use
```bash
# Find and kill the process:
Get-NetTCPConnection -LocalPort 5000 | Select-Object -Property OwningProcess
taskkill /PID <process-id> /F
```

### MongoDB Connection Error
- Ensure MongoDB is running locally or Atlas cluster is active
- Check connection string in `.env`
- Verify username/password are correct
- Allow IP in MongoDB Atlas (if using Atlas)

### Search not working
- Ensure JavaScript is enabled in browser
- Check browser console for errors
- Verify `.js` file loaded correctly

## 📚 API Endpoints

### GET /
- Returns: index.html (homepage)

### POST /contact
- Accepts: JSON body with `name`, `email`, `phone`, `service`, `message`
- Returns: `{ success: true/false, message: string }`
- Saves to: MongoDB `contacts` collection

## 🎨 Customization

### Change Port
Edit `.env`:
```
PORT=3000
```

### Change Database Name
Edit `backend/server.js`:
```javascript
db = client.db('your_database_name');
```

### Add More Search Keywords
Edit `frontend/script.js` - update `searchMap` object

## 📄 License

ISC

## 👥 Author

MACRO Kigali

## 🤝 Support

For issues or questions, contact: info@macrokigali.com

---

**Last Updated**: April 22, 2026
