# 🎨 Quick Customization Guide

This guide will help you personalize your portfolio in under 5 minutes!

## 🚀 Quick Start (5 Minutes)

### Step 1: Update Basic Info
In `index.html`, find and update:

```html
<!-- Line ~45: Update your name -->
<h1 class="hero-title">
    Hi, I'm <span class="name-highlight">CHANGE_THIS_NAME</span>
</h1>

<!-- Line ~50: Update your email -->
<p><a href="mailto:CHANGE_THIS_EMAIL@example.com">CHANGE_THIS_EMAIL@example.com</a></p>

<!-- Line ~60: Update GitHub link -->
<a href="https://github.com/CHANGE_THIS_USERNAME" target="_blank" class="social-link">
    <i class="fab fa-github"></i>
</a>

<!-- Line ~120: Update about section text -->
<p class="about-intro">
    I'm a final-year Computer Engineering student...
    <!-- CHANGE THIS TEXT -->
</p>
```

### Step 2: Add Your Projects
Replace the 5 projects with your own. In `index.html`, find the projects section (~line 350):

```html
<div class="project-card" data-category="django">
    <div class="project-image">
        <div class="project-overlay"></div>
        <i class="fas fa-cube"></i>  <!-- Change icon -->
    </div>
    <div class="project-content">
        <span class="project-tag">Featured</span>
        <h3 class="project-title">Your Project Name</h3>
        <p class="project-description">
            Describe what your project does and the problem it solves
        </p>
        <div class="tech-stack">
            <span class="tech-tag">Tech1</span>
            <span class="tech-tag">Tech2</span>
            <span class="tech-tag">Tech3</span>
        </div>
        <div class="project-links">
            <a href="YOUR_GITHUB_REPO_URL" target="_blank" class="project-link">
                <i class="fab fa-github"></i> Code
            </a>
            <a href="YOUR_LIVE_DEMO_URL" target="_blank" class="project-link">
                <i class="fas fa-external-link-alt"></i> Demo
            </a>
        </div>
    </div>
</div>
```

### Step 3: Update Skills
In `index.html`, find the skills section (~line 240):

```html
<div class="skill-item">
    <div class="skill-header">
        <span class="skill-name">Your Skill Name</span>
        <span class="skill-level">85%</span>
    </div>
    <div class="skill-bar">
        <div class="skill-progress" style="width: 85%"></div>
    </div>
</div>
```

### Step 4: Update Timeline/Experience
In `index.html`, find the timeline section (~line 480):

```html
<div class="timeline-item">
    <div class="timeline-marker"></div>
    <div class="timeline-content">
        <h3 class="timeline-title">Your Experience Title</h3>
        <p class="timeline-subtitle">Your Company - Date Range</p>
        <p class="timeline-description">
            What did you do, what did you learn, impact made
        </p>
    </div>
</div>
```

### Step 5: Update Social Links
In `index.html`, find and update all social media links:

```html
<!-- Hero Section -->
<a href="https://github.com/YOUR_USERNAME" target="_blank">...</a>
<a href="https://linkedin.com/in/YOUR_PROFILE" target="_blank">...</a>
<a href="https://twitter.com/YOUR_HANDLE" target="_blank">...</a>

<!-- Footer -->
<a href="https://github.com/YOUR_USERNAME" target="_blank">...</a>
```

## 🎨 Design Customization

### Change Colors (Dark Theme)

Edit `style.css` **lines 6-29**:

```css
:root {
    /* Change these colors */
    --accent-primary: #00d4ff;      /* Main accent (Cyan) */
    --accent-secondary: #a78bfa;    /* Secondary (Purple) */
    --accent-tertiary: #ec4899;     /* Tertiary (Pink) */
}
```

**Popular Color Combinations:**
- Blue & Purple: `#3b82f6` & `#8b5cf6`
- Green & Teal: `#10b981` & `#06b6d4`
- Orange & Red: `#f97316` & `#ef4444`
- Pink & Purple: `#ec4899` & `#a78bfa`

### Change Light Mode Colors

Edit `style.css` **lines 31-38** (inside `[data-theme="light"]`):

```css
[data-theme="light"] {
    --bg-primary: #f8f9fa;
    --bg-secondary: #ffffff;
    --text-primary: #1a1a1a;
    --accent-primary: #3b82f6;  /* Change to your color */
}
```

### Adjust Animations Speed

Edit `style.css` **lines 39-41**:

```css
--transition-fast: 0.2s ease;    /* Hover effects */
--transition-normal: 0.3s ease;  /* Default */
--transition-slow: 0.5s ease;    /* Page transitions */
```

### Change Typing Roles

Edit `script.js` **lines 8-13**:

```javascript
const roles = [
    'Full-Stack Developer',
    'Problem Solver',
    'Tech Enthusiast',
    'Open Source Contributor'
];
```

### Adjust Particle Effects

Edit `script.js` **line 32**:

```javascript
const maxParticles = 50;  // Change to your preference (20-100)
```

## 📱 Content Changes by Section

### Hero Section
**File**: `index.html` (~line 45-85)

```html
<!-- Hero Title -->
<h1 class="hero-title">
    Hi, I'm <span class="name-highlight">Your Name Here</span>
</h1>

<!-- Typing subtitle (controlled by array in script.js) -->
<p class="hero-description">
    Update this description - make it personal and impactful!
</p>

<!-- CTA Button Links -->
<a href="#projects" class="btn btn-primary">View Projects</a>
<a href="#contact" class="btn btn-secondary">Get in Touch</a>
```

### About Section
**File**: `index.html` (~line 110-135)

```html
<p class="about-intro">
    Replace this with YOUR story. Keep it honest and engaging.
    Make it personal - this is your chance to stand out!
</p>

<div class="highlight-item">
    <span class="highlight-number">X</span>  <!-- Update number -->
    <span class="highlight-label">Projects</span>
</div>
```

### Skills Section
**File**: `index.html` (~line 240-320)

```html
<!-- Skill Category Title -->
<h3 class="category-title">Your Category</h3>

<!-- Skill Item -->
<div class="skill-item">
    <span class="skill-name">Skill Name</span>
    <span class="skill-level">90%</span>  <!-- 0-100 -->
    <div class="skill-progress" style="width: 90%"></div>
</div>
```

### Projects Section
**File**: `index.html` (~line 350-500)

**To add a new project:**
1. Copy a project card
2. Change `data-category` to: `django`, `python`, or `web`
3. Update all text, tech tags, and links
4. Update the icon (find at: https://fontawesome.com/icons)

### Experience Section
**File**: `index.html` (~line 520-580)

```html
<div class="timeline-item">
    <div class="timeline-marker"></div>
    <div class="timeline-content">
        <h3 class="timeline-title">Your Title</h3>
        <p class="timeline-subtitle">Company/Organization - Dates</p>
        <p class="timeline-description">What you achieved, technologies used, impact</p>
    </div>
</div>
```

### Contact Section
**File**: `index.html` (~line 600-650)

```html
<!-- Update the email -->
<a href="mailto:your-email@example.com">your-email@example.com</a>

<!-- Update social links -->
<a href="https://github.com/your-username" target="_blank">@YourUsername</a>
<a href="https://linkedin.com/in/your-profile" target="_blank">Visit Profile</a>

<!-- Update location -->
<p>Your City, Country</p>
```

## 🔗 Important Links to Update

1. **Email**: `mailto:email@example.com`
2. **GitHub**: `https://github.com/your-username`
3. **LinkedIn**: `https://linkedin.com/in/your-profile`
4. **Twitter**: `https://twitter.com/your-handle`
5. **Project Links**: Your GitHub repos and live demos

## 🎯 Optional Enhancements

### Add Resume Download Button
Add a button in the hero section:

```html
<a href="path/to/your/resume.pdf" class="btn btn-secondary" download>
    <span>Download Resume</span>
    <i class="fas fa-download"></i>
</a>
```

### Add Blog or Articles Section
Copy the projects section structure and rename it.

### Add Testimonials Section
```html
<section id="testimonials" class="testimonials">
    <div class="container">
        <h2 class="section-title">What People Say</h2>
        <!-- Add testimonial cards -->
    </div>
</section>
```

### Add YouTube Video
In any section:
```html
<iframe width="100%" height="400" src="https://www.youtube.com/embed/VIDEO_ID" 
        frameborder="0" allowfullscreen></iframe>
```

## ✅ Pre-Deployment Checklist

- [ ] All personal info updated
- [ ] All links working and pointing to correct URLs
- [ ] No placeholder text remaining
- [ ] Projects accurately represent your work
- [ ] Skills are honest and accurate
- [ ] Contact info is current
- [ ] Mobile view tested
- [ ] All images/icons display correctly
- [ ] Forms work properly
- [ ] No console errors
- [ ] Page loads in <3 seconds
- [ ] All animations work smoothly

## 🚀 Common Customization Tasks

### Task 1: Add an internship to timeline
```html
<div class="timeline-item">
    <div class="timeline-marker"></div>
    <div class="timeline-content">
        <h3 class="timeline-title">Web Development Intern</h3>
        <p class="timeline-subtitle">XYZ Company - June 2024 to August 2024</p>
        <p class="timeline-description">
            Developed frontend components, improved page load time by 30%, collaborated with team of 5.
        </p>
    </div>
</div>
```

### Task 2: Create a "Featured Project"
```html
<div class="project-card" data-category="django">
    <div class="project-content">
        <span class="project-tag">Featured</span>  <!-- This makes it featured -->
        <h3 class="project-title">Your Best Project</h3>
        <!-- ... rest of project card ... -->
    </div>
</div>
```

### Task 3: Change from Dark to Light Theme
Edit `script.js` line 74:
```javascript
const savedTheme = localStorage.getItem('theme') || 'light';  // Change dark to light
```

### Task 4: Add new filter category
1. In `index.html`, add a new button:
   ```html
   <button class="filter-btn" data-filter="react">React</button>
   ```

2. Update your project cards:
   ```html
   <div class="project-card" data-category="react">
       <!-- ... -->
   </div>
   ```

## 📞 Support Tips

**Problem: Changes not showing?**
- Clear browser cache (Ctrl+Shift+Del)
- Hard refresh (Ctrl+F5)
- Close and reopen browser

**Problem: Styling looks weird?**
- Check CSS file has no syntax errors
- Make sure you didn't delete curly braces
- Try in different browser

**Problem: Form not working?**
- Remember: form is demo only
- Replace with actual backend if needed
- Check email validation in script.js

## 🎉 Final Tips

1. **Keep it Personal**: Use your own voice and story
2. **Be Honest**: Only include accurate information
3. **Focus on Impact**: Show what problems you solved
4. **Regular Updates**: Add new projects as you build them
5. **Get Feedback**: Ask friends and mentors to review
6. **Test Everything**: Check all links and features
7. **Mobile First**: Always test mobile view first

---

**You're all set! Happy customizing! 🚀**

Need more help? Check the main README.md file.
