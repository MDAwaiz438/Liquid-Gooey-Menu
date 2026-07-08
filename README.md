# Liquid Gooey Menu 💧🪄

An impossible "Liquid Metal" UI component built for the **30 Days 30 Best UI Challenge** (Day 7). 
This project demonstrates how to create a highly viral, gooey, liquid stretching effect using advanced SVG Alpha masking and CSS transforms.

## Features
- **Liquid Glass Aesthetic:** Uses CSS inset shadows and vibrant backgrounds to simulate dark 3D glass droplets.
- **Pure SVG Math:** Achieves the liquid stretching effect using `feGaussianBlur` and `feColorMatrix`—an effect impossible to achieve with CSS alone!
- **Interactive:** Built with clean HTML, CSS, and vanilla JS for a flawless user experience.

## How it works
The secret to the liquid effect lies in the SVG filter inside `index.html`. It blurs the buttons together so their colors bleed, and then uses a color matrix on the alpha channel to sharpen the transparent edges into a hard surface tension line. 

## Run Locally
1. Clone the repository.
2. Open `index.html` in your browser, or run a local server (e.g. `python -m http.server`).
3. Click the main button and enjoy the satisfying liquid physics!

*Built for the 30 Days 30 Best UI Challenge.*
