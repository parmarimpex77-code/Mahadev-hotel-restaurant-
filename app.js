(() => {
  const categories = window.MAHADEV_MENU;
  const nav = document.getElementById("category-nav");
  const content = document.getElementById("menu-content");
  const formatter = new Intl.NumberFormat("en-IN");

  categories.forEach((category, index) => {
    const id = `category-${index}`;
    const link = document.createElement("a");
    link.className = "category-link";
    link.href = `#${id}`;
    link.textContent = category.name;
    nav.append(link);

    const section = document.createElement("section");
    section.className = "menu-category";
    section.id = id;
    section.setAttribute("aria-labelledby", `${id}-title`);
    const heading = document.createElement("div");
    heading.className = "category-heading";
    heading.innerHTML = `<span class="category-number">${String(index + 1).padStart(2, "0")}</span>`;
    const title = document.createElement("h3");
    title.className = "category-title";
    title.id = `${id}-title`;
    title.textContent = category.name;
    heading.append(title);
    const rule = document.createElement("span");
    rule.className = "heading-rule";
    rule.setAttribute("aria-hidden", "true");
    heading.append(rule);

    const list = document.createElement("ul");
    list.className = "dish-list";
    category.items.forEach(([name, price]) => {
      const item = document.createElement("li");
      item.className = "dish";
      const dishName = document.createElement("span");
      dishName.className = "dish-name";
      dishName.textContent = name;
      const dottedRule = document.createElement("span");
      dottedRule.className = "dish-dots";
      dottedRule.setAttribute("aria-hidden", "true");
      const dishPrice = document.createElement("span");
      dishPrice.className = "dish-price";
      dishPrice.textContent = `₹${formatter.format(price)}`;
      item.append(dishName, dottedRule, dishPrice);
      list.append(item);
    });
    section.append(heading, list);
    content.append(section);
  });

  const categoryLinks = [...nav.querySelectorAll(".category-link")];
  const sections = [...content.querySelectorAll(".menu-category")];
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const active = categoryLinks.find((link) => link.hash === `#${entry.target.id}`);
          categoryLinks.forEach((link) => link.classList.toggle("is-active", link === active));
        }
      });
    }, { rootMargin: "-22% 0px -68% 0px" });
    sections.forEach((section) => observer.observe(section));
  }

  document.getElementById("year").textContent = new Date().getFullYear();
})();
