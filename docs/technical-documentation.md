# Technical Documentation – Personal Portfolio

## Architecture Overview

- **Frontend**: Vanilla HTML5, CSS3 (Flexbox/Grid), ES6 JavaScript
- **Responsive**: Mobile-first with breakpoints at 768px
- **State Management**: LocalStorage for theme preference
- **Interactivity**: Intersection Observer, dynamic typing effect, form validation

## Key Features & Implementation

### Dark/Light Mode
Toggles via CSS custom properties (`.dark-mode` class) with persistence using `localStorage`.

### AI-Enhanced Tip Box
Random productivity tips preset (could integrate OpenAI API by replacing `tips` array with a fetch call to `/api/tip`).

### Performance Optimizations
- Compressed images using Squoosh (target size <200KB each)
- Async loading for non-critical JavaScript
- CSS only for animations (avoid layout thrashing)

## Testing Strategy

- **Devices**: Chrome DevTools (iPhone 12, Pixel 5), Firefox, Safari (Desktop)
- **Validators**: W3C HTML/CSS validators, Lighthouse scores >90
- **Edge Cases**: Empty form submission, invalid email, missing images

## Known Issues & Future Work

- Contact form requires backend (currently simulated). Planned: Deploy serverless function via Netlify.
- AI tip content static – future: implement real ChatGPT API with rate limiting.
- Add unit tests for form validation using Jest.

## Deployment

Hosted on GitHub Pages: `https://github.com/GhaziAlansari/202180270-GhaziAlansari-assignment4.git`