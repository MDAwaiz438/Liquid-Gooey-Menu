# Glassmorphism Login Form 🪟✨

A modern, sleek UI component featuring a **Glassmorphism Login Form** paired with a beautiful animated **Mesh Gradient** (Aurora) background.

## 🛠️ Built With (What it's made of)
- **HTML5**: For the semantic structure of the login form and loader.
- **CSS3**: Uses `backdrop-filter` for the frosted glass effect, flexbox, and keyframe animations for the floating shapes and loading spinner.
- **Vanilla JavaScript**: Handles the form submission simulation and the smooth transition from the loading screen to the main UI.

## ⚙️ How it works
- **Glassmorphism Effect**: The `.glass-container` uses `backdrop-filter: blur(16px)` along with a semi-transparent background color and a subtle white border to create the realistic illusion of frosted glass.
- **Mesh Gradient Background**: Behind the glass, three separate `div` elements with heavy `blur(80px)` filters and CSS `linear-gradient` backgrounds animate dynamically using infinite `@keyframes`, creating a shifting aurora effect.
- **Loading Screen Transition**: On page load, a custom spinner covers the screen. A JavaScript `setTimeout` function waits for 2.5 seconds before fading out the loader and dynamically adding a `.show` class to the login form, triggering a smooth slide-up CSS transition.

## 🚀 How to Install & Run
Since this project uses plain HTML, CSS, and JS, there are no dependencies to install or build steps required.

1. **Clone the repository**:
   ```bash
   git clone https://github.com/MDAwaiz438/Glassmorphism-Login.git
   ```
2. **Open the project**:
   Navigate into the folder and simply double-click the `index.html` file to open it in any modern web browser.
   *(Alternatively, you can use a local development server like VS Code's Live Server).*
