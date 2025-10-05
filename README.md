# SoRUPP
SoRUPP is the framework which makes the sites for content authors
_It is only English language version. You can find Russian version(legacy) [in special repository](https://github.com/warmraysofdawn/SoRUPP)._

[![SoRUPP](https://i.postimg.cc/dQRSyy93/So-RUPP-logo.png)](https://postimg.cc/mhDwxhJW)

# Create Full-Featured Portfolio Websites Without Programming Skills!

## SoRUPP (System of Reserving Unique Personal Products) is not just a framework, it's:
* A tool for creating websites with 6 design templates: default, cyberpunk, dark, creative, strict, and minimalist. We've also added a DRUNK template (opium)..
* Your chance to showcase your creativity through your own full-featured personal website with SEO and responsive design
* Intuitive user interface
* Your creativity tree
* Automatic creation of __redirects and .htaccess
* Many other features!

## 🚀 Quick Start

### For Windows:
1. Install [Python](https://python.org/downloads) version 3.6 or higher.
2. Download the latest version archive with WIN label from [Releases](https://github.com/warmraysofdawn/SoRUPP_eng/releases "Go to download page")
3. Extract the archive to an empty folder. <span style="color:red">Important: DON'T LOSE THE FILES!</span>
4. Run `start.bat` and enjoy! The result will be in the "Downloads" folder

### Linux && MacOS:
1. Install [Python](https://python.org/downloads) version 3.6 or higher.
2. Download the latest version archive with Linux label from [Releases](https://github.com/warmraysofdawn/SoRUPP_eng/releases "Go to download page")
3. Extract the archive to an empty folder. <span style="color:red">Important: DON'T LOSE THE FILES!</span>
4. Run `start.sh` and enjoy! The result will be in the "Downloads" folder

### For working with pure code (universal):
1. Download the entire SDK with the following command:
   ```bash
   git clone https://github.com/warmraysofdawn/SoRUPP_eng
   ```
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Run launch.py:
   ```bash
   python launch.py
   ```
   Now you're broadcasting the SoRUPP GUI in your local network. The window should appear automatically. If it doesn't, try navigating to:
   http://127.0.0.1:5000

## 📁 Project Structure

```
SoRUPP/
├── app.py                 # Main Flask server
├── launch.py              # Launch script with GUI
├── requirements.txt       # Python dependencies
├── data/                  # User data (folder and its contents are created automatically)
│   ├── content.json      # Works and content
│   ├── portfolio.json    # Portfolio settings
│   └── galleries.json    # Image galleries
├── static/
│   ├── uploads/          # Uploaded files
│   ├── templates/        # Design templates
│   ├── graph.js          # Relationship graph visualization
│   └── gallery.js        # Gallery management
└── templates/
    ├── index.html        # Admin main page
    └── export_*.html     # Export templates
```

## 🎯 How It Works?

1. **Launch**: `launch.py` opens GUI in a separate pywebview window
2. **Management**: You work through an intuitive interface, adding:
   - Profile (portrait, biography, quote)
   - Creative works with metadata
   - Image galleries
   - Relationships between works
3. **Export**: When clicking "Generate Portfolio Website" the system:
   - Collects all data into a structured archive
   - Creates SEO-optimized HTML pages
   - Generates necessary configuration files
   - Saves ZIP to "Downloads/SoRUPP_Exports/" folder

## 🎨 Features

### Support for various creative fields:
- **Programming** (Python, JavaScript, Java, C++ and others)
- **Literature** (Fantasy, Science Fiction, Detective stories and other genres)
- **Popular Science / Pedagogy** (Physics, Mathematics, Biology and other sciences)
- **Digital Art** (3D modeling, Pixel Art, Concept Art)
- **Visual Arts** (Painting, Graphics, Sculpture)
- **Scientific Works** (Research, publications)

### Portfolio functionality:
- 📊 Visual tree of relationships between works
- 🖼️ Image galleries with different display types
- 🔍 Built-in search and filtering
- 📱 Responsive design for all devices
- 🌐 SEO optimization (clean URLs, meta tags)
- 🎨 6 ready-made design templates

## 📊 Comparison with Alternatives

| Criteria | Tilda | AI | Programmer | SoRUPP |
|-------------|-------------|-------------|-------------|-------------|
| Cost | 🟡 From $9/month | 🟡 From $0 to $200 | 🔴 From $1000 to $2870 | 🟢 Free |
| Time | 🟡 From several days | 🟡 From 5 minutes | 🔴 From a month | 🟢 Several minutes |
| Readiness | ✔️ | ❌ | ✔️ | ✔️ |
| Simplicity | 🟢 Very simple | 🔴 Difficult | 🟡 Medium | 🟢 Very simple |
| Customization | 🟡 Limited | 🟡 Prompt-dependent | 🟢 Full | 🟢 High |
| Code Ownership | ❌ | ❌ | ✔️ | ✔️ |

### Why switch to SoRUPP?
Unlike website builders, you **don't pay** for using the service and are only limited by SoRUPP's functionality, which **fully covers** user needs for creating a portfolio website. All **website code belongs to you** - this means that <span style="color:green">with SoRUPP you are independent.</span>

Artificial intelligence is not universal - it also **makes coding errors**. If you don't have the appropriate level of technical knowledge, you're unlikely to fix all the workarounds, whereas <span style="color:green">with SoRUPP you don't need to worry about functionality.</span>

Hire your own programmer? Not a bad idea, but it's **expensive, legally complicated, time-consuming and not always profitable**. Remember that <span style="color:green">with SoRUPP you save effort, time and money.</span>

#### <span style="color:green">**By choosing SoRUPP, you choose:**</span>
- Freedom from third parties
- Savings
- Stability
- Perspective
- End-user friendly format
- Full control of your project
- Open source

## 🛠️ For Developers

### Local development:
```bash
# Clone repository
git clone https://github.com/warmraysofdawn/SoRUPP
cd SoRUPP

# Create virtual environment (optional)
python -m venv venv
source venv/bin/activate  # Linux/MacOS
# or
venv\Scripts\activate     # Windows

# Install dependencies
pip install -r requirements.txt

# Run in development mode
python app.py
```

### Data structure:
The system uses JSON files for data storage:
- `content.json` - creative works with metadata
- `portfolio.json` - profile and design settings
- `galleries.json` - image collections

### Creating custom templates:
Add your template folder to `static/templates/` with files:
- `styles.css` - template styles
- `preview.jpg` - template preview (optional)
<span style="color:red">Important: name the file strictly style.css; in GUI the template name will display as the folder name where the template is located.</span>

## 📦 Export Result

After generation, you get a ready-to-deploy website:
- ✅ Static HTML files
- ✅ SEO-optimized URLs
- ✅ Responsive design
- ✅ Configurations for Apache (.htaccess) and Netlify (_redirects)
- ✅ All necessary resources (images, styles, scripts)

Deploy archive contents to any hosting:
- GitHub Pages
- Netlify
- Vercel
- Traditional hosting
- Local server

## 🤝 Contributing

We welcome contributions to project development! You can:
- Report bugs through Issues
- Suggest new features through Pull Requests
- Create new design templates
- Improve documentation
- Translate the project to other languages
- Create interesting branches.

## 📄 License

The project is distributed under Apache 2.0 license. For details see LICENSE file.

## ❓ Frequently Asked Questions

**Q: Do I need programming skills?**

A: No! The interface is intuitive and doesn't require programming.


**Q: Can I change the design after export?**

A: Yes, you can edit CSS files in the exported website or replace styles.css in your ready website with styles.css from another template folder (or you can simply restart the framework - all data is already written to json, you just need to change the design template)


**Q: Are custom domains supported?**

A: Yes, the exported website can be deployed to any domain.


**Q: How often is the project updated?**
A: We regularly release updates with new features and fixes. You can stimulate further development by starring the repository and/or sharing it with friends.

---

**SoRUPP** - your guide to the world of digital creativity! 🎭✨
