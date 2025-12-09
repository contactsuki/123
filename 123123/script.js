document.getElementById("searchBtn").addEventListener("click", function () {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const items = document.querySelectorAll("#list li");
  let found = false;

  items.forEach(li => li.classList.remove("highlight"));

  items.forEach(li => {
    if (li.textContent.toLowerCase() === input) {
      li.classList.add("highlight");
      found = true;
    }
  });

  const message = document.getElementById("message");
  message.textContent = found ? "item found" : "item not found";
});
