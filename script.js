function showSetup() {
  document.getElementById("setup").style.display = "block";
}

function goToLeverage() {
  const time = document.getElementById("timePressure").value;
  const trust = document.getElementById("trustLevel").value;
  localStorage.setItem("timePressure", time);
  localStorage.setItem("trustLevel", trust);
  window.location.href = "leverage.html";
}

function goToRecommendation() {
  window.location.href = "recommendation.html";
}

function goToAnalytics() {
  window.location.href = "analytics.html";
}

window.onload = function () {
  if (document.getElementById("timeOut")) {
    document.getElementById("timeOut").textContent = localStorage.getItem("timePressure");
    document.getElementById("trustOut").textContent = localStorage.getItem("trustLevel");
  }
};