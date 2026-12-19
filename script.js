const STORAGE_KEY = "smart_daily_expenses_v1";

const form = document.getElementById("expense-form");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");
const noteInput = document.getElementById("note");
const formError = document.getElementById("form-error");
const expenseList = document.getElementById("expenseList");
const totalDisplay = document.getElementById("total");
const entryCountDisplay = document.getElementById("entry-count");
const breakdownContainer = document.getElementById("category-breakdown");
const filterSelect = document.getElementById("filter-category");
const clearAllBtn = document.getElementById("clear-all-btn");
const emptyState = document.getElementById("empty-state");

let expenses = loadExpenses();

function getTodayISO() {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offsetMs).toISOString().slice(0, 10);
}

function loadExpenses() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveExpenses() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

function formatCurrency(value) {
  return `₹${Number(value).toFixed(2)}`;
}

function showError(message) {
  formError.textContent = message;
  formError.hidden = false;
}

function clearError() {
  formError.textContent = "";
  formError.hidden = true;
}

function renderBreakdown(items, grandTotal) {
  breakdownContainer.textContent = "";

  if (!items.length || grandTotal <= 0) {
    const hint = document.createElement("p");
    hint.className = "empty-hint";
    hint.textContent = "Add an expense to see category totals.";
    breakdownContainer.appendChild(hint);
    return;
  }

  const totalsByCategory = {};
  for (const item of items) {
    totalsByCategory[item.category] = (totalsByCategory[item.category] || 0) + item.amount;
  }

  const sorted = Object.entries(totalsByCategory).sort((a, b) => b[1] - a[1]);

  for (const [category, sum] of sorted) {
    const pct = Math.min(100, Math.round((sum / grandTotal) * 100));

    const wrapper = document.createElement("div");
    wrapper.className = "breakdown-item";

    const top = document.createElement("div");
    top.className = "breakdown-top";

    const label = document.createElement("span");
    label.textContent = `${category} (${pct}%)`;

    const value = document.createElement("strong");
    value.textContent = formatCurrency(sum);

    top.append(label, value);

    const track = document.createElement("div");
    track.className = "breakdown-bar-track";

    const fill = document.createElement("div");
    fill.className = "breakdown-bar-fill";
    fill.style.width = `${pct}%`;

    track.appendChild(fill);
    wrapper.append(top, track);
    breakdownContainer.appendChild(wrapper);
  }
}

function render() {
  const selectedCategory = filterSelect.value;
  const visibleItems =
    selectedCategory === "All"
      ? expenses
      : expenses.filter((item) => item.category === selectedCategory);

  const totalAll = expenses.reduce((acc, item) => acc + item.amount, 0);
  const totalVisible = visibleItems.reduce((acc, item) => acc + item.amount, 0);

  totalDisplay.textContent = formatCurrency(
    selectedCategory === "All" ? totalAll : totalVisible
  );
  entryCountDisplay.textContent =
    selectedCategory === "All"
      ? `${expenses.length} ${expenses.length === 1 ? "entry" : "entries"}`
      : `${visibleItems.length} of ${expenses.length} shown`;

  clearAllBtn.hidden = expenses.length === 0;
  expenseList.textContent = "";
  emptyState.hidden = visibleItems.length > 0;

  if (visibleItems.length === 0 && expenses.length > 0) {
    emptyState.querySelector(".empty-title").textContent = "No expenses in this category";
    emptyState.querySelector(".empty-subtitle").textContent = "Choose another category filter or add a new entry.";
  } else {
    emptyState.querySelector(".empty-title").textContent = "No expenses recorded yet";
    emptyState.querySelector(".empty-subtitle").textContent =
      "Add your first expense on the left. Data is stored privately in your browser.";
  }

  for (const item of visibleItems) {
    const li = document.createElement("li");
    li.className = "expense-item";

    const info = document.createElement("div");
    info.className = "expense-info";

    const topRow = document.createElement("div");
    topRow.className = "expense-top";

    const badge = document.createElement("span");
    badge.className = "category-badge";
    badge.textContent = item.category;

    const dateEl = document.createElement("span");
    dateEl.className = "expense-date";
    dateEl.textContent = item.date;

    topRow.append(badge, dateEl);
    info.appendChild(topRow);

    if (item.note) {
      const noteEl = document.createElement("span");
      noteEl.className = "expense-note";
      noteEl.textContent = item.note;
      info.appendChild(noteEl);
    }

    const right = document.createElement("div");
    right.className = "expense-right";

    const amountEl = document.createElement("span");
    amountEl.className = "expense-amount";
    amountEl.textContent = formatCurrency(item.amount);

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "delete-btn";
    delBtn.textContent = "Delete";
    delBtn.setAttribute("aria-label", `Delete ${item.category} expense of ${formatCurrency(item.amount)}`);
    delBtn.addEventListener("click", () => {
      expenses = expenses.filter((entry) => entry.id !== item.id);
      saveExpenses();
      render();
    });

    right.append(amountEl, delBtn);
    li.append(info, right);
    expenseList.appendChild(li);
  }

  renderBreakdown(expenses, totalAll);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearError();

  const amount = parseFloat(amountInput.value);
  const category = categoryInput.value;
  const date = dateInput.value;
  const note = noteInput.value.trim();

  if (Number.isNaN(amount) || amount <= 0) {
    showError("Please enter a valid amount greater than zero.");
    amountInput.focus();
    return;
  }

  if (!date) {
    showError("Please choose a date for the expense.");
    dateInput.focus();
    return;
  }

  const newEntry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    amount: Math.round(amount * 100) / 100,
    category,
    date,
    note,
  };

  expenses.unshift(newEntry);
  saveExpenses();
  render();

  amountInput.value = "";
  noteInput.value = "";
  amountInput.focus();
});

filterSelect.addEventListener("change", render);

clearAllBtn.addEventListener("click", () => {
  if (!expenses.length) return;
  if (window.confirm("Remove all saved expenses from this browser?")) {
    expenses = [];
    saveExpenses();
    render();
  }
});

dateInput.value = getTodayISO();
render();
