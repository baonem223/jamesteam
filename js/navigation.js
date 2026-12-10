document.addEventListener("DOMContentLoaded", function () {

    const navigationItems = [
        {
            name: "Home",
            link: "index.html"
        },
        {
            name: "Technical Audit",
            link: "technical-audit.html"
        },
        {
            name: "UI/UX Audit",
            link: "ux-audit.html"
        },
        {
            name: "SEO Audit",
            link: "seo-audit.html"
        },
        {
            name: "Display Ads",
            link: "display-ads.html"
        },
        {
            name: "Landing Page",
            link: "landing.html"
        },
        {
            name: "Email Marketing",
            link: "email.html"
        }
    ];

    const navigation = document.getElementById("primary-nav");

    if (navigation) {

        const navList = document.createElement("ul");

        const currentPage =
            window.location.pathname.split("/").pop() || "index.html";

        navigationItems.forEach(function (item) {

            const listItem = document.createElement("li");

            const link = document.createElement("a");

            link.textContent = item.name;
            link.href = item.link;

            if (currentPage === item.link) {
                link.classList.add("active");
            }

            listItem.appendChild(link);
            navList.appendChild(listItem);
        });

        navigation.appendChild(navList);
    }


    const year = document.getElementById("current-year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

});
