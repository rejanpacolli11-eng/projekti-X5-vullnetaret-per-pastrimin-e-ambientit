'use strict';

const STORAGE_KEY = 'ecocity-volunteers-v1';
const initialVolunteers = [
  { id: 'v-1001', name: 'Arben Krasniqi', email: 'arben@example.test', activity: 'Pastrimi i qytetit', status: 'Aktiv' },
  { id: 'v-1002', name: 'Elira Berisha', email: 'elira@example.test', activity: 'Mbjellja e pemëve', status: 'Në pritje' },
  { id: 'v-1003', name: 'Dion Gashi', email: 'dion@example.test', activity: 'Riciklimi', status: 'Aktiv' }
];

const form = document.getElementById('volunteerForm');
const nameInput = document.getElementById('fullName');
const emailInput = document.getElementById('email');
const activityInput = document.getElementById('activity');
const statusInput = document.getElementById('status');
const idInput = document.getElementById('recordId');
const rows = document.getElementById('volunteerRows');
const searchInput = document.getElementById('searchInput');
const filterStatus = document.getElementById('filterStatus');
const message = document.getElementById('formMessage');
const emptyState = document.getElementById('emptyState');
const cancelEdit = document.getElementById('cancelEdit');
const submitButton = document.getElementById('submitButton');

function loadVolunteers() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialVolunteers));
      return [...initialVolunteers];
    }
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [...initialVolunteers];
  } catch (error) {
    return [...initialVolunteers];
  }
}

let volunteers = loadVolunteers();

function saveVolunteers() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(volunteers));
}

function showMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle('error', isError);
}

function updateStats() {
  document.getElementById('totalStat').textContent = String(volunteers.length);
  document.getElementById('activeStat').textContent = String(volunteers.filter(item => item.status === 'Aktiv').length);
  document.getElementById('activityStat').textContent = String(new Set(volunteers.map(item => item.activity)).size);
}

function createCell(text) {
  const cell = document.createElement('td');
  cell.textContent = text;
  return cell;
}

function renderVolunteers() {
  rows.replaceChildren();
  const query = searchInput.value.trim().toLocaleLowerCase('sq');
  const status = filterStatus.value;
  const filtered = volunteers.filter(item => {
    const matchesText = `${item.name} ${item.email} ${item.activity}`.toLocaleLowerCase('sq').includes(query);
    const matchesStatus = status === 'Të gjithë' || item.status === status;
    return matchesText && matchesStatus;
  });

  filtered.forEach(item => {
    const tr = document.createElement('tr');
    tr.append(createCell(item.name), createCell(item.activity));

    const statusCell = document.createElement('td');
    const statusBadge = document.createElement('span');
    statusBadge.className = item.status === 'Aktiv' ? 'status' : 'status pending';
    statusBadge.textContent = item.status;
    statusCell.append(statusBadge);
    tr.append(statusCell);

    const actionCell = document.createElement('td');
    const actions = document.createElement('div');
    actions.className = 'row-actions';

    const editButton = document.createElement('button');
    editButton.type = 'button';
    editButton.className = 'small-button';
    editButton.textContent = 'Ndrysho';
    editButton.setAttribute('aria-label', `Ndrysho regjistrimin e ${item.name}`);
    editButton.addEventListener('click', () => startEdit(item.id));

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'small-button delete';
    deleteButton.textContent = 'Fshi';
    deleteButton.setAttribute('aria-label', `Fshi regjistrimin e ${item.name}`);
    deleteButton.addEventListener('click', () => deleteVolunteer(item.id));

    actions.append(editButton, deleteButton);
    actionCell.append(actions);
    tr.append(actionCell);
    rows.append(tr);
  });

  emptyState.hidden = filtered.length !== 0;
  updateStats();
}

function resetForm() {
  form.reset();
  idInput.value = '';
  document.getElementById('formTitle').textContent = 'Regjistro vullnetar të ri';
  submitButton.textContent = 'Ruaj regjistrimin';
  cancelEdit.hidden = true;
}

function startEdit(id) {
  const item = volunteers.find(volunteer => volunteer.id === id);
  if (!item) return;
  idInput.value = item.id;
  nameInput.value = item.name;
  emailInput.value = item.email;
  activityInput.value = item.activity;
  statusInput.value = item.status;
  document.getElementById('formTitle').textContent = 'Ndrysho regjistrimin';
  submitButton.textContent = 'Ruaj ndryshimet';
  cancelEdit.hidden = false;
  showMessage('Po ndryshon regjistrimin e zgjedhur.');
  nameInput.focus();
}

function deleteVolunteer(id) {
  const item = volunteers.find(volunteer => volunteer.id === id);
  if (!item) return;
  const confirmed = window.confirm(`A dëshiron ta fshish regjistrimin e ${item.name}?`);
  if (!confirmed) return;
  volunteers = volunteers.filter(volunteer => volunteer.id !== id);
  saveVolunteers();
  renderVolunteers();
  if (idInput.value === id) resetForm();
  showMessage('Regjistrimi u fshi me sukses.');
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const activity = activityInput.value;
  const status = statusInput.value;

  if (name.length < 3) {
    showMessage('Emri duhet të ketë së paku 3 karaktere.', true);
    nameInput.focus();
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showMessage('Shkruaj një adresë email-i të vlefshme.', true);
    emailInput.focus();
    return;
  }
  if (!activity) {
    showMessage('Zgjedh një aktivitet nga lista.', true);
    activityInput.focus();
    return;
  }

  const editingId = idInput.value;
  const duplicate = volunteers.some(item => item.email.toLowerCase() === email.toLowerCase() && item.id !== editingId);
  if (duplicate) {
    showMessage('Ky email demonstrues është regjistruar tashmë.', true);
    emailInput.focus();
    return;
  }

  if (editingId) {
    volunteers = volunteers.map(item => item.id === editingId ? { ...item, name, email, activity, status } : item);
    showMessage('Ndryshimet u ruajtën me sukses.');
  } else {
    volunteers.push({ id: `v-${Date.now()}`, name, email, activity, status });
    showMessage('Vullnetari u regjistrua me sukses.');
  }

  saveVolunteers();
  resetForm();
  renderVolunteers();
});

cancelEdit.addEventListener('click', () => {
  resetForm();
  showMessage('Ndryshimi u anulua.');
});
searchInput.addEventListener('input', renderVolunteers);
filterStatus.addEventListener('change', renderVolunteers);

const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

renderVolunteers();
