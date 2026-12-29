{
  // Pace calculator
  const $ = (id) => document.getElementById(id);
  const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  function pace() {
    const km = +$("km").value, sec = (Math.max(0, +$("ph").value) * 60 + Math.max(0, +$("pm").value)) * 60;
    $("po").textContent = sec ? clock(Math.round(sec / km)) : "0:00";
    $("pk").textContent = sec ? `per kilometre, or ${(km / (sec / 3600)).toFixed(1)} km an hour` : "Enter a time to see your pace";
  }
  $("pf").oninput = pace; $("pf").onsubmit = (e) => e.preventDefault(); pace();
}
