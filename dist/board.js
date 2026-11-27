const filters = document.querySelectorAll("#subject-filters button");
const questions = document.querySelectorAll("#question-list [data-subject]");
const count = document.querySelector("#question-count");
const emptyState = document.querySelector("#empty-state");

function showSubject(selectedFilter) {
  const subject = selectedFilter.dataset.filter;
  let visibleCount = 0;

  for (const filter of filters) {
    filter.setAttribute("aria-pressed", String(filter === selectedFilter));
  }

  for (const question of questions) {
    const matches = subject === "all" || question.dataset.subject === subject;
    question.hidden = !matches;
    if (matches) {
      visibleCount += 1;
    }
  }

  count.textContent = `${visibleCount}件`;
  emptyState.hidden = visibleCount > 0;
}

for (const filter of filters) {
  filter.addEventListener("click", () => showSubject(filter));
}

showSubject(document.querySelector('#subject-filters [aria-pressed="true"]'));
count.hidden = false;
document.querySelector("#subject-filters").hidden = false;
