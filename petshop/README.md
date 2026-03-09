# PetShop Website

This is a simple static website built with HTML, CSS, and JavaScript. It showcases a pet shop with featured pets, an about section, and a contact form.

## Viewing Locally

You can view the site in your browser directly by opening `index.html`. For a better experience (to avoid CORS issues with JavaScript), serve it using a simple HTTP server:

### Using Python

```powershell
cd "C:\Users\91827\Desktop\Arhit gittest\petshop"
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

### Using Node.js

If you have Node.js installed, run:

```powershell
npm install -g serve
serve .
```

### Deploying to GitHub Pages

1. Initialize a git repository in the `petshop` folder.
2. Commit all files.
3. Push to a GitHub repository.
4. In the repo settings, enable GitHub Pages from the `main` branch or `gh-pages` branch.

Your site will be available at `https://<username>.github.io/<repo>/`.

## Next Steps

- Customize and add more content.
- Add real backend integration for the contact form.
- Use a hosting provider like Netlify, Vercel, or GitHub Pages for production deployment.