import { exercises, librarySql } from '../library-sql';

type SqlValue = string | number | null | Uint8Array;
interface SqlTable {
  columns: string[];
  values: SqlValue[][];
  truncated: boolean;
}
type SqlMessage =
  | { type: 'running' | 'unavailable' }
  | { type: 'error'; message: string }
  | { type: 'result'; result: SqlTable | null; expected: SqlTable | null; correct: boolean | null };

const form = document.querySelector<HTMLFormElement>('#sql-form')!;
const editor = document.querySelector<HTMLTextAreaElement>('#sql-editor')!;
const execute = document.querySelector<HTMLButtonElement>('#sql-run')!;
const restore = document.querySelector<HTMLButtonElement>('#sql-restore')!;
const exercise = document.querySelector<HTMLSelectElement>('#sql-exercise')!;
const prompt = document.querySelector<HTMLElement>('#sql-prompt')!;
const hint = document.querySelector<HTMLDetailsElement>('#sql-hint')!;
const hintText = document.querySelector<HTMLElement>('#sql-hint-text')!;
const status = document.querySelector<HTMLElement>('#sql-status')!;
const output = document.querySelector<HTMLElement>('#sql-output')!;
const expected = document.querySelector<HTMLDetailsElement>('#sql-expected')!;
const expectedOutput = document.querySelector<HTMLElement>('#sql-expected-output')!;

let selected = Number(exercise.value);
const drafts = new Map<number, string>();
let worker: Worker | undefined;
let timer = 0;

function showTable(container: HTMLElement, result: SqlTable | null) {
  container.replaceChildren();
  container.hidden = !result;
  if (!result) return;

  const table = document.createElement('table');
  const header = table.createTHead().insertRow();
  for (const name of result.columns) {
    const cell = document.createElement('th');
    cell.scope = 'col';
    cell.textContent = name;
    header.append(cell);
  }
  const body = table.createTBody();
  for (const values of result.values) {
    const row = body.insertRow();
    for (const value of values) {
      row.insertCell().textContent = value instanceof Uint8Array
        ? `BLOB (${value.length} bytes)`
        : String(value ?? 'NULL');
    }
  }
  container.append(table);
}

function feedback(message: string, tone = '') {
  status.textContent = message;
  status.dataset.tone = tone;
}

function lockControls(locked: boolean) {
  editor.readOnly = locked;
  execute.disabled = locked;
  restore.disabled = locked;
  exercise.disabled = locked;
}

function stop(message: string) {
  worker?.terminate();
  worker = undefined;
  window.clearTimeout(timer);
  lockControls(false);
  feedback(message, 'error');
}

function receive({ data }: MessageEvent<SqlMessage>) {
  window.clearTimeout(timer);
  if (data.type === 'running') {
    feedback('Ejecutando consulta…');
    timer = window.setTimeout(() => stop('La consulta tardó demasiado. Reduce los datos o añade un límite y vuelve a intentarlo.'), 4000);
    return;
  }
  if (data.type === 'unavailable') {
    stop('No se pudo cargar SQLite. Vuelve a ejecutar para intentarlo de nuevo.');
    return;
  }

  lockControls(false);
  if (data.type === 'error') {
    feedback(`Error de SQLite. ${data.message}`, 'error');
    return;
  }
  if (data.type !== 'result') return;

  showTable(output, data.result);
  showTable(expectedOutput, data.expected);
  expected.hidden = !data.expected;

  const rows = data.result?.values.length ?? 0;
  const summary = data.result?.truncated
    ? `Se muestran las primeras ${rows} filas.`
    : data.result
      ? (rows === 1 ? '1 fila.' : `${rows} filas.`)
      : 'La consulta no devolvió una tabla.';
  if (data.correct === true) feedback(`Resultado correcto. ${summary}`, 'success');
  else if (data.correct === false) feedback(`El resultado aún no coincide con lo esperado. ${summary}`);
  else feedback(summary);
}

function run() {
  if (execute.disabled) return;
  const sql = editor.value.trim();
  if (!sql) {
    feedback('Escribe una consulta para ejecutarla.', 'error');
    editor.focus();
    return;
  }

  lockControls(true);
  showTable(output, null);
  feedback('Preparando SQLite…');
  try {
    if (!worker) {
      worker = new Worker('/sql-worker.js');
      worker.addEventListener('message', receive);
      worker.addEventListener('error', () => stop('No se pudo iniciar el laboratorio. Vuelve a ejecutar para intentarlo de nuevo.'));
    }
    timer = window.setTimeout(() => stop('SQLite tardó demasiado en cargar. Vuelve a intentarlo.'), 15000);
    worker.postMessage({ seed: librarySql, sql, expected: exercises[selected].expected });
  } catch {
    stop('No se pudo iniciar el laboratorio en este navegador.');
  }
}

function selectExercise() {
  drafts.set(selected, editor.value);
  selected = Number(exercise.value);
  const current = exercises[selected];
  editor.value = drafts.get(selected) ?? current.starter;
  prompt.textContent = current.prompt;
  hint.hidden = !current.hint;
  hint.open = false;
  hintText.textContent = current.hint ?? '';
  resetResult();
}

function resetResult() {
  showTable(output, null);
  expected.hidden = true;
  expected.open = false;
  feedback('Ejecuta una consulta para ver las filas.');
}

exercise.addEventListener('change', selectExercise);
restore.addEventListener('click', () => {
  editor.value = exercises[selected].starter;
  resetResult();
  editor.focus();
});
editor.addEventListener('input', resetResult);
editor.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter' && !event.isComposing) {
    event.preventDefault();
    form.requestSubmit();
  }
});
form.addEventListener('submit', event => {
  event.preventDefault();
  run();
});

execute.disabled = false;
run();
