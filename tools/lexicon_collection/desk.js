"use strict";
(() => {
  const byId = id => document.getElementById(id);
  const form = byId("live");
  const update = () => {
    const people = Array.from(form.querySelectorAll("input[name=roster]:checked"), item => item.value);
    const extra = byId("revision").checked;
    const jo = people.includes("Jo");
    const count = people.length;
    const passes = count === 1 || (count === 2 && !jo && !extra);
    const wrong = passes && count > 1;
    byId("verdict").textContent = passes ? (wrong ? "Double booking accepted" : "Single shift accepted") : "Sign-up blocked";
    const why = !count ? "The form needs at least one volunteer."
      : count === 1 ? people[0] + " can work alone. " + (extra ? "All three pairs are blocked." : "Try Ty and Lee without Jo.")
      : jo ? "Jo cannot work with " + (people.includes("Ty") ? "Ty." : "Lee.")
      : extra ? "All three pairs are now blocked. Each person can still work alone."
      : "The form forgot one pair. Add the last rule to close the gap.";
    byId("why").textContent = why;
    byId("verdict").parentElement.dataset.warn = String(wrong);
  };
  form.addEventListener("change", update);
  window.addEventListener("pageshow", update);
  update();
  form.hidden = false;
})();
