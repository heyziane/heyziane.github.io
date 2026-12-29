// Add a row for each profile or business.
const links = [
  // ["Photography", "Behance", "PASTE_PORTFOLIO_URL_HERE"],
  ["Video", "YouTube", "https://www.youtube.com/@heyziane4996"],
  ["Music", "SoundCloud", "https://soundcloud.com/user-641925642"],
  ["Instagram", "@hey_ziane", "https://www.instagram.com/hey_ziane/"],
];

const byId = id => document.getElementById(id);
const formId = "mpprberj";
const message = byId("message");
const send = byId("send");
const feedback = byId("feedback");
byId("inquiries").onclick = () => byId("contact").showModal();
if (formId) {
  send.disabled = false;
  feedback.textContent = "";
}
message.onsubmit = async event => {
  event.preventDefault();
  if (!formId || send.disabled) return;
  send.disabled = true;
  feedback.textContent = "Sending…";
  try {
    const data = new FormData(message);
    const services = data.getAll("services").join(", ") || "General inquiry";
    data.set("services", services);
    data.set("subject", data.get("subject")?.trim() || "Ziane — " + services);
    const response = await fetch("https://formspree.io/f/" + formId, {
      method: "POST", body: data,
      headers: { Accept: "application/json" }
    });
    if (!response.ok) throw new Error();
    message.reset();
    feedback.textContent = "Thanks! Your message was sent.";
  } catch {
    feedback.textContent = "Couldn’t confirm delivery. Please try again or contact me on Instagram.";
  } finally {
    send.disabled = false;
  }
};
links.forEach(([title, platform, url], index) => {
  const row = document.createElement("a");
  row.className = "row";
  row.href = url;
  row.target = "_blank";
  row.rel = "noopener noreferrer";
  row.innerHTML = `
    <div class="number"></div><strong></strong><div class="platform"></div>
    <svg class="arrow" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M5 27 27 5M6 5h21v21" stroke="currentColor" stroke-width="2" fill="none"/>
    </svg>`;
  row.children[0].textContent = String(index + 1).padStart(2, "0");
  row.children[1].textContent = title;
  row.children[2].textContent = platform;
  byId("links").append(row);
});

const dialog = document.querySelector("dialog");
const field = byId("url");
byId("share").onclick = () => {
  field.value = location.href.split("#")[0];
  byId("copy").textContent = "Copy link";
  dialog.showModal();
  field.select();
};
byId("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText(field.value);
    byId("copy").textContent = "Copied!";
  } catch {
    field.select();
    byId("copy").textContent = "Select and copy manually";
  }
};



