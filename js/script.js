/* =========================================================
   META CITY RP — WEBSITE JAVASCRIPT
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       MOBILE MENU
       ===================================================== */

    const menuBtn = document.getElementById("menuBtn");
    const mobileMenu = document.getElementById("mobileMenu");

    if (menuBtn && mobileMenu) {

        menuBtn.addEventListener("click", () => {

            mobileMenu.classList.toggle("active");

            if (mobileMenu.classList.contains("active")) {
                menuBtn.textContent = "✕";
            } else {
                menuBtn.textContent = "☰";
            }

        });


        /* Close menu when clicking a link */

        const mobileLinks =
            mobileMenu.querySelectorAll("a");

        mobileLinks.forEach(link => {

            link.addEventListener("click", () => {

                mobileMenu.classList.remove("active");

                menuBtn.textContent = "☰";

            });

        });

    }


    /* =====================================================
       PLAYER COUNT ANIMATION
       ===================================================== */

    const playerCount =
        document.getElementById("playerCount");

    if (playerCount) {

        const target = 428;

        let current = 0;

        const duration = 1600;

        const startTime = performance.now();

        function animatePlayers(currentTime) {

            const progress =
                Math.min(
                    (currentTime - startTime) / duration,
                    1
                );

            current =
                Math.floor(
                    progress * target
                );

            playerCount.textContent =
                current.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(
                    animatePlayers
                );
            }

        }

        requestAnimationFrame(
            animatePlayers
        );

    }


    /* =====================================================
       SMOOTH SCROLL
       ===================================================== */

    const links =
        document.querySelectorAll(
            'a[href^="#"]'
        );

    links.forEach(link => {

        link.addEventListener("click", event => {

            const targetId =
                link.getAttribute("href");

            if (
                !targetId ||
                targetId === "#"
            ) {
                return;
            }

            const target =
                document.querySelector(targetId);

            if (!target) {
                return;
            }

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });


    /* =====================================================
       SCROLL REVEAL
       ===================================================== */

    const revealElements =
        document.querySelectorAll(
            ".section, .feature-card, .rule-item, .community-box"
        );

    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "visible"
                        );

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


    revealElements.forEach(element => {

        element.classList.add(
            "reveal"
        );

        observer.observe(element);

    });


    /* =====================================================
       NAVBAR SCROLL EFFECT
       ===================================================== */

    const navbar =
        document.querySelector(".navbar");

    if (navbar) {

        window.addEventListener(
            "scroll",
            () => {

                if (window.scrollY > 50) {

                    navbar.classList.add(
                        "scrolled"
                    );

                } else {

                    navbar.classList.remove(
                        "scrolled"
                    );

                }

            }
        );

    }


    /* =====================================================
       RANDOM PLAYER COUNT
       
       Temporary demo system.
       Later we can replace this with your
       actual game/server API.
       ===================================================== */

    function updatePlayerCount() {

        if (!playerCount) {
            return;
        }

        const minimum = 380;
        const maximum = 470;

        const randomPlayers =
            Math.floor(
                Math.random() *
                (maximum - minimum + 1)
            ) + minimum;

        playerCount.textContent =
            randomPlayers.toLocaleString();

    }


    /* Update every 15 seconds */

    setInterval(
        updatePlayerCount,
        15000
    );


    /* =====================================================
       BUTTON RIPPLE EFFECT
       ===================================================== */

    const buttons =
        document.querySelectorAll(
            ".primary-btn, .secondary-btn"
        );

    buttons.forEach(button => {

        button.addEventListener(
            "click",
            function(event) {

                const ripple =
                    document.createElement(
                        "span"
                    );

                ripple.classList.add(
                    "button-ripple"
                );

                const rect =
                    button.getBoundingClientRect();

                ripple.style.left =
                    `${event.clientX - rect.left}px`;

                ripple.style.top =
                    `${event.clientY - rect.top}px`;

                button.appendChild(ripple);

                setTimeout(() => {

                    ripple.remove();

                }, 600);

            }
        );

    });


    /* =====================================================
       CURRENT YEAR
       ===================================================== */

    const yearElements =
        document.querySelectorAll(
            "[data-current-year]"
        );

    yearElements.forEach(element => {

        element.textContent =
            new Date().getFullYear();

    });


    /* =====================================================
       CONSOLE MESSAGE
       ===================================================== */

    console.log(
        "%c META CITY RP ",
        "background:#d7ff3f;color:#000;font-size:18px;font-weight:bold;padding:8px;"
    );

    console.log(
        "%c Your city. Your story. ",
        "color:#d7ff3f;font-size:14px;"
    );

});
