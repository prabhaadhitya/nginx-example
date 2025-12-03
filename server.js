const express = require("express");
const path = require("path");
const app = express();

const APP_NAME = process.env.APP_NAME || "Unknown App";

// Serve images folder
app.use("/images", express.static(path.join(__dirname, "images")));

// Serve index.html from root folder
app.get("/", (req, res) => {
    const indexPath = path.join(__dirname, "index.html");
    let html = require("fs").readFileSync(indexPath, "utf-8");

    // Inject APP_NAME into browser console
    const injectedScript = `
        <script>
            console.log("Response served by: ${APP_NAME}");
        </script>
    `;

    // Add script before closing </body>
    html = html.replace("</body>", `${injectedScript}</body>`);
    
    res.send(html);
});


const PORT = 5000;

// IMPORTANT FIX: Allow external access (WSL → Windows)
app.listen(PORT, "0.0.0.0", () => {
    console.log(`${APP_NAME} running on port ${PORT}`);
});