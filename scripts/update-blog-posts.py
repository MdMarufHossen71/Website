#!/usr/bin/env python3
"""
Batch update blog posts to use new header/footer design system.
"""

import os
import re
from pathlib import Path

BLOG_POSTS_DIR = Path(r"C:\Code\Website\Website\blog\posts")

# New header template (from blog/posts/ directory perspective)
NEW_HEADER = '''<header role="banner">
    <nav class="navbar" id="navbar" role="navigation" aria-label="Primary navigation">
      <div class="navbar-inner">
        <a href="../../index.html#home" class="nav-logo" aria-label="Md Maruf Hossen - Home">
          <span class="logo-text-wrap">
            <span class="logo-text">Maruf</span>
            <span class="logo-dot">.</span>
          </span>
          <span class="nav-logo-subtitle">Graphic Designer</span>
        </a>
        
        <div class="nav-menu" id="nav-menu" role="navigation" aria-label="Main navigation">
          <a href="../../index.html#home" class="nav-link">Home</a>
          <a href="../../index.html#about" class="nav-link">About</a>
          <a href="../../index.html#services" class="nav-link">Services</a>
          <a href="../../index.html#portfolio" class="nav-link">Portfolio</a>
          <a href="../../index.html#skills" class="nav-link">Skills</a>
          <a href="../../index.html#experience" class="nav-link">Experience</a>
          <a href="../../index.html#contact" class="nav-link">Contact</a>
          <a href="../index.html" class="nav-link active" aria-current="page">Blog</a>
          
          <div class="nav-dropdown">
            <button type="button" class="nav-dropdown-toggle" aria-expanded="false" aria-haspopup="true">
              Explore
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
            </button>
            <div class="nav-dropdown-menu" role="menu">
              <a href="../../tools/" class="nav-dropdown-item" role="menuitem">Tools</a>
              <a href="../../games/" class="nav-dropdown-item" role="menuitem">Games</a>
            </div>
          </div>
        </div>
        
        <div class="nav-actions">
          <button type="button" class="nav-btn" id="lang-toggle" aria-label="বাংলায় দেখো" title="বাংলা / English">বাং</button>
          <button type="button" class="nav-btn" id="theme-toggle" aria-label="Toggle light or dark theme" title="Toggle Light/Dark Theme">
            <svg class="sun-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
            <svg class="moon-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          </button>
          <button type="button" class="nav-mobile-toggle" id="nav-toggle" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="nav-menu">
            <span></span>
          </button>
        </div>
      </div>
      
      <div class="nav-progress" aria-hidden="true"><span></span></div>
    </nav>
    
    <div class="nav-drawer-overlay" id="nav-drawer-overlay" aria-hidden="true"></div>
    <div class="nav-drawer" id="nav-drawer" role="navigation" aria-label="Mobile navigation">
      <div class="nav-drawer-header">
        <a href="../../index.html#home" class="nav-logo" aria-label="Md Maruf Hossen - Home">
          <span class="logo-text-wrap">
            <span class="logo-text">Maruf</span>
            <span class="logo-dot">.</span>
          </span>
          <span class="nav-logo-subtitle">Graphic Designer</span>
        </a>
        <button type="button" class="nav-btn" id="nav-drawer-close" aria-label="Close menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
      </div>
      <div class="nav-drawer-links">
        <a href="../../index.html#home" class="nav-drawer-link">Home</a>
        <a href="../../index.html#about" class="nav-drawer-link">About</a>
        <a href="../../index.html#services" class="nav-drawer-link">Services</a>
        <a href="../../index.html#portfolio" class="nav-drawer-link">Portfolio</a>
        <a href="../../index.html#skills" class="nav-drawer-link">Skills</a>
        <a href="../../index.html#experience" class="nav-drawer-link">Experience</a>
        <a href="../../index.html#contact" class="nav-drawer-link">Contact</a>
        <a href="../index.html" class="nav-drawer-link active" aria-current="page">Blog</a>
        <hr style="margin: var(--space-4) 0; border-color: var(--color-border);">
        <a href="../../tools/" class="nav-drawer-link">Tools</a>
        <a href="../../games/" class="nav-drawer-link">Games</a>
      </div>
    </div>
  </header>'''

