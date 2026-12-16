(() => {
    const canvas = document.getElementById("bg-canvas");
    const context = canvas && canvas.getContext("2d");

    if (canvas && context) {
        let width;
        let height;
        let lastScrollY = window.scrollY;
        let scrollVelocity = 0;
        let pointer = { x: null, y: null };
        const particleCount = window.innerWidth < 768 ? 35 : 65;
        const particles = Array.from({ length: particleCount }, () => ({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            vx: (Math.random() - 0.5) * 0.55,
            vy: (Math.random() - 0.5) * 0.55,
            radius: Math.random() * 2.2 + 1.5,
            depth: Math.random() * 0.8 + 0.4
        }));

        const resizeCanvas = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };

        const drawLine = (startX, startY, endX, endY, opacity) => {
            context.beginPath();
            context.moveTo(startX, startY);
            context.lineTo(endX, endY);
            context.strokeStyle = `rgba(29, 78, 216, ${opacity})`;
            context.lineWidth = 1;
            context.stroke();
        };

        const animate = () => {
            context.clearRect(0, 0, width, height);
            scrollVelocity *= 0.88;

            for (let i = 0; i < particles.length; i++) {
                const particle = particles[i];
                particle.x += particle.vx;
                particle.y += particle.vy - scrollVelocity * particle.depth;

                if (particle.x < 0) particle.x = width;
                if (particle.x > width) particle.x = 0;
                if (particle.y < 0) particle.y = height;
                if (particle.y > height) particle.y = 0;

                context.beginPath();
                context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
                context.fillStyle = "rgba(29, 78, 216, 0.35)";
                context.fill();

                for (let j = i + 1; j < particles.length; j++) {
                    const other = particles[j];
                    const distance = Math.hypot(particle.x - other.x, particle.y - other.y);
                    if (distance < 145) {
                        drawLine(particle.x, particle.y, other.x, other.y, (1 - distance / 145) * 0.16);
                    }
                }

                if (pointer.x !== null) {
                    const distance = Math.hypot(particle.x - pointer.x, particle.y - pointer.y);
                    if (distance < 170) {
                        drawLine(particle.x, particle.y, pointer.x, pointer.y, (1 - distance / 170) * 0.32);
                    }
                }
            }

            requestAnimationFrame(animate);
        };

        window.addEventListener("resize", resizeCanvas);
        window.addEventListener("scroll", () => {
            const currentScroll = window.scrollY;
            scrollVelocity = (currentScroll - lastScrollY) * 0.35;
            lastScrollY = currentScroll;
            const header = document.getElementById("main-header");
            if (header) header.classList.toggle("scrolled", currentScroll > 20);
        }, { passive: true });
        window.addEventListener("mousemove", (event) => {
            pointer = { x: event.clientX, y: event.clientY };
        });
        window.addEventListener("mouseout", () => {
            pointer = { x: null, y: null };
        });

        resizeCanvas();
        animate();
    }

    let revealScrollDirection = "down";
    let revealLastScrollY = window.scrollY;

    const revealTarget = (target) => {
        if (target.classList.contains("visible")) {
            revealObserver.unobserve(target);
            return;
        }
        target.classList.add("visible");
        revealObserver.unobserve(target);
    };

    const revealVisibleTargets = () => {
        if (revealScrollDirection !== "down") return;

        document.querySelectorAll(".reveal:not(.visible)").forEach((target) => {
            const rect = target.getBoundingClientRect();
            const visibleHeight = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
            const visibleRatio = rect.height > 0 ? visibleHeight / rect.height : 0;
            if (visibleRatio >= 0.08) revealTarget(target);
        });
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting && revealScrollDirection === "down") revealTarget(entry.target);
        });
    }, { threshold: 0.08 });

    window.addEventListener("scroll", () => {
        const currentScrollY = window.scrollY;
        if (currentScrollY > revealLastScrollY) {
            revealScrollDirection = "down";
            revealVisibleTargets();
        } else if (currentScrollY < revealLastScrollY) {
            revealScrollDirection = "up";
        }
        revealLastScrollY = currentScrollY;
    }, { passive: true });

    document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

    const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
    const mobileMenu = document.getElementById("mobile-nav");
    if (mobileMenuToggle && mobileMenu) {
        const updateMenuLabel = (isOpen) => {
            const label = isOpen ? "Close navigation menu" : "Open navigation menu";
            mobileMenuToggle.setAttribute(
                "aria-label",
                window.YSI18n ? window.YSI18n.translate(label) : label
            );
        };
        const closeMobileMenu = () => {
            mobileMenu.classList.remove("open");
            mobileMenuToggle.setAttribute("aria-expanded", "false");
            updateMenuLabel(false);
        };

        mobileMenuToggle.addEventListener("click", () => {
            const isOpen = mobileMenu.classList.toggle("open");
            mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
            updateMenuLabel(isOpen);
        });
        window.addEventListener("ys-language-change", () => {
            updateMenuLabel(mobileMenu.classList.contains("open"));
        });
        mobileMenu.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", closeMobileMenu);
        });
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") closeMobileMenu();
        });
        document.addEventListener("click", (event) => {
            if (!mobileMenu.contains(event.target) && !mobileMenuToggle.contains(event.target)) {
                closeMobileMenu();
            }
        });
        window.addEventListener("resize", () => {
            if (window.innerWidth >= 900) closeMobileMenu();
        });
    }

    window.YSOpenVoiceAssistant = (summary) => {
        if (typeof summary !== "string" || !summary.trim()) {
            console.error("The section summary is required to open the AI Assistant.");
            return;
        }

        const homepage = new URL("index.html", window.location.href);
        homepage.searchParams.set("voiceSummary", summary);
        window.location.assign(homepage.href);
    };
})();
