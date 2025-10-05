// Data structure
let structure = {};
let contentItems = [];
let portfolioData = {};
let availableTemplates = [];
let galleries = [];

// DOM elements
const sphereSelect = document.getElementById('sphere');
const genreSelect = document.getElementById('genre');
const topicSelect = document.getElementById('topic');
const contentFileInput = document.getElementById('contentFile');
const coverFileInput = document.getElementById('coverFile');
const contentFileName = document.getElementById('contentFileName');
const coverFileName = document.getElementById('coverFileName');
const coverPreview = document.getElementById('coverPreview');
const addContentBtn = document.getElementById('addContentBtn');
const contentList = document.getElementById('contentList');
const editContentList = document.getElementById('editContentList');
const exportSiteBtn = document.getElementById('exportSiteBtn');
const exportStatus = document.getElementById('exportStatus');
const tabs = document.querySelectorAll('.tab');
const tabContents = document.querySelectorAll('.tab-content');
const portraitInput = document.getElementById('portrait');
const portraitFileName = document.getElementById('portraitFileName');
const portraitPreview = document.getElementById('portraitPreview');
const fullNameInput = document.getElementById('fullName');
const quoteInput = document.getElementById('quote');
const bioInput = document.getElementById('bio');
const savePortfolioBtn = document.getElementById('savePortfolioBtn');
const templateSelect = document.getElementById('template');
const templatePreviewImg = document.getElementById('templatePreviewImg');
const galleryImagesInput = document.getElementById('galleryImages');
const galleryImagesName = document.getElementById('galleryImagesName');
const galleryPreview = document.getElementById('galleryPreview');
const addGalleryBtn = document.getElementById('addGalleryBtn');
const galleriesList = document.getElementById('galleriesList');

// API base URL - using relative path
const API_BASE = '/api';

// Initialization
document.addEventListener('DOMContentLoaded', async () => {
    await loadInitialData();
    setupEventListeners();
    setupGalleryListeners();
    updateContentList();
    document.getElementById('creationDate').valueAsDate = new Date();
});

// Load initial data
async function loadInitialData() {
    try {
        const [structureRes, contentRes, portfolioRes, galleriesRes] = await Promise.all([
            fetch(`${API_BASE}/structure`),
            fetch(`${API_BASE}/content`),
            fetch(`${API_BASE}/portfolio`),
            fetch(`${API_BASE}/galleries`)
        ]);
        
        structure = await structureRes.json();
        contentItems = await contentRes.json();
        portfolioData = await portfolioRes.json();
        galleries = await galleriesRes.json();
        
        // Fill portfolio data in form
        if (portfolioData.portrait) {
            portraitPreview.src = `/uploads/${portfolioData.portrait}`;
            portraitPreview.classList.remove('hidden');
            portraitFileName.textContent = 'Portrait uploaded';
        }
        fullNameInput.value = portfolioData.fullName || '';
        quoteInput.value = portfolioData.quote || '';
        bioInput.value = portfolioData.bio || '';
        
        // Fill meta tags
        if (portfolioData.metaTags) {
            document.getElementById('metaTitle').value = portfolioData.metaTags.title || '';
            document.getElementById('metaDescription').value = portfolioData.metaTags.description || '';
            document.getElementById('metaKeywords').value = portfolioData.metaTags.keywords || '';
        }
        
        // Load templates
        await loadTemplates();
        
        // Update galleries list
        updateGalleriesList();
        
    } catch (error) {
        console.error('Error loading data:', error);
        showAlert('Error loading data', 'error');
    }
}

// Load available templates
async function loadTemplates() {
    try {
        const response = await fetch(`${API_BASE}/templates`);
        availableTemplates = await response.json();
        
        // Fill templates dropdown
        templateSelect.innerHTML = '';
        
        availableTemplates.forEach(template => {
            const option = document.createElement('option');
            option.value = template.name;
            option.textContent = template.name.charAt(0).toUpperCase() + template.name.slice(1);
            templateSelect.appendChild(option);
        });
        
        // Set selected template
        if (portfolioData.template) {
            templateSelect.value = portfolioData.template;
            updateTemplatePreview(portfolioData.template);
        }
        
    } catch (error) {
        console.error('Error loading templates:', error);
        showAlert('Error loading templates', 'error');
    }
}

// Update template preview
function updateTemplatePreview(templateName) {
    const template = availableTemplates.find(t => t.name === templateName);
    
    if (template && template.hasPreview && templatePreviewImg) {
        templatePreviewImg.src = `${API_BASE}/templates/${templateName}/preview?t=${Date.now()}`;
        templatePreviewImg.classList.remove('hidden');
    } else if (templatePreviewImg) {
        templatePreviewImg.classList.add('hidden');
    }
}

// Setup event listeners
function setupEventListeners() {
    if (sphereSelect) {
        sphereSelect.addEventListener('change', function() {
            updateGenres();
            updateTopics(); // Reset topics when sphere changes
        });
    }
    
    if (genreSelect) {
        genreSelect.addEventListener('change', updateTopics); // Update topics when genre changes
    }

    if (contentFileInput) contentFileInput.addEventListener('change', updateFileName);
    if (coverFileInput) coverFileInput.addEventListener('change', updateCoverFile);
    if (addContentBtn) addContentBtn.addEventListener('click', addContent);
    if (exportSiteBtn) exportSiteBtn.addEventListener('click', exportSite);
    if (portraitInput) portraitInput.addEventListener('change', updatePortrait);
    if (savePortfolioBtn) savePortfolioBtn.addEventListener('click', savePortfolioData);
    if (templateSelect) templateSelect.addEventListener('change', function() {
        updateTemplatePreview(this.value);
    });
    
    // Tab handlers
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabId = tab.getAttribute('data-tab');
            
            // Activate selected tab
            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(tc => tc.classList.remove('active'));
            
            tab.classList.add('active');
            document.getElementById(`${tabId}-tab`).classList.add('active');
            
            // If management tab activated, update list
            if (tabId === 'manage') {
                updateEditContentList();
            }
            // If galleries tab activated, update galleries list
            if (tabId === 'galleries') {
                updateGalleriesList();
            }
        });
    });
}

// Setup gallery listeners
function setupGalleryListeners() {
    if (galleryImagesInput && galleryImagesName) {
        galleryImagesInput.addEventListener('change', function() {
            if (this.files.length > 0) {
                galleryImagesName.textContent = `Selected ${this.files.length} images`;
                
                // Show preview
                if (galleryPreview) {
                    galleryPreview.innerHTML = '';
                    for (let i = 0; i < Math.min(this.files.length, 5); i++) {
                        const file = this.files[i];
                        if (file.type.startsWith('image/')) {
                            const reader = new FileReader();
                            reader.onload = function(e) {
                                const img = document.createElement('img');
                                img.src = e.target.result;
                                img.style.width = '100px';
                                img.style.height = '100px';
                                img.style.objectFit = 'cover';
                                img.style.margin = '5px';
                                img.style.borderRadius = '4px';
                                galleryPreview.appendChild(img);
                            };
                            reader.readAsDataURL(file);
                        }
                    }
                }
            } else {
                galleryImagesName.textContent = 'No images selected';
                if (galleryPreview) galleryPreview.innerHTML = '';
            }
        });
    }
    
    if (addGalleryBtn) {
        addGalleryBtn.addEventListener('click', createGallery);
    }
}

// Update genres
function updateGenres() {
    const sphereId = sphereSelect.value;
    genreSelect.innerHTML = '';
    topicSelect.innerHTML = ''; // Reset topics when sphere changes
    
    if (!sphereId) {
        genreSelect.disabled = true;
        genreSelect.innerHTML = '<option value="">-- First select a sphere --</option>';
        topicSelect.disabled = true;
        topicSelect.innerHTML = '<option value="">-- First select a sphere --</option>';
        return;
    }
    
    const sphere = structure.spheres[sphereId];
    if (sphere && sphere.genres) {
        genreSelect.disabled = false;
        
        const defaultOption = document.createElement('option');
        defaultOption.value = '';
        defaultOption.textContent = '-- Select genre --';
        genreSelect.appendChild(defaultOption);
        
        sphere.genres.forEach(genre => {
            const option = document.createElement('option');
            option.value = genre.id;
            option.textContent = genre.name;
            genreSelect.appendChild(option);
        });
        
        // Automatic programming language detection
        if (sphereId === 'programming' && contentFileInput.files.length > 0) {
            const fileName = contentFileInput.files[0].name.toLowerCase();
            const extension = fileName.split('.').pop();
            
            const extensionMap = {
                'py': 'py', 'js': 'js', 'java': 'java', 'cpp': 'cpp', 
                'cs': 'cs', 'php': 'php', 'go': 'go', 'rs': 'rust',
                'sql': 'sql', 'html': 'html_css', 'css': 'html_css',
                'r': 'r', 'rb': 'ruby', 'swift': 'swift', 'kt': 'kotlin'
            };
            
            if (extensionMap[extension]) {
                genreSelect.value = extensionMap[extension];
                // After setting genre, update topics
                updateTopics();
            }
        }
    }
}

