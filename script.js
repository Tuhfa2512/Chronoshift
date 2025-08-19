document.addEventListener("DOMContentLoaded", () => {
    const zonesList = document.getElementById("zonesList");
    const zonesList2 = document.getElementById("zonesList2");
    const convertBtn = document.getElementById("convertBtn");
    const resultDiv = document.getElementById("result");

    // Try using built-in API, else fallback to a static list
    let timeZones = [];
    if (Intl.supportedValuesOf) {
        timeZones = Intl.supportedValuesOf("timeZone");
    } else {
        // Fallback small static list (you can expand if needed)
        timeZones = [
        "Asia/Dhaka", "Asia/Kolkata", "Asia/Tokyo", "Europe/London",
        "America/New_York", "America/Los_Angeles", "Australia/Melbourne"
        ];
    }

    // Fill both datalists with options
    timeZones.forEach(zone => {
        let opt1 = document.createElement("option");
        opt1.value = zone;
        zonesList.appendChild(opt1);

        let opt2 = document.createElement("option");
        opt2.value = zone;
        zonesList2.appendChild(opt2);
    });

    console.log(`✅ Loaded ${timeZones.length} timezones`);

    // Handle conversion
    convertBtn.addEventListener("click", () => {
        const inputTime = document.getElementById("timeInput").value;
        const fromZone = document.getElementById("fromZone").value.trim();
        const toZone = document.getElementById("toZone").value.trim();

        if (!inputTime || !fromZone || !toZone) {
        alert("Please fill all fields correctly.");
        return;
        }

        // Validate against list
        if (!timeZones.includes(fromZone) || !timeZones.includes(toZone)) {
        alert("Invalid timezone entered! Please select a valid city/timezone.");
        return;
        }

        try {
        const [hours, minutes] = inputTime.split(":").map(Number);

        // Create Date in fromZone
        const fromDate = new Date();
        fromDate.setHours(hours, minutes, 0, 0);

        // Convert to target timezone
        const options = { hour: "2-digit", minute: "2-digit", timeZone: toZone, hour12: true };
        const converted = new Intl.DateTimeFormat("en-US", options).format(fromDate);

        resultDiv.textContent = `⏰ ${inputTime} in ${fromZone} → ${converted} in ${toZone}`;
        } catch (err) {
        alert("Conversion failed. Please check your selections.");
        console.error(err);
        }
    });
});


