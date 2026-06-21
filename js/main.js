import { countKeys, getDepth, formatSize } from './utils/json.js';

// DOM elements cache
const indentSizeSelect = document.getElementById('indentSize');
const inputBox = document.getElementById('inputBox');
const outputBox = document.getElementById('outputBox');
const statsBar = document.getElementById('statsBar');
const statKeys = document.getElementById('statKeys');
const statDepth = document.getElementById('statDepth');
const statSize = document.getElementById('statSize');
const statLines = document.getElementById('statLines');
const toast = document.getElementById('toast');

const inputDot = document.getElementById('inputDot');
const inputMsg = document.getElementById('inputMsg');
const outputDot = document.getElementById('outputDot');
const outputMsg = document.getElementById('outputMsg');

const formatBtn = document.getElementById('formatBtn');
const minifyBtn = document.getElementById('minifyBtn');
const clearBtn = document.getElementById('clearBtn');
const pasteBtn = document.getElementById('pasteBtn');
const clearInputBtn = document.getElementById('clearInputBtn');
const copyBtn = document.getElementById('copyBtn');
const downloadBtn = document.getElementById('downloadBtn');

/**
 * Gets the indentation configuration from the select element.
 * @returns {number|string} Indent size in spaces or a tab character.
 */
function getIndent() {
  const val = indentSizeSelect.value;
  if (val === '1') return '\t';
  return parseInt(val, 10);
}

/**
 * Updates the input validation status.
 * @param {string} type - Status type ('success', 'error', or empty).
 * @param {string} msg - Message description.
 */
function setInputStatus(type, msg) {
  inputDot.className = 'status-dot ' + (type === 'error' ? 'red' : type === 'success' ? 'green' : 'yellow');
  inputMsg.className = 'status-text ' + (type || '');
  inputMsg.textContent = msg;
}

/**
 * Updates the output formatting status.
 * @param {string} type - Status type ('success', 'error', or empty).
 * @param {string} msg - Message description.
 */
function setOutputStatus(type, msg) {
  outputDot.className = 'status-dot ' + (type === 'error' ? 'red' : type === 'success' ? 'green' : '');
  outputMsg.className = 'status-text ' + (type || '');
  outputMsg.textContent = msg;
}

/**
 * Displays parsing metrics in the stats footer.
 * @param {any} parsed - The parsed JSON object.
 * @param {string} formatted - The stringified JSON content.
 */
function showStats(parsed, formatted) {
  statsBar.style.display = 'flex';
  statKeys.textContent = countKeys(parsed);
  statDepth.textContent = getDepth(parsed);
  statSize.textContent = formatSize(new Blob([formatted]).size);
  statLines.textContent = formatted.split('\n').length;
}

/**
 * Hides the metrics stats footer.
 */
function hideStats() {
  statsBar.style.display = 'none';
}

/**
 * Shows a toast message overlay.
 * @param {string} msg - The notification message.
 */
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2000);
}

/**
 * Validates JSON format dynamically as input changes.
 */
function onInputChange() {
  const raw = inputBox.value.trim();
  inputBox.classList.remove('error', 'success');
  if (!raw) {
    setInputStatus('', 'Waiting for input');
    hideStats();
    return;
  }
  try {
    JSON.parse(raw);
    inputBox.classList.add('success');
    setInputStatus('success', 'Valid JSON');
  } catch (e) {
    inputBox.classList.add('error');
    setInputStatus('error', 'Invalid JSON — check syntax');
  }
}

/**
 * Formats the raw JSON string inside the input area.
 */
function formatJSON() {
  const raw = inputBox.value.trim();

  if (!raw) {
    showToast('Nothing to format');
    return;
  }

  try {
    const parsed = JSON.parse(raw);
    const formatted = JSON.stringify(parsed, null, getIndent());
    outputBox.value = formatted;
    outputBox.classList.remove('error');
    outputBox.classList.add('success');
    setOutputStatus('success', 'Formatted successfully');
    showStats(parsed, formatted);
  } catch (e) {
    outputBox.value = '';
    outputBox.classList.remove('success');
    outputBox.classList.add('error');
    setOutputStatus('error', e.message);
    hideStats();
  }
}

/**
 * Minifies the raw JSON string inside the input area.
 */
function minifyJSON() {
  const raw = inputBox.value.trim();

  if (!raw) {
    showToast('Nothing to minify');
    return;
  }

  try {
    const parsed = JSON.parse(raw);
    const minified = JSON.stringify(parsed);
    outputBox.value = minified;
    outputBox.classList.remove('error');
    outputBox.classList.add('success');
    setOutputStatus('success', 'Minified — ' + formatSize(new Blob([minified]).size));
    showStats(parsed, minified);
  } catch (e) {
    setOutputStatus('error', e.message);
  }
}

/**
 * Resets the entire interface status and inputs.
 */
function clearAll() {
  inputBox.value = '';
  outputBox.value = '';
  inputBox.classList.remove('error', 'success');
  outputBox.classList.remove('error', 'success');
  setInputStatus('', 'Waiting for input');
  setOutputStatus('', 'Ready');
  hideStats();
}

/**
 * Clears the input text area.
 */
function clearInput() {
  inputBox.value = '';
  inputBox.classList.remove('error', 'success');
  setInputStatus('', 'Waiting for input');
}

/**
 * Pastes clipboard contents into the input area.
 */
async function pasteFromClipboard() {
  try {
    const text = await navigator.clipboard.readText();
    inputBox.value = text;
    onInputChange();
  } catch {
    showToast('Allow clipboard permission to paste');
  }
}

/**
 * Copies the output text area contents to clipboard.
 */
async function copyOutput() {
  const text = outputBox.value;
  if (!text) {
    showToast('Nothing to copy');
    return;
  }
  try {
    await navigator.clipboard.writeText(text);
    showToast('Copied to clipboard ✓');
  } catch {
    showToast('Copy failed');
  }
}

/**
 * Triggers a download of the formatted output as a JSON file.
 */
function downloadOutput() {
  const text = outputBox.value;
  if (!text) {
    showToast('Nothing to download');
    return;
  }
  const blob = new Blob([text], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'formatted.json';
  a.click();
  showToast('Downloading…');
}

// Bind Action Event Listeners
if (formatBtn) formatBtn.addEventListener('click', formatJSON);
if (minifyBtn) minifyBtn.addEventListener('click', minifyJSON);
if (clearBtn) clearBtn.addEventListener('click', clearAll);
if (pasteBtn) pasteBtn.addEventListener('click', pasteFromClipboard);
if (clearInputBtn) clearInputBtn.addEventListener('click', clearInput);
if (copyBtn) copyBtn.addEventListener('click', copyOutput);
if (downloadBtn) downloadBtn.addEventListener('click', downloadOutput);

if (inputBox) {
  inputBox.addEventListener('input', onInputChange);
}

// Global Key Listeners (Ctrl/Cmd + Enter to format)
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    formatJSON();
  }
});