# New footer template
NEW_FOOTER = '''<footer class="footer" role="contentinfo">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="../../index.html#home" class="footer-logo" aria-label="Md Maruf Hossen - Back to top">
            <span class="logo-text-wrap">
              <span class="logo-text">Maruf</span>
              <span class="logo-dot">.</span>
            </span>
          </a>
          <p class="footer-tagline">Professional Graphic Designer in Bangladesh specializing in brand identity, logo design, print design, and UI/UX. NSDA Level 3 certified.</p>
          
          <div class="footer-social">
            <a href="https://www.linkedin.com/in/mdmarufhossen71" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="LinkedIn"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg></a>
            <a href="https://www.behance.net/mdmarufhossen71" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="Behance"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.82 3.26c-.27-.59-.89-.99-1.48-.99H4.66c-.59 0-1.21.4-1.48 1-.26.57-.32 1.41-.15 2.12L11 19.52l10.44-14.13c.18-.71.11-1.55-.14-2.13zm-1.5 13.31L12 9.47 4.67 21.8c-.14.23-.26.49-.3.77H19.33c-.04-.28-.17-.53-.3-.76z"/></svg></a>
            <a href="https://dribbble.com/mdmarufhossen71" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="Dribbble"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 24C5.37 24 0 18.63 0 12S5.37 0 12 0s12 5.37 12 12-5.37 12-12 12zm10.165-9.83c-1.275-1.958-2.95-4.127-5.485-4.127-1.886 0-3.58.736-4.69 1.733v3.614c1.216-.95 2.72-1.69 4.38-1.69 2.627 0 4.64 1.78 4.64 4.207 0 1.45-.71 2.86-1.89 3.868 1.06-.56 2.06-1.33 2.94-2.228zm-10.81 5.69c1.472 0 2.95-.508 3.864-1.37 1.253 1.21 3.02 1.73 4.36 1.73 4.066 0 6.72-3.632 6.72-7.766 0-3.79-2.845-6.68-6.72-6.68-2.737 0-5.06 2.1-5.89 5.023v-2.47h-3.42v12.12c.866.94 2.53 1.674 4.59 1.674zm-5.52-12.42c-2.67 0-4.83 2.64-4.83 5.843 0 3.086 2.167 5.65 4.83 5.65 2.66 0 4.83-2.564 4.83-5.65 0-3.31-2.17-5.843-4.83-5.843z"/></svg></a>
            <a href="https://github.com/MdMarufHossen71" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="GitHub"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.304 3.297-1.304.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg></a>
            <a href="https://x.com/MdMarufHossen71" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="Twitter/X"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117"/></svg></a>
          </div>
        </div>
        
        <div>
          <h4 class="footer-title">Quick Links</h4>
          <nav class="footer-links" aria-label="Quick links">
            <a href="../../index.html#home" class="footer-link">Home</a>
            <a href="../../index.html#about" class="footer-link">About</a>
            <a href="../../index.html#services" class="footer-link">Services</a>
            <a href="../../index.html#portfolio" class="footer-link">Portfolio</a>
            <a href="../../index.html#skills" class="footer-link">Skills</a>
            <a href="../../index.html#experience" class="footer-link">Experience</a>
            <a href="../../index.html#contact" class="footer-link">Contact</a>
          </nav>
        </div>
        
        <div>
          <h4 class="footer-title">Design Services</h4>
          <nav class="footer-links" aria-label="Design services">
            <a href="../../index.html#services" class="footer-link">Brand Identity Design</a>
            <a href="../../index.html#services" class="footer-link">Custom Logo Design</a>
            <a href="../../index.html#services" class="footer-link">Print Design</a>
            <a href="../../index.html#services" class="footer-link">UI/UX Design</a>
          </nav>
        </div>
        
        <div>
          <h4 class="footer-title">Connect & Explore</h4>
          <nav class="footer-links" aria-label="Connect and explore">
            <a href="../index.html" class="footer-link">Blog</a>
            <a href="../../tools/" class="footer-link">Tools</a>
            <a href="../../games/" class="footer-link">Games</a>
            <a href="../../index.html#contact" class="footer-link">Contact for Projects</a>
            <a href="mailto:maruf.112005@gmail.com" class="footer-link">Business Email</a>
          </nav>
        </div>
        
        <div>
          <h4 class="footer-title">Trust & Legal</h4>
          <nav class="footer-links" aria-label="Legal pages">
            <a href="../../about-this-website.html" class="footer-link">About This Website</a>
            <a href="../../faq.html" class="footer-link">FAQ</a>
            <a href="../../privacy-policy.html" class="footer-link">Privacy Policy</a>
            <a href="../../terms-and-conditions.html" class="footer-link">Terms & Conditions</a>
            <a href="../../disclaimer.html" class="footer-link">Disclaimer</a>
          </nav>
        </div>
      </div>
      
      <div class="footer-bottom">
        <p class="footer-copyright">&copy; 2026 Md Maruf Hossen. All rights reserved.</p>
        <nav class="footer-legal" aria-label="Legal links">
          <a href="../../privacy-policy.html">Privacy Policy</a>
          <a href="../../terms-and-conditions.html">Terms & Conditions</a>
          <a href="../../disclaimer.html">Disclaimer</a>
        </nav>
        <p class="footer-credit">Designed & Developed by Maruf in Bangladesh</p>
      </div>
    </div>
  </footer>'''

