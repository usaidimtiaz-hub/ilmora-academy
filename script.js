const $ = id => document.getElementById(id);

// Changing word in the heading
const words = ["career", "future", "business", "portfolio"];
let index = 0;
setInterval(() => {
  const word = $("word");
  index = (index + 1) % words.length;
  word.classList.remove("swap");
  void word.offsetWidth;
  word.textContent = words[index];
  word.classList.add("swap");
}, 2500);

// Course filters
const filters = document.querySelectorAll("#filters button");
function show(type) {
  filters.forEach(b => b.classList.toggle("on", b.textContent === type));
  document.querySelectorAll("article").forEach(card => card.hidden = type !== "All" && card.dataset.type !== type);
}
filters.forEach(b => b.onclick = () => show(b.textContent));
show("All");

document.querySelectorAll("[data-course]").forEach(button => button.onclick = () => {
  $("course").value = button.dataset.course;
  $("apply").scrollIntoView();
});

document.querySelector("form").onsubmit = event => {
  event.preventDefault();
  const name = new FormData(event.target).get("name");
  $("result").textContent = `Thank you, ${name}. This is a demo, so no application was sent.`;
  event.target.reset();
};

// Scroll animation and counting numbers
document.documentElement.classList.add("js");
const watcher = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  entry.target.classList.add("seen");
  const number = entry.target.querySelector("[data-to]");
  if (number) {
    let value = 0;
    const timer = setInterval(() => {
      number.textContent = ++value;
      if (value >= Number(number.dataset.to)) clearInterval(timer);
    }, 60);
  }
  watcher.unobserve(entry.target);
}));
document.querySelectorAll(".reveal").forEach(element => watcher.observe(element));
