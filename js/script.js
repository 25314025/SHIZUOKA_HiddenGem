/* ============================================================
   SEA in Shizuoka — custom JavaScript
   Written by: Natnicha Ketama (25314025)
   Only loaded on index.html (the top page).
   ============================================================ */

/* ---------- 1. Welcome message — created by JavaScript (index page only) ---------- */
function showWelcomeMessage() {
	/* -- 1a: native alert popup -- */
	alert("Welcome to SEA in Shizuoka! 🌊\nGlad you found this quiet corner of the coast.");

	/* -- 1b: on-page banner inserted by JS so it stays visible -- */
	var banner = document.createElement("div");
	banner.id = "jsBanner";
	banner.innerHTML =
		"<span class='js-banner-tag'>JS</span>" +
		"🌊 <strong>Welcome to SEA in Shizuoka!</strong> " +
		"This welcoming message was created by JavaScript.";
	document.body.insertBefore(banner, document.body.firstChild);
}

/* ---------- 2. Temperature Converter (takes user input, converts °C <-> °F) ---------- */
function convertTemperature() {
	var tempField = document.getElementById("tempValue");
	var unitChecked = document.querySelector('input[name="tempUnit"]:checked');
	var result = document.getElementById("tempResult");

	var value = parseFloat(tempField.value);

	if (isNaN(value)) {
		result.innerHTML = "<p>Enter a number first! 🌡️</p>";
		result.classList.add("show");
		tempField.focus();
		return;
	}

	var converted, html;
	if (unitChecked.value === "C") {
		converted = (value * 9 / 5) + 32;
		html = "<p><strong>" + value + "°C</strong> = <strong>" + converted.toFixed(1) + "°F</strong></p>";
	} else {
		converted = (value - 32) * 5 / 9;
		html = "<p><strong>" + value + "°F</strong> = <strong>" + converted.toFixed(1) + "°C</strong></p>";
	}

	result.innerHTML = html;
	result.classList.add("show");
}

/* ---------- Run on page load ---------- */
window.addEventListener("DOMContentLoaded", function () {
	showWelcomeMessage();

	var btn = document.getElementById("convertTempBtn");
	if (btn) {
		btn.addEventListener("click", convertTemperature);
	}

	// Let pressing Enter in the temperature field convert too
	var tempField = document.getElementById("tempValue");
	if (tempField) {
		tempField.addEventListener("keydown", function (e) {
			if (e.key === "Enter") convertTemperature();
		});
	}
});
