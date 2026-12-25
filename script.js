// Mini inventory demo (sample data only)
(function () {
  var initial = [18, 7, 3];
  var rows = document.querySelectorAll(".demo-row");
  if (!rows.length) return;

  function render(row, qty) {
    row.querySelector("output").textContent = qty;
    var status = row.querySelector(".status");
    if (qty === 0) {
      status.textContent = "Out of stock";
      status.classList.add("low");
    } else if (qty <= 3) {
      status.textContent = "Low stock";
      status.classList.add("low");
    } else {
      status.textContent = "In stock";
      status.classList.remove("low");
    }
    row.dataset.qty = qty;
  }

  rows.forEach(function (row, i) {
    render(row, initial[i] || 0);
    row.querySelector("[data-dec]").addEventListener("click", function () {
      render(row, Math.max(0, Number(row.dataset.qty) - 1));
    });
    row.querySelector("[data-inc]").addEventListener("click", function () {
      render(row, Number(row.dataset.qty) + 1);
    });
  });

  var reset = document.querySelector("#demo-reset");
  if (reset) {
    reset.addEventListener("click", function () {
      rows.forEach(function (row, i) { render(row, initial[i] || 0); });
    });
  }
})();
