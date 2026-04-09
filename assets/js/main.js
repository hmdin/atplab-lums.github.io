document.addEventListener("DOMContentLoaded", function () {
    const navLinks = document.querySelectorAll(".site-nav a");

    navLinks.forEach(link => {
        link.addEventListener("click", function () {
            navLinks.forEach(item => item.classList.remove("active"));
            this.classList.add("active");
        });
    });

    function syncHeroPanelHeights() {
        const bookWrap = document.querySelector(".book-3d-wrap");
        const introBlock = document.querySelector(".intro-block");
        const kicker = document.querySelector(".book-kicker");

        if (!bookWrap || !introBlock) {
            return;
        }

        if (window.innerWidth <= 900) {
            bookWrap.style.removeProperty("--book-match-height");
            return;
        }

        const introHeight = Math.ceil(introBlock.getBoundingClientRect().height);

        let kickerSpace = 0;
        if (kicker) {
            const kickerRect = kicker.getBoundingClientRect();
            const kickerStyles = window.getComputedStyle(kicker);
            kickerSpace = Math.ceil(
                kickerRect.height +
                parseFloat(kickerStyles.marginTop || "0") +
                parseFloat(kickerStyles.marginBottom || "0")
            );
        }

        const coverHeight = Math.max(introHeight - kickerSpace, 0);

        if (coverHeight > 0) {
            bookWrap.style.setProperty("--book-match-height", `${coverHeight}px`);
        }
    }

    syncHeroPanelHeights();
    window.addEventListener("load", syncHeroPanelHeights);
    window.addEventListener("resize", syncHeroPanelHeights);
});
