# Abhishek Tripathi - Portfolio Website

A professional, responsive portfolio website for Abhishek Tripathi, a passionate Graphic Designer and Visual Communicator.

## Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Interactive Portfolio**: Expandable portfolio cards with image galleries
- **Smooth Scrolling**: Enhanced navigation with smooth scrolling effects
- **Contact Form**: Working contact form with validation
- **Mobile-First**: Optimized for mobile devices with hamburger navigation
- **Performance Optimized**: Fast loading with optimized assets
- **SEO Friendly**: Proper meta tags and semantic HTML structure

## Tech Stack

- **HTML5**: Semantic markup structure
- **CSS3**: Modern CSS with custom properties and Grid/Flexbox
- **JavaScript**: Vanilla JS for interactivity and animations
- **Font Awesome**: Icon library for UI elements
- **Google Fonts**: Inter and Playfair Display fonts

## Project Structure

```
├── index.html              # Main HTML file
├── css/
│   ├── base.css            # CSS variables, reset, typography
│   ├── layout.css          # Layout styles, navigation, sections
│   ├── components.css      # Reusable components (buttons, forms, modals)
│   └── portfolio.css       # Portfolio-specific styles
├── js/
│   └── main.js            # Main JavaScript functionality
├── portfolio_images/       # Portfolio image assets
│   ├── Banner/
│   ├── Brochure/
│   ├── Dangler/
│   ├── Illustrator_design/
│   ├── Letterhead/
│   ├── Logo/
│   ├── Packaging/
│   ├── Photoshop_design/
│   ├── Poster/
│   └── Visiting_card/
└── resume/
    └── abhishek-resume.pdf
```

## Hosting on GitHub Pages

1. **Create a GitHub Repository**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Portfolio website"
   git remote add origin https://github.com/yourusername/your-portfolio.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**:
   - Go to your repository settings
   - Scroll to "Pages" section
   - Select "Deploy from a branch"
   - Choose "main" branch and "/ (root)" folder
   - Click Save

3. **Access Your Site**:
   - Your site will be available at: `https://yourusername.github.io/your-portfolio`

## Portfolio Categories

The website showcases work across 10 different design categories:

1. **Banner Design** - Promotional banners
2. **Brochure Design** - Business brochures
3. **Dangler Design** - Retail danglers
4. **Illustrator Design** - Vector illustrations
5. **Letterhead Design** - Corporate stationery
6. **Logo Design** - Brand identity
7. **Packaging Design** - Product packaging
8. **Photoshop Design** - Digital artwork
9. **Poster Design** - Event and campaign posters
10. **Visiting Card Design** - Business cards

## Customization

### Adding New Portfolio Items

1. Add your images to the appropriate folder in `portfolio_images/`
2. Update the `portfolioData` object in `js/main.js`:
   ```javascript
   banner: [
     { src: 'portfolio_images/Banner/your-new-image.jpg', alt: 'Description' },
     // ... existing images
   ]
   ```

### Updating Personal Information

- Edit the HTML content in `index.html`
- Update contact information, skills, education details
- Replace the resume PDF in the `resume/` folder

### Modifying Colors and Styling

- Update CSS custom properties in `css/base.css`:
  ```css
  :root {
    --primary-color: #your-color;
    --secondary-color: #your-color;
    /* ... other variables */
  }
  ```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Optimized images with lazy loading
- Minimal JavaScript bundle
- CSS Grid and Flexbox for efficient layouts
- Smooth animations with CSS transforms
- Responsive images for different screen sizes

## Contact Form

The contact form is currently set up with client-side validation. To make it functional:

1. **Option 1**: Use a service like Formspree, Netlify Forms, or EmailJS
2. **Option 2**: Implement server-side form handling
3. **Option 3**: Integrate with a backend API

## SEO Optimization

- Semantic HTML structure
- Meta tags for social sharing
- Proper heading hierarchy
- Alt text for all images
- Structured data markup ready

## Accessibility

- ARIA labels where appropriate
- Keyboard navigation support
- Color contrast compliance
- Screen reader friendly structure
- Focus management for modals

## License

This project is open source and available under the [MIT License](LICENSE).

## Credits

- **Design & Development**: Custom design and development
- **Icons**: Font Awesome
- **Fonts**: Google Fonts (Inter, Playfair Display)
- **Images**: Portfolio images by Abhishek Tripathi

---

**Abhishek Tripathi**  
Graphic Designer | Visual Communicator  
📧 abhishektripathi6302@gmail.com  
📱 +91 7208040718
