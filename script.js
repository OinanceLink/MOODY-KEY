// Sample market data (replace with a real API later)
const quotes = [
  ["S&P 500", "5,982.4", 0.42],
  ["Nasdaq", "19,641.2", 0.68],
  ["Dow", "43,210.9", -0.11],
  ["10Y Yield", "4.21%", -0.03],
  ["Gold", "2,684", 0.25],
  ["BTC", "98,420", 1.9],
  ["EUR/USD", "1.052", -0.18]
];

// Top ticker strip
document.getElementById("t").innerHTML = quotes.map(([name, value, change]) =>
  `<span><b>${name}</b>${value} <span class="${change >= 0 ? "up" : "dn"}">${change >= 0 ? "▲" : "▼"} ${Math.abs(change)}%</span></span>`
).join("");

// Sidebar markets list
document.getElementById("m").innerHTML = quotes.slice(0, 5).map(([name, value, change]) =>
  `<div class="row"><span>${name}</span><span>${value} <span class="${change >= 0 ? "up" : "dn"}">${change >= 0 ? "+" : "-"}${Math.abs(change)}%</span></span></div>`
).join("");

// Today's date in the masthead
document.getElementById("d").textContent = new Date().toLocaleDateString("en-US", {
  weekday: "long", year: "numeric", month: "long", day: "numeric"
});

// Newsletter form (demo only, no data is sent anywhere)
document.getElementById("f").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("ok").textContent = "Thanks for subscribing!";
  e.target.reset();
});
