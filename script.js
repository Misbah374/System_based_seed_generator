const btn = document.getElementById("generate");
const output = document.getElementById("output");

async function sha256(message) {
    const encoder = new TextEncoder();
    const data = encoder.encode(message);

    const hashBuffer = await crypto.subtle.digest("SHA-256", data);

    return Array.from(new Uint8Array(hashBuffer))
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}

btn.addEventListener("click", async () => {

    const info = await window.api.getSystemInfo();

    const systemString = `${info.hostname}|${info.platform}|${info.cpuCount}|${info.totalMemory}|${Date.now()}`;

    const seedHash = await sha256(systemString);
    const seed = parseInt(seedHash.substring(0, 8), 16) / 10000000000;
    output.textContent = `Seed : ${seed}`;
});