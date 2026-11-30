/* Approval packet checklist builder. Runs only in the browser; nothing is sent anywhere. */
(function () {
  "use strict";
  var go = document.getElementById("pk-go");
  var out = document.getElementById("pk-out");
  var form = document.getElementById("pk-form");
  if (!go || !out || !form) { return; }
  function val(name) {
    var el = form.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : "";
  }
  function li(t) { var x = document.createElement("li"); x.textContent = t; return x; }
  function section(title, items) {
    var h = document.createElement("h3"); h.textContent = title;
    var ul = document.createElement("ul");
    items.forEach(function (t) { ul.appendChild(li(t)); });
    out.appendChild(h); out.appendChild(ul);
  }
  go.addEventListener("click", function () {
    var type = val("pk-type");
    var plumb = !!form.querySelector('input[name="pk-plumb"]:checked');
    var elec = !!form.querySelector('input[name="pk-elec"]:checked');
    var wall = !!form.querySelector('input[name="pk-wall"]:checked');
    var dis = val("pk-dis") === "yes";
    out.textContent = "";
    var base = [
      "Your association's alteration or improvement request form, signed",
      "Contractor's Florida license number",
      "Certificate of liability insurance that names the association",
      "Workers' compensation proof or exemption",
      "Tub or shower model and spec sheet",
      "Planned work dates and hours"
    ];
    if (type === "hoa") { base[0] = "Ask the manager whether interior work needs a request form at all; if it does, sign and attach it"; }
    if (type === "coop") { base[0] = "The co-op's alteration agreement, signed (expect board and managing agent review)"; }
    section("Your core packet", base);
    var build = [];
    if (type === "condo-high" || type === "condo-low" || type === "coop") {
      build.push("Filled weight of the exact model (from the spec sheet)");
      build.push("Plan for the water shutoff: which riser, how long, and who opens the valve room");
      build.push("How the floor will be sealed and leak-tested before walls close");
      build.push("Written answer on who pays if a shared pipe needs repair once the wall is open");
    }
    if (type === "condo-high" || type === "coop") {
      build.push("Service elevator reservation and elevator pads");
      build.push("Hallway and doorway measurements on the delivery path");
      build.push("Ask whether the board wants an engineer's letter for an older building");
    }
    if (type === "hoa") {
      build.push("Parking, dumpster and truck rules for work days");
    }
    if (type === "mh") {
      build.push("Park office rules for outside contractors");
      build.push("Ask the installer to check the home's floor framing for the filled weight of the tub");
      build.push("Note whether your home's permits go through the local building department or another agency, and ask the office");
    }
    if (plumb) { build.push("Note which drain and water lines move, and the plumbing permit if required"); }
    if (elec) { build.push("Electrical scope for the new circuit (GFCI) and the electrical permit if required"); }
    if (wall) { build.push("Debris removal plan and dust protection for common hallways"); }
    if (build.length) { section("For your building and scope", build); }
    if (dis) {
      section("Because the change is needed for a disability", [
        "A short request letter that says the modification is needed because of a disability",
        "A brief note from a doctor or occupational therapist about the need, if the board asks (no full medical records)",
        "Ask the board to reply in writing, with reasons if anything is denied"
      ]);
    }
    var p = document.createElement("p");
    p.className = "note";
    p.textContent = "Tip: send everything in one email or envelope, keep a copy, and write down the date you sent it.";
    out.appendChild(p);
    var b = document.createElement("button");
    b.type = "button"; b.className = "btn btn-ghost"; b.textContent = "Print this checklist";
    b.addEventListener("click", function () { window.print(); });
    out.appendChild(b);
    out.setAttribute("tabindex", "-1");
    out.focus();
  });
})();
