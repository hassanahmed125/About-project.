const tabs = document.querySelectorAll(".tab-btn");
    const contents = document.querySelectorAll(".content");

    tabs.forEach(tab => {
      tab.addEventListener("click", () => {
        // remove active class from all
        tabs.forEach(btn => btn.classList.remove("active"));
        contents.forEach(c => c.classList.remove("active"));

        // add to clicked tab
        tab.classList.add("active");
        const target = document.getElementById(tab.dataset.tab);
        target.classList.add("active");
      });
    });