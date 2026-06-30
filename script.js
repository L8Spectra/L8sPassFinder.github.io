const searchButton = document.getElementById("searchButton");
const usernameInput = document.getElementById("username");
const results = document.getElementById("results");
const loading = document.getElementById("loading");

searchButton.addEventListener("click", run);

usernameInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") run();
});

async function run() {
    const username = usernameInput.value.trim();
    if (!username) return;

    setLoading(true);
    clear();

    try {
        const userId = await getUserId(username);

        if (!userId) {
            show("User not found");
            return;
        }

        showUser(username, userId);

    } catch (err) {
        show("Request failed");
        console.error(err);
    } finally {
        setLoading(false);
    }
}

/* =========================
   USERNAME → USER ID
========================= */

async function getUserId(username) {
    const res = await fetch("https://l8spassfinder-github-io.onrender.com/user", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: username
        })
    });

    if (!res.ok) {
        console.error("HTTP ERROR:", res.status);
        return null;
    }

    const data = await res.json();

    console.log("API RESPONSE:", data);

    if (!data.success) return null;

    return data.userId;
}

/* =========================
   UI
========================= */

function showUser(username, id) {
    results.innerHTML = `
        <div class="card">
            <div style="padding:16px;">
                <h3>${escapeHtml(username)}</h3>
                <p>User ID: ${id}</p>
            </div>
        </div>
    `;
}

function show(text) {
    results.innerHTML = `
        <div class="card">
            <div style="padding:16px;">
                <h3>${text}</h3>
            </div>
        </div>
    `;
}

function clear() {
    results.innerHTML = "";
}

function setLoading(state) {
    loading.classList.toggle("hidden", !state);
}

/* =========================
   SAFETY
========================= */

function escapeHtml(str) {
    return str
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}
