const btn = document.getElementById("demoBtn");

btn.addEventListener("click", () => {

    btn.innerText = "Workflow Started";

    btn.style.background = "#00ff88";

    alert(
        "AI Automation Workflow Triggered!\n\n" +
        "✓ Data Collection\n" +
        "✓ AI Processing\n" +
        "✓ Task Automation\n" +
        "✓ Analytics Generated"
    );
});