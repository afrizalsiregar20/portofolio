/* ==================================================
   PORTFOLIO SCRIPT
   hdaa portfolio
================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================
       ELEMENTS
    ========================================== */

    const navToggle = document.querySelector(".nav-toggle");
    const navLinks = document.querySelector(".nav-links");
    const header = document.querySelector("header");

    const filterButtons =
        document.querySelectorAll(".filter-btn");

    const workCards =
        document.querySelectorAll(".work-card");

    const sections =
        document.querySelectorAll("section");

    const navItems =
        document.querySelectorAll(".nav-links a");

    const heroVisual =
        document.querySelector(".hero-visual");



    /* ==========================================
       MOBILE NAVIGATION
    ========================================== */

    if (navToggle && navLinks) {

        navToggle.addEventListener("click", () => {

            navLinks.classList.toggle("show");

            const expanded =
                navToggle.getAttribute("aria-expanded") === "true";

            navToggle.setAttribute(
                "aria-expanded",
                !expanded
            );

        });

    }



    /* ==========================================
       CLOSE MOBILE MENU AFTER CLICK
    ========================================== */

    navItems.forEach(link => {

        link.addEventListener("click", () => {

            if (window.innerWidth <= 900) {

                navLinks.classList.remove("show");

                navToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        });

    });



    /* ==========================================
       WORK FILTER
    ========================================== */

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const filter =
                button.dataset.filter;

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            workCards.forEach(card => {

                const type =
                    card.dataset.type;

                if (
                    filter === "all" ||
                    filter === type
                ) {

                    card.style.display = "block";

                    setTimeout(() => {
                        card.style.opacity = "1";
                        card.style.transform =
                            "translateY(0)";
                    }, 10);

                } else {

                    card.style.opacity = "0";
                    card.style.transform =
                        "translateY(20px)";

                    setTimeout(() => {
                        card.style.display = "none";
                    }, 200);

                }

            });

        });

    });



    /* ==========================================
       HEADER SCROLL EFFECT
    ========================================== */

    function handleHeader() {

        if (window.scrollY > 50) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }

    handleHeader();

    window.addEventListener(
        "scroll",
        handleHeader
    );



    /* ==========================================
       ACTIVE MENU ON SCROLL
    ========================================== */

    function updateActiveNav() {

        let currentSection = "";

        sections.forEach(section => {

            const top =
                section.offsetTop - 150;

            const height =
                section.offsetHeight;

            if (
                window.scrollY >= top &&
                window.scrollY < top + height
            ) {

                currentSection =
                    section.getAttribute("id");

            }

        });

        navItems.forEach(link => {

            link.classList.remove("active");

            const href =
                link.getAttribute("href");

            if (href === "#" + currentSection) {

                link.classList.add("active");

            }

        });

    }

    updateActiveNav();

    window.addEventListener(
        "scroll",
        updateActiveNav
    );



    /* ==========================================
       REVEAL ON SCROLL
    ========================================== */

    const revealElements =
        document.querySelectorAll(
            ".section, .work-card, .skill-group, .art-thumb, .commission-info"
        );

    const revealObserver =
        new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "revealed"
                        );

                    }

                });

            },

            {
                threshold: 0.15
            }

        );

    revealElements.forEach(element => {

        revealObserver.observe(element);

    });



    /* ==========================================
       HERO PARALLAX
    ========================================== */

    function parallaxHero() {

        if (!heroVisual) return;

        const y =
            window.scrollY * 0.12;

        heroVisual.style.transform =
            `translateY(${y}px)`;

    }

    window.addEventListener(
        "scroll",
        parallaxHero
    );



    /* ==========================================
       SMOOTH SCROLL
    ========================================== */

    document
        .querySelectorAll('a[href^="#"]')
        .forEach(anchor => {

            anchor.addEventListener(
                "click",
                function (e) {

                    const targetId =
                        this.getAttribute("href");

                    if (targetId === "#") return;

                    const target =
                        document.querySelector(
                            targetId
                        );

                    if (!target) return;

                    e.preventDefault();

                    window.scrollTo({

                        top:
                            target.offsetTop - 80,

                        behavior: "smooth"

                    });

                }
            );

        });



    /* ==========================================
       HERO STATS COUNTER
    ========================================== */

    const stats =
        document.querySelectorAll(".stat-num");

    let counterStarted = false;

    function startCounter() {

        if (counterStarted) return;

        const heroStats =
            document.querySelector(
                ".hero-stats"
            );

        if (!heroStats) return;

        const position =
            heroStats.getBoundingClientRect().top;

        if (position < window.innerHeight - 100) {

            counterStarted = true;

            stats.forEach(stat => {

                const text =
                    stat.textContent;

                const target =
                    parseInt(text);

                if (isNaN(target)) return;

                let count = 0;

                const speed =
                    target / 40;

                const timer =
                    setInterval(() => {

                        count += speed;

                        if (count >= target) {

                            stat.textContent =
                                text;

                            clearInterval(timer);

                        } else {

                            stat.textContent =
                                Math.floor(count);

                        }

                    }, 25);

            });

        }

    }

    startCounter();

    window.addEventListener(
        "scroll",
        startCounter
    );

});