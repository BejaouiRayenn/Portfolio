document.addEventListener("DOMContentLoaded", () => {
  const contactBtn = document.getElementById("contact-btn");
  const contactInfo = document.getElementById("contact-info");

  contactBtn.addEventListener("click", () => {
    contactInfo.classList.toggle("hidden");
  });
  const projectBtns = document.querySelectorAll(".view-detail");
  const projectDetail = document.getElementById("project-detail");

  projectBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const title = btn.dataset.title;
      const desc = btn.dataset.desc;
      projectDetail.innerHTML = `
        <h3>${title}</h3>
        <p>${desc}</p>
      `;
      projectDetail.classList.remove("hidden");
    });
  });

});