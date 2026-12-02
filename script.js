(function () {
  // Topic filters for the articles list
  var chips = document.querySelectorAll(".chip");
  var articles = document.querySelectorAll(".article");
  var empty = document.getElementById("empty");

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var filter = chip.getAttribute("data-filter");

      chips.forEach(function (c) {
        var active = c === chip;
        c.classList.toggle("is-active", active);
        c.setAttribute("aria-pressed", active ? "true" : "false");
      });

      var shown = 0;
      articles.forEach(function (article) {
        var topics = (article.getAttribute("data-topics") || "").split(",");
        var match = filter === "all" || topics.indexOf(filter) !== -1;
        article.hidden = !match;
        if (match) shown++;
      });

      empty.hidden = shown !== 0;
    });
  });

  // Initials badges for editorial board members
  document.querySelectorAll(".members li").forEach(function (li) {
    var name = li.textContent.trim();
    var words = name.split(/\s+/);
    var initials = (words[0][0] + (words[1] ? words[1][0] : "")).toUpperCase();

    var badge = document.createElement("span");
    badge.className = "initials";
    badge.setAttribute("aria-hidden", "true");
    badge.textContent = initials;

    var label = document.createElement("span");
    label.textContent = name;

    li.textContent = "";
    li.appendChild(badge);
    li.appendChild(label);
  });
})();
