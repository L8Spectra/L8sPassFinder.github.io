const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

/* =========================
   HEALTH CHECK
========================= */

app.get("/", (req, res) => {
    res.json({ status: "ok" });
});

/* =========================
   USERNAME → USER ID
========================= */

app.post("/user", async (req, res) => {
    try {
        const { username } = req.body;

        const response = await fetch("https://users.roblox.com/v1/usernames/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                usernames: [username],
                excludeBannedUsers: false
            })
        });

        const data = await response.json();

        if (!data.data || data.data.length === 0) {
            return res.json({ success: false, error: "User not found" });
        }

        res.json({
            success: true,
            userId: data.data[0].id,
            name: data.data[0].name
        });

    } catch (err) {
        res.json({ success: false, error: "Server error" });
    }
});

app.listen(3000, () => {
    console.log("API running on http://localhost:3000");
});