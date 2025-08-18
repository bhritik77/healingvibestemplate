const btn = document.getElementById('menu-btn');
    const menu = document.getElementById('mobile-menu');
    btn.addEventListener('click', () => {
      menu.classList.toggle('hidden');
    });

   
  function showContent(index) {
    document.querySelectorAll(".md\\:block .content").forEach(el => el.classList.add("hidden"));
    document.getElementById(`content-${index}`).classList.remove("hidden");

    document.querySelectorAll("button[id^='btn-']").forEach(el => {
      el.classList.remove("bg-[#783766]", "text-white", "shadow-md");
      el.classList.add("bg-gray-100", "text-[#783766]");
    });

    let activeBtn = document.getElementById(`btn-${index}`);
    activeBtn.classList.add("bg-[#783766]", "text-white", "shadow-md");
    activeBtn.classList.remove("bg-gray-100", "text-[#783766]");
  }

  function toggleContent(index) {
    let content = document.getElementById(`accordion-${index}`);
    let isOpen = !content.classList.contains("hidden");
    document.querySelectorAll("[id^='accordion-']").forEach(el => el.classList.add("hidden"));
    if (!isOpen) content.classList.remove("hidden");

    if (window.innerWidth >= 768) {
      showContent(index);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (window.innerWidth >= 768) {
      showContent(0);
    }
  });


