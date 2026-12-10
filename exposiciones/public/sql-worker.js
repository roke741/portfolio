const engine = '/vendor/sql.js/1.17.0';
importScripts(`${engine}/sql-wasm-browser.js`);

const rowLimit = 200;
let runtime;

function readLastTable(db, sql) {
  let result = null;

  for (const statement of db.iterateStatements(sql)) {
    const columns = statement.getColumnNames();
    if (columns.length === 0) {
      statement.step();
      continue;
    }

    const values = [];
    let truncated = false;
    while (statement.step()) {
      if (values.length < rowLimit) values.push(statement.get());
      else truncated = true;
    }
    result = { columns, values, truncated };
  }

  return result;
}

function matches(result, expected) {
  return Boolean(result && !result.truncated
    && result.columns.length === expected.columns.length
    && JSON.stringify(result.values.map(row => JSON.stringify(row)).sort())
      === JSON.stringify(expected.values.map(row => JSON.stringify(row)).sort()));
}

self.onmessage = async ({ data }) => {
  let SQL;
  try {
    runtime ??= initSqlJs({ locateFile: file => `${engine}/${file}` });
    SQL = await runtime;
  } catch {
    self.postMessage({ type: 'unavailable' });
    return;
  }

  self.postMessage({ type: 'running' });
  try {
    const db = new SQL.Database();
    try {
      db.run(data.seed);
      const expected = data.expected ? readLastTable(db, data.expected) : null;
      const result = readLastTable(db, data.sql);
      self.postMessage({ type: 'result', result, expected, correct: expected ? matches(result, expected) : null });
    } finally {
      db.close();
    }
  } catch (error) {
    self.postMessage({ type: 'error', message: error instanceof Error ? error.message : String(error) });
  }
};
