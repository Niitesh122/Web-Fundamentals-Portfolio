// ==========================
// MAIN JAVASCRIPT FILE
// ==========================

document.addEventListener("DOMContentLoaded", function () {
    console.log("JS Loaded Successfully");

    // ==========================
    // DARK MODE TOGGLE
    // ==========================
    const themeBtn = document.getElementById("theme-toggle");

    if (themeBtn) {
        const savedTheme = localStorage.getItem("theme");

        if (savedTheme === "dark-mode") {
            document.body.classList.add("dark-mode");
        }

        themeBtn.addEventListener("click", function () {
            document.body.classList.toggle("dark-mode");

            if (document.body.classList.contains("dark-mode")) {
                localStorage.setItem("theme", "dark-mode");
            } else {
                localStorage.removeItem("theme");
            }
        });
    }

    // ==========================
    // MOBILE MENU TOGGLE
    // ==========================
    const menuBtn = document.getElementById("menu-toggle");
    const navMenu = document.querySelector("nav ul");

    if (menuBtn && navMenu) {
        menuBtn.addEventListener("click", function () {
            navMenu.classList.toggle("active");
        });
    }

    // ==========================
    // CLICK COUNTER
    // ==========================
    const counterDisplay = document.getElementById("counter");
    const increaseBtn = document.getElementById("increase-btn");
    const resetBtn = document.getElementById("reset-btn");

    let count = 0;

    if (counterDisplay && increaseBtn && resetBtn) {
        increaseBtn.addEventListener("click", function () {
            count++;
            counterDisplay.textContent = count;
        });

        resetBtn.addEventListener("click", function () {
            count = 0;
            counterDisplay.textContent = count;
        });
    }

    // ==========================
    // ROCK PAPER SCISSORS
    // ==========================
    const rpsButtons = document.querySelectorAll(".rps-btn");
    const resultDisplay = document.getElementById("rps-result");

    if (rpsButtons.length > 0 && resultDisplay) {
        rpsButtons.forEach(button => {
            button.addEventListener("click", function () {
                const userChoice = button.getAttribute("data-choice");
                const choices = ["rock", "paper", "scissors"];
                const computerChoice = choices[Math.floor(Math.random() * choices.length)];

                let result = "";

                if (userChoice === computerChoice) {
                    result = "It's a draw!";
                } else if (
                    (userChoice === "rock" && computerChoice === "scissors") ||
                    (userChoice === "paper" && computerChoice === "rock") ||
                    (userChoice === "scissors" && computerChoice === "paper")
                ) {
                    result = "You win!";
                } else {
                    result = "You lose!";
                }

                resultDisplay.textContent = `You chose ${userChoice}, computer chose ${computerChoice}. ${result}`;
            });
        });
    }

    // ==========================
    // BUZZWORD GENERATOR
    // ==========================
    const buzzwordBtn = document.getElementById("buzzword-btn");
    const buzzwordDisplay = document.getElementById("buzzword-display");

    const buzzwords = [
        "Synergy",
        "Leverage",
        "Ecosystem",
        "Paradigm",
        "Blockchain",
        "Disruptive",
        "AI-driven",
        "Scalable",
        "Innovative",
        "Cloud-native"
    ];

    if (buzzwordBtn && buzzwordDisplay) {
        buzzwordBtn.addEventListener("click", function () {
            const randomBuzzword = buzzwords[Math.floor(Math.random() * buzzwords.length)];
            buzzwordDisplay.textContent = randomBuzzword;
        });
    }

    // ==========================
    // FLATLAND ANIMATION
    // ==========================
    const canvas = document.getElementById("flatland-animation");

    if (canvas) {
        const ctx = canvas.getContext("2d");
        let x = 0;
        let speed = 2;

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = "#f59e0b";
            ctx.fillRect(x, 75, 50, 50);

            x += speed;

            if (x + 50 >= canvas.width || x <= 0) {
                speed = -speed;
            }

            requestAnimationFrame(animate);
        }

        animate();
    }

    // ==========================
    // FETCH REAL POSTS FROM API
    // ==========================
    const fetchPostsBtn = document.getElementById("fetch-posts-btn");
    const postsContainer = document.getElementById("posts-container");

    if (fetchPostsBtn && postsContainer) {
        fetchPostsBtn.addEventListener("click", async function () {
            postsContainer.innerHTML = "<p>Loading real posts...</p>";

            try {
                const response = await fetch("https://dev.to/api/articles?per_page=5");

                if (!response.ok) {
                    throw new Error("Failed to fetch posts");
                }

                const posts = await response.json();
                postsContainer.innerHTML = "";

                posts.forEach(post => {
                    const postDiv = document.createElement("div");
                    postDiv.classList.add("post");

                    postDiv.innerHTML = `
                        <h3>${post.title}</h3>
                        <p>${post.description || "No description available."}</p>
                        <a href="${post.url}" target="_blank" rel="noopener noreferrer">Read Full Post</a>
                    `;

                    postsContainer.appendChild(postDiv);
                });
            } catch (error) {
                postsContainer.innerHTML = "<p>Failed to fetch real posts. Please try again.</p>";
                console.error("Error fetching posts:", error);
            }
        });
    }
});