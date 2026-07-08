const mainBtn = document.getElementById('mainBtn');
const menu = document.querySelector('.menu');

// Toggle the active class on the menu to trigger the liquid CSS transforms
mainBtn.addEventListener('click', () => {
    menu.classList.toggle('active');
});

// Add functionality to the sub-buttons
const menuItems = document.querySelectorAll('.menu-item');
menuItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        // Optional: you can close the menu when an item is clicked
        // menu.classList.remove('active');
        
        // Show which button was clicked (just for demonstration)
        const iconName = item.querySelector('ion-icon').getAttribute('name');
        console.log(`Action triggered: ${iconName}`);
    });
});