# New scripts section
NEW_SCRIPTS = '''  <script defer src="../../assets/js/smart-navbar.js"></script>
  <script defer src="../../assets/js/supabase-client.js"></script>
  <script defer src="../../assets/js/i18n.js"></script>
  <script defer src="../../JavaScript/script.js"></script>'''

def update_blog_post(filepath):
    """Update a single blog post file."""
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Skip if already updated (check for new header pattern)
    if 'nav-logo-subtitle' in content and 'Graphic Designer' in content and 'lang-toggle' in content:
        print(f"  Already updated: {filepath.name}")
        return False
    
    # Replace header
    old_header_pattern = r'<header class="site-header" role="banner">.*?</header>'
    content = re.sub(old_header_pattern, NEW_HEADER, content, flags=re.DOTALL)
    
    # Replace footer
    old_footer_pattern = r'<footer class="footer" role="contentinfo">.*?</footer>'
    content = re.sub(old_footer_pattern, NEW_FOOTER, content, flags=re.DOTALL)
    
    # Replace scripts
    old_scripts_pattern = r'<script defer src="\.\./\.\./assets/js/smart-navbar\.js"></script>\s*<script defer src="\.\./\.\./JavaScript/script\.js"></script>'
    content = re.sub(old_scripts_pattern, NEW_SCRIPTS, content, flags=re.DOTALL)
    
    # Also handle the case with different script order
    old_scripts_pattern2 = r'<script defer src="\.\./\.\./JavaScript/script\.js"></script>\s*<script defer src="\.\./\.\./assets/js/smart-navbar\.js"></script>'
    content = re.sub(old_scripts_pattern2, NEW_SCRIPTS, content, flags=re.DOTALL)
    
    # Update jobTitle in Person schema if present
    content = re.sub(r'"jobTitle":\s*"Digital Marketer & Graphic Designer"', '"jobTitle": "Professional Graphic Designer"', content)
    
    # Update meta description to be more graphic design focused if it mentions digital marketing
    # (This is optional and content-specific, so we'll skip automatic replacement)
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
    
    print(f"  Updated: {filepath.name}")
    return True

def main():
    print("Updating blog posts...")
    updated_count = 0
    skipped_count = 0
    
    for html_file in BLOG_POSTS_DIR.glob("*.html"):
        if html_file.name == "post-template.html":
            print(f"  Skipping template: {html_file.name}")
            continue
        
        try:
            if update_blog_post(html_file):
                updated_count += 1
            else:
                skipped_count += 1
        except Exception as e:
            print(f"  ERROR updating {html_file.name}: {e}")
    
    print(f"\nDone! Updated: {updated_count}, Skipped: {skipped_count}")

if __name__ == "__main__":
    main()