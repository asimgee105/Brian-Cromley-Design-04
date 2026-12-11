# Brian Cromley — Walk-In Experience (Design 04)

A static, multi-page approval concept for Brian Cromley. The homepage opens with a short XAB Club / Vortex-branded loading moment, then a generated eight-frame businessman walk-in: he approaches from a distant scale, takes several steps and settles into a standing pose. The walk plays once per browser session and holds the final frame.

## Run locally

1. Extract the ZIP.
2. Open a terminal in this folder.
3. Run `python -m http.server 8000` (or use VS Code Live Server).
4. Visit `http://localhost:8000`.

No Composer, Node, database or build step is required.

## Pages

- `index.html` — Home / animated walk-in hero
- `about.html` — About Me
- `business.html` — Our Business (XAB Club + Vortex information placeholder)
- `how-it-works.html` — How It Works
- `success-stories.html` — Success Stories
- `join.html` — Join My Team
- `contact.html` — Contact & Support
- `legal/` — Privacy, Terms and Risk Disclosure drafts

## Motion system

- The homepage uses `assets/images/brian-walk-atlas.png`, an 8-frame 4×2 sprite atlas. The canvas animation shows the walk-in once, then keeps the last standing pose visible.
- The first-visit loading panel carries only the BC identity, XAB Club and Vortex Capital AI wordmarks.
- XAB-related diamond/network accents and Vortex-style orbital rings animate subtly in the background. No unrelated people or decorative product objects are included.
- Existing scroll reveals in `site.js` continue to enter and reverse as sections leave/enter the viewport.
- `prefers-reduced-motion` disables the intro animation and decorative loops.

## Responsive and 4K notes

The layout includes wide-screen / 4K scaling, tablet and mobile breakpoints. The businessman is drawn into a canvas without cropping the sprite frame. The generated walk sequence is a visual concept based on the supplied portrait; it is not captured footage of Brian actually walking. For a perfect likeness, replace the sprite with an approved video of Brian walking.

## Content and approval boundaries

The page structure and main content follow the supplied seven-page Brian Cromley brief. The 10X Diamond Executive, 2X Blue Diamond Executive and Worldwide First labels are shown as represented in the supplied artwork and require written confirmation before publication.

Vortex Capital AI is presented as a related brand identity only; its official description, features, terms and destination URLs remain owner-approval placeholders. The referral URL, QR code, contact details, media, testimonials and social URLs also remain placeholders until supplied and verified. No income, trading return or financial outcome is promised.

Contact form, FAQ assistant and registration controls are front-end demos only. No data is sent or stored. This is an approval design, not a deployed live site.