// Update topics
function updateTopics() {
    const sphereId = sphereSelect.value;
    const genreId = genreSelect.value;
    topicSelect.innerHTML = '';
    
    if (!sphereId || !genreId) {
        topicSelect.disabled = true;
        topicSelect.innerHTML = '<option value="">-- First select sphere and genre --</option>';
        return;
    }
    
    const sphere = structure.spheres[sphereId];
    
    // Find selected genre and take topics from it
    if (sphere && sphere.genres) {
        const selectedGenre = sphere.genres.find(genre => genre.id === genreId);
        
        if (selectedGenre && selectedGenre.topics && selectedGenre.topics.length > 0) {
            topicSelect.disabled = false;
            
            const defaultOption = document.createElement('option');
            defaultOption.value = '';
            defaultOption.textContent = '-- Select topic --';
            topicSelect.appendChild(defaultOption);
            
            // Fill topics for specific genre
            selectedGenre.topics.forEach(topic => {
                const option = document.createElement('option');
                option.value = topic;
                option.textContent = topic;
                topicSelect.appendChild(option);
            });
        } else {
            // This genre has no topics
            topicSelect.disabled = true;
            topicSelect.innerHTML = '<option value="">-- No topics for this genre --</option>';
        }
    } else {
        topicSelect.disabled = true;
        topicSelect.innerHTML = '<option value="">-- Error loading topics --</option>';
    }
}

// Update file name
function updateFileName() {
    if (contentFileInput.files.length > 0) {
        contentFileName.textContent = contentFileInput.files[0].name;
        
        // Automatic programming language detection
        if (sphereSelect.value === 'programming') {
            updateGenres();
        }
    } else {
        contentFileName.textContent = 'No file selected';
    }
}

// Update cover file
function updateCoverFile() {
    if (coverFileInput.files.length > 0) {
        coverFileName.textContent = coverFileInput.files[0].name;
        
        // Show cover preview
        const file = coverFileInput.files[0];
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = function(e) {
                coverPreview.src = e.target.result;
                coverPreview.classList.remove('hidden');
            };
            reader.readAsDataURL(file);
        }
    } else {
        coverFileName.textContent = 'No image selected';
        coverPreview.classList.add('hidden');
    }
}

// Update portrait
function updatePortrait() {
    if (portraitInput.files.length > 0) {
        portraitFileName.textContent = portraitInput.files[0].name;
        
        // Show portrait preview
        const file = portraitInput.files[0];
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = function(e) {
                portraitPreview.src = e.target.result;
                portraitPreview.classList.remove('hidden');
            };
            reader.readAsDataURL(file);
        }
    } else {
        portraitFileName.textContent = 'No image selected';
        portraitPreview.classList.add('hidden');
    }
}

// Add content
async function addContent() {
    if (!validateForm()) {
        return;
    }
    
    try {
        const formData = new FormData();
        formData.append('username', document.getElementById('username').value);
        formData.append('sphere', sphereSelect.value);
        formData.append('genre', genreSelect.value);
        formData.append('title', document.getElementById('title').value);
        formData.append('description', document.getElementById('description').value);
        formData.append('creationDate', document.getElementById('creationDate').value);
        formData.append('relatedIds', document.getElementById('relatedIds').value);
        
        // Topic is added only if the selected genre has topics
        const sphere = structure.spheres[sphereSelect.value];
        const selectedGenre = sphere.genres.find(genre => genre.id === genreSelect.value);
        if (selectedGenre && selectedGenre.topics && selectedGenre.topics.length > 0) {
            formData.append('topic', topicSelect.value || '');
        } else {
            formData.append('topic', ''); // Empty string if no topics
        }

        if (contentFileInput.files[0]) {
            formData.append('contentFile', contentFileInput.files[0]);
        }
        
        if (coverFileInput.files[0]) {
            formData.append('coverFile', coverFileInput.files[0]);
        }
        
        const response = await fetch(`${API_BASE}/content`, {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            const result = await response.json();
            showAlert('Work successfully added!', 'success');
            
            // Reload data
            await loadInitialData();
            updateContentList();
            resetForm();
        } else {
            throw new Error('Error adding work');
        }
    } catch (error) {
        console.error('Error:', error);
        showAlert('Error adding work', 'error');
    }
}

// Save portfolio data
async function savePortfolioData() {
    try {
        const formData = new FormData();
        formData.append('fullName', fullNameInput.value);
        formData.append('quote', quoteInput.value);
        formData.append('bio', bioInput.value);
        formData.append('template', templateSelect.value);
        formData.append('metaTitle', document.getElementById('metaTitle').value);
        formData.append('metaDescription', document.getElementById('metaDescription').value);
        formData.append('metaKeywords', document.getElementById('metaKeywords').value);
        
        if (portraitInput.files[0]) {
            formData.append('portrait', portraitInput.files[0]);
        }
        
        const response = await fetch(`${API_BASE}/portfolio`, {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            showAlert('Portfolio data saved!', 'success');
            
            // Reload data
            await loadInitialData();
        } else {
            throw new Error('Error saving portfolio');
        }
    } catch (error) {
        console.error('Error:', error);
        showAlert('Error saving portfolio', 'error');
    }
}

// Export site
async function exportSite() {
    const username = document.getElementById('exportUsername').value || 'user';
    const siteTitle = document.getElementById('siteTitle').value || 'Creative Works Portfolio';
    
    if (contentItems.length === 0) {
        showAlert('No data to export', 'error');
        return;
    }
    
    try {
        if (exportStatus) exportStatus.innerHTML = '<p>Starting site generation...</p>';
        
        const response = await fetch(`${API_BASE}/export`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username: username,
                siteTitle: siteTitle
            })
        });
        
        if (response.ok) {
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `portfolio_${username}.zip`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
            
            if (exportStatus) exportStatus.innerHTML = '<p class="alert alert-success">Portfolio site successfully generated and downloaded!</p>';
        } else {
            throw new Error('Error exporting site');
        }
    } catch (error) {
        console.error('Error:', error);
        showAlert('Error exporting site', 'error');
        if (exportStatus) exportStatus.innerHTML = '<p class="alert alert-error">Error exporting site</p>';
    }
}

// Delete content
async function deleteContent(id) {
    if (confirm('Are you sure you want to delete this work?')) {
        try {
            const response = await fetch(`${API_BASE}/content/${id}`, {
                method: 'DELETE'
            });
            
            if (response.ok) {
                showAlert('Work deleted', 'success');
                
                // Reload data
                await loadInitialData();
                updateContentList();
                updateEditContentList();
            } else {
                throw new Error('Error deleting work');
            }
        } catch (error) {
            console.error('Error:', error);
            showAlert('Error deleting work', 'error');
        }
    }
}

// Create gallery
async function createGallery() {
    const title = document.getElementById('galleryTitle').value;
    const description = document.getElementById('galleryDescription').value;
    const type = document.getElementById('galleryType').value;
    
    if (!title || !galleryImagesInput || galleryImagesInput.files.length === 0) {
        showAlert('Fill gallery title and select images', 'error');
        return;
    }
    
    try {
        const formData = new FormData();
        formData.append('title', title);
        formData.append('description', description);
        formData.append('type', type);
        
        for (let i = 0; i < galleryImagesInput.files.length; i++) {
            formData.append('galleryImages', galleryImagesInput.files[i]);
        }
        
        const response = await fetch(`${API_BASE}/galleries`, {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            showAlert('Gallery successfully created!', 'success');
            
            // Reload data
            await loadInitialData();
            
            // Clear form
            document.getElementById('galleryTitle').value = '';
            document.getElementById('galleryDescription').value = '';
            document.getElementById('galleryType').value = 'grid';
            galleryImagesInput.value = '';
            if (galleryImagesName) galleryImagesName.textContent = 'No images selected';
            if (galleryPreview) galleryPreview.innerHTML = '';
        } else {
            throw new Error('Error creating gallery');
        }
    } catch (error) {
        console.error('Error:', error);
        showAlert('Error creating gallery', 'error');
    }
}

// Delete gallery
async function deleteGallery(id) {
    if (confirm('Are you sure you want to delete this gallery?')) {
        try {
            const response = await fetch(`${API_BASE}/galleries/${id}`, {
                method: 'DELETE'
            });
            
            if (response.ok) {
                showAlert('Gallery deleted', 'success');
                
                // Reload data
                await loadInitialData();
            } else {
                throw new Error('Error deleting gallery');
            }
        } catch (error) {
            console.error('Error:', error);
            showAlert('Error deleting gallery', 'error');
        }
    }
}

// Form validation
function validateForm() {
    const username = document.getElementById('username').value;
    const sphere = structure.spheres[sphereSelect.value];
    const genre = genreSelect.value;
    const title = document.getElementById('title').value;
    const creationDate = document.getElementById('creationDate').value;
    const contentFile = contentFileInput.files[0];
    
    if (!username) {
        showAlert('Enter username', 'error');
        return false;
    }
    
    if (!sphere) {
        showAlert('Select creative sphere', 'error');
        return false;
    }
    
    if (!genre) {
        showAlert('Select genre/direction', 'error');
        return false;
    }
    
    if (!title) {
        showAlert('Enter work title', 'error');
        return false;
    }
    
    if (!creationDate) {
        showAlert('Specify work creation date', 'error');
        return false;
    }
    
    if (!contentFile) {
        showAlert('Upload content file', 'error');
        return false;
    }
    if (sphere && sphere.genres) {
        const selectedGenre = sphere.genres.find(genre => genre.id === genreSelect.value);
        if (selectedGenre && selectedGenre.topics && selectedGenre.topics.length > 0 && !topicSelect.value) {
            showAlert('Select topic for chosen genre', 'error');
            return false;
        }
    }
    
    return true;
}

// Show alert
function showAlert(message, type) {
    // Remove existing alerts
    const existingAlerts = document.querySelectorAll('.alert');
    existingAlerts.forEach(alert => alert.remove());
    
    // Create new alert
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    
    // Add to container beginning
    const container = document.querySelector('.container');
    if (container) {
        container.prepend(alert);
        
        // Auto hide after 5 seconds
        setTimeout(() => {
            alert.remove();
        }, 5000);
    }
}

// Update content list
function updateContentList() {
    if (!contentList) return;
    
    if (contentItems.length === 0) {
        contentList.innerHTML = '<p>No works added yet.</p>';
        return;
    }
    
    contentList.innerHTML = '';
    
    contentItems.forEach(item => {
        const sphere = structure.spheres[item.sphere];
        const sphereName = sphere ? sphere.name : item.sphere;
        let genreName = item.genre;
        
        if (sphere && sphere.genres) {
            const genreObj = sphere.genres.find(g => g.id === item.genre);
            genreName = genreObj ? genreObj.name : item.genre;
        }
        
        const contentItemElement = document.createElement('div');
        contentItemElement.className = 'content-item';
        contentItemElement.innerHTML = `
            <h3>${item.title} (ID: ${item.id})</h3>
            <p><strong>Sphere:</strong> ${sphereName}</p>
            <p><strong>Genre:</strong> ${genreName}</p>
            <p><strong>Creation date:</strong> ${item.creation_date}</p>
        `;
        
        contentList.appendChild(contentItemElement);
    });
}

// Update edit list
function updateEditContentList() {
    if (!editContentList) return;
    
    if (contentItems.length === 0) {
        editContentList.innerHTML = '<p>No works added yet.</p>';
        return;
    }
    
    editContentList.innerHTML = '';
    
    contentItems.forEach(item => {
        const sphere = structure.spheres[item.sphere];
        const sphereName = sphere ? sphere.name : item.sphere;
        let genreName = item.genre;
        
        if (sphere && sphere.genres) {
            const genreObj = sphere.genres.find(g => g.id === item.genre);
            genreName = genreObj ? genreObj.name : item.genre;
        }
        
        const contentItemElement = document.createElement('div');
        contentItemElement.className = 'content-item';
        contentItemElement.innerHTML = `
            <h3>${item.title} (ID: ${item.id})</h3>
            <p><strong>Sphere:</strong> ${sphereName}</p>
            <p><strong>Genre:</strong> ${genreName}</p>
            <p><strong>Creation date:</strong> ${item.creation_date}</p>
            <button class="btn btn-danger" onclick="deleteContent(${item.id})">Delete</button>
        `;
        
        editContentList.appendChild(contentItemElement);
    });
}

// Update galleries list
function updateGalleriesList() {
    if (!galleriesList) return;
    
    if (galleries.length === 0) {
        galleriesList.innerHTML = '<p>No galleries created yet.</p>';
        return;
    }
    
    galleriesList.innerHTML = '';
    
    galleries.forEach(gallery => {
        const galleryElement = document.createElement('div');
        galleryElement.className = 'gallery-item';
        
        // Create image previews
        let previewHtml = '';
        if (gallery.images && gallery.images.length > 0) {
            previewHtml = `
                <div class="gallery-previews" style="display: flex; flex-wrap: wrap; gap: 5px; margin: 10px 0;">
            `;
            
            // Show up to 3 images for preview
            gallery.images.slice(0, 3).forEach(image => {
                previewHtml += `
                    <img src="/uploads/${image}" alt="Preview" style="width: 60px; height: 60px; object-fit: cover; border-radius: 4px;">
                `;
            });
            
            if (gallery.images.length > 3) {
                previewHtml += `<div style="width: 60px; height: 60px; display: flex; align-items: center; justify-content: center; background: #f0f0f0; border-radius: 4px;">+${gallery.images.length - 3}</div>`;
            }
            
            previewHtml += '</div>';
        }
        
        galleryElement.innerHTML = `
            <h3>${gallery.title} (ID: ${gallery.id})</h3>
            <p>${gallery.description || ''}</p>
            <p><small>Type: ${gallery.type}, Images: ${gallery.images.length}</small></p>
            ${previewHtml}
            <button class="btn btn-danger" onclick="deleteGallery(${gallery.id})">Delete gallery</button>
        `;
        
        galleriesList.appendChild(galleryElement);
    });
}

// Reset form
function resetForm() {
    document.getElementById('title').value = '';
    document.getElementById('description').value = '';
    document.getElementById('creationDate').value = '';
    document.getElementById('relatedIds').value = '';
    
    if (contentFileInput) contentFileInput.value = '';
    if (coverFileInput) coverFileInput.value = '';
    if (contentFileName) contentFileName.textContent = 'No file selected';
    if (coverFileName) coverFileName.textContent = 'No image selected';
    if (coverPreview) coverPreview.classList.add('hidden');
}

// Make functions globally available
window.deleteContent = deleteContent;
window.deleteGallery = deleteGallery;

/* Particle generation */
function createParticles() {
    const particlesContainer = document.querySelector('.particles');
    if (!particlesContainer) return;
    
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random initial positions and animation delays
        const size = Math.random() * 3 + 1;
        const posX = Math.random() * 100;
        const delay = Math.random() * 15;
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${posX}%`;
        particle.style.animationDelay = `${delay}s`;
        
        // Random particle color
        const colors = [
            'var(--neon-pink)',
            'var(--neon-blue)',
            'var(--neon-purple)',
            'var(--neon-green)'
        ];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.backgroundColor = randomColor;
        
        particlesContainer.appendChild(particle);
    }
}

// Handler for SEO optimization button
document.getElementById('processSeoBtn').addEventListener('click', async function() {
    try {
        const response = await fetch('/api/process-seo', {
            method: 'POST'
        });
        
        if (response.ok) {
            showAlert('URL SEO optimization completed successfully!', 'success');
        } else {
            throw new Error('Error during SEO optimization');
        }
    } catch (error) {
        console.error('Error:', error);
        showAlert('Error during URL SEO optimization', 'error');
    }
});

// Initialize particles on page load
document.addEventListener('DOMContentLoaded', createParticles);