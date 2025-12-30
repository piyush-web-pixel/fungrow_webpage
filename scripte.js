const navLinks = document.querySelectorAll('#navlist a');

navLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    // Remove 'active' class from all links
    navLinks.forEach(l => l.classList.remove('active'));
    
    // Add 'active' class to the clicked link
    this.classList.add('active');
  });
});