const toggleBtn = document.querySelector(".toggleBtn");

toggleBtn.addEventListener("click", () => {
    toggleBtn.classList.toggle('active');
    console.log("clicked")
    
    document.body.classList.toggle("dark")
})