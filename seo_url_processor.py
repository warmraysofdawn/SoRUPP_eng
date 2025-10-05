"""
Creates human-readable links
"""

import os
import re
import argparse
from pathlib import Path

def process_template_file(file_path, is_index=False):
    """
    Processes HTML file to create human-readable URLs
    """
    print(f"Processing file: {file_path}")
    
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    content = re.sub(r'href="([^"]+)\.html"', r'href="\1"', content)
    
    if not is_index:
        content = content.replace('src="content/', 'src="../content/')
        content = content.replace('src="covers/', 'src="../covers/')
        content = content.replace('src="galleries/', 'src="../galleries/')
        content = content.replace('src="portrait/', 'src="../portrait/')
        content = content.replace('href="styles.css"', 'href="../styles.css"')
        content = content.replace('src="graph.js"', 'src="../graph.js"')
        content = content.replace('src="gallery.js"', 'src="../gallery.js"')
    
    # Save processed file
    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(content)
    
    print(f"File processed: {file_path}")

def create_directory_structure(base_dir):
    """
    Creates folder structure for human-readable URLs
    """
    directories = ['works', 'graph', 'downloads', 'gallery']
    
    for directory in directories:
        dir_path = os.path.join(base_dir, directory)
        os.makedirs(dir_path, exist_ok=True)
        print(f"Directory created: {dir_path}")

def process_exported_site(export_dir):
    """
    Processes exported site to create human-readable URLs
    """
    print(f"Processing exported site in: {export_dir}")
    
    # Create folder structure
    create_directory_structure(export_dir)
    
    # Process main page
    index_path = os.path.join(export_dir, 'index.html')
    if os.path.exists(index_path):
        process_template_file(index_path, is_index=True)
    
    # Process other pages and move them to folders
    pages = {
        'works.html': 'works/index.html',
        'graph.html': 'graph/index.html',
        'downloads.html': 'downloads/index.html',
        'gallery.html': 'gallery/index.html'
    }
    
    for old_name, new_name in pages.items():
        old_path = os.path.join(export_dir, old_name)
        new_path = os.path.join(export_dir, new_name)
        
        if os.path.exists(old_path):
            # Process file
            process_template_file(old_path, is_index=False)
            
            # Move file to target folder
            os.rename(old_path, new_path)
            print(f"File moved: {old_path} -> {new_path}")
    
    # Create support files for clean URLs on different hosting platforms
    create_support_files(export_dir)
    
    print("Processing completed!")

def create_support_files(export_dir):
    """
    Creates support files for different hosting platforms
    """
    # .htaccess for Apache
    htaccess_content = '''
RewriteEngine On

# Remove .html extension
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_FILENAME}\.html -f
RewriteRule ^(.*)$ $1.html [L]

# Redirect .html URLs to clean URLs
RewriteCond %{THE_REQUEST} /([^.]+)\.html [NC]
RewriteRule ^ /%1 [NC,L,R]
'''
    
    with open(os.path.join(export_dir, '.htaccess'), 'w', encoding='utf-8') as f:
        f.write(htaccess_content)
    
    # _redirects for Netlify
    redirects_content = '''
/index.html    /    200
/works/index.html    /works    200
/graph/index.html    /graph    200
/downloads/index.html    /downloads    200
/gallery/index.html    /gallery    200
'''
    
    with open(os.path.join(export_dir, '_redirects'), 'w', encoding='utf-8') as f:
        f.write(redirects_content)
    
    print("Created support files for Apache and Netlify")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Process HTML templates to create human-readable URLs")
    parser.add_argument("directory", help="Directory with exported site")
    
    args = parser.parse_args()
    
    if os.path.exists(args.directory):
        process_exported_site(args.directory)
    else:
        print(f"Error: directory {args.directory} does not exist")