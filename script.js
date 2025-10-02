const menuButton = document.getElementById('btnMenu');
const menuList = document.getElementById('menuList');


// Add a click event listener to the button
menuButton.addEventListener('click', () => {
    //  alert("clicked");
    menuList.classList.toggle('hidden');

});

