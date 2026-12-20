export type SqlStatementKind = "read" | "write" | "ddl";

const READ_SQL = /^\s*select\b/i;
const WRITE_SQL = /^\s*(insert|update|delete|merge|replace|with)\b/i;
const DDL_SQL = /^\s*(create|alter|drop|truncate)\b/i;

/** Removes comments and quoted literals so statement boundaries can be scanned safely. */
function stripSqlNoise(sql: string): string {
  let output = "";
  let index = 0;
  while (index < sql.length) {
    const char = sql.charAt(index);
    const next = sql.charAt(index + 1);
    if (char === "-" && next === "-") {
      index += 2;
      while (index < sql.length && sql[index] !== "\n") index += 1;
      output += " ";
      continue;
    }
    if (char === "/" && next === "*") {
      index += 2;
      while (index < sql.length && !(sql[index] === "*" && sql[index + 1] === "/")) index += 1;
      index += 2;
      output += " ";
      continue;
    }
    if (char === "'" || char === '"' || char === "`") {
      const quote = char;
      index += 1;
      while (index < sql.length) {
        if (sql[index] === "\\" && quote === "'") {
          index += 2;
          continue;
        }
        if (sql[index] === quote) {
          if (sql[index + 1] === quote) {
            index += 2;
            continue;
          }
          index += 1;
          break;
        }
        index += 1;
      }
      output += " ? ";
      continue;
    }
    output += char;
    index += 1;
  }
  return output;
}

/**
 * Classifies only unambiguous single statements. `WITH`, `PRAGMA` and
 * `EXPLAIN` are not treated as read-only: CTE prefixes can hide writes and
 * PRAGMA can mutate a connection.
 */
export function classifySql(sql: string): SqlStatementKind | undefined {
  const clean = stripSqlNoise(sql).trim();
  if (!clean) return undefined;
  const statement = clean.replace(/;\s*$/, "");
  if (statement.includes(";")) return undefined;
  if (READ_SQL.test(statement)) return "read";
  if (WRITE_SQL.test(statement)) return "write";
  if (DDL_SQL.test(statement)) return "ddl";
  return undefined;
}
