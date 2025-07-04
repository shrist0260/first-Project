document.getElementById(icons).addEventListener('click', function() {
    var dropdown = document.getElementById('icons');
    if (dropdown.style.display === 'block') {
        dropdown.style.display = 'none';
    } else {
        dropdown.style.display = 'block';
    }
});