// Ledger statistics: the evidence ledger, counted. Accuracy by lie kind,
// by stamped side, by plate; streaks Mara interrupted; ink economy; the
// verdicts she remembers most. Shown as a strip under the ledger and in
// full in the archive overlay — the numbers are the record, and the
// record is the one thing she cannot retouch.
import { LIE_KINDS } from '../lie/nine-kinds-of-lie.js';

export function verdictTotals(state) {
  const total = state.verdicts.length;
  const right = state.verdicts.filter((v) => v.right).length;
  const wrong = total - right;
  return {
    total,
    right,
    wrong,
    accuracy: total ? right / total : 1,
    leftStamps: state.verdicts.filter((v) => v.side === 'left').length,
    rightStamps: state.verdicts.filter((v) => v.side === 'right').length,
  };
}

export function accuracyByKind(state) {
  return LIE_KINDS.map((kind) => {
    const verdicts = state.verdicts.filter((v) => v.kindName === kind.name);
    const right = verdicts.filter((v) => v.right).length;
    return {
      kindId: kind.id,
      kindName: kind.name,
      stamped: verdicts.length,
      right,
      accuracy: verdicts.length ? right / verdicts.length : null,
    };
  });
}

export function weakestKind(state) {
  const rows = accuracyByKind(state).filter((row) => row.stamped >= 2);
  if (!rows.length) return null;
  return rows.reduce((worst, row) => (row.accuracy < worst.accuracy ? row : worst), rows[0]);
}

export function strongestKind(state) {
  const rows = accuracyByKind(state).filter((row) => row.stamped >= 2);
  if (!rows.length) return null;
  return rows.reduce((best, row) => (row.accuracy > best.accuracy ? row : best), rows[0]);
}

export function streaks(state) {
  let current = 0;
  let longestTrue = 0;
  let longestWrong = 0;
  let runTrue = 0;
  let runWrong = 0;
  for (const verdict of state.verdicts) {
    if (verdict.right) {
      runTrue += 1;
      runWrong = 0;
      current = runTrue;
    } else {
      runWrong += 1;
      runTrue = 0;
      current = -runWrong;
    }
    longestTrue = Math.max(longestTrue, runTrue);
    longestWrong = Math.max(longestWrong, runWrong);
  }
  return { current, longestTrue, longestWrong };
}

export function inkEconomy(state) {
  const leftStamps = state.verdicts.filter((v) => v.side === 'left').length;
  const freeStamps = state.verdicts.filter((v) => v.side === 'right').length;
  const pagesPaid = state.verdicts.filter((v) => v.side === 'right' && !v.right).length;
  return {
    inkLeft: state.ink,
    inkSpent: leftStamps,
    freeStamps,
    pagesPaid,
    asked: state.asked,
    secondsAsked: state.asked * 40,
  };
}

export function maraMemoryRanking(state) {
  // The verdicts Mara remembers are the wrong ones, most recent first,
  // then the true stamps on re-read plates she worked around.
  const wrong = state.verdicts.filter((v) => !v.right).slice().reverse();
  const rereadTrue = state.verdicts
    .filter((v) => v.right && v.plate >= 13)
    .slice()
    .reverse();
  return [...wrong, ...rereadTrue];
}

export function plateProgress(state, scene) {
  const locked = scene.lies.filter((lie) => state.locked.has(lie.id)).length;
  return {
    plate: scene.plate.n,
    locked,
    remain: scene.lies.length - locked,
    platesCleared: state.platesCleared,
    archiveLiesLocked: state.platesCleared * 9 + locked,
    archiveLiesTotal: 162,
  };
}

export function statisticsStrip(state, scene) {
  const totals = verdictTotals(state);
  const progress = plateProgress(state, scene);
  const run = streaks(state);
  const pct = Math.round(totals.accuracy * 100);
  const streakText = run.current > 1
    ? `${run.current} true in a row`
    : run.current < -1
      ? `${-run.current} wrong in a row — Mara is reading`
      : 'no streak running';
  return `ARCHIVE ${progress.archiveLiesLocked}/162 LIES STAMPED \u00B7 `
    + `${pct}% TRUE \u00B7 ${streakText.toUpperCase()} \u00B7 `
    + `INK ${state.ink} \u00B7 ASKED ${state.asked}\u00D7`;
}

export function statisticsLines(state) {
  const totals = verdictTotals(state);
  const economy = inkEconomy(state);
  const run = streaks(state);
  const weak = weakestKind(state);
  const strong = strongestKind(state);
  const lines = [
    `Verdicts stamped: ${totals.total} (${totals.right} true, ${totals.wrong} wrong, `
      + `${Math.round(totals.accuracy * 100)}% true).`,
    `Stamped left false ${totals.leftStamps} times at 1 ink; `
      + `right false ${totals.rightStamps} times free, paying ${economy.pagesPaid} pages.`,
    `Ink left: ${economy.inkLeft}. Witnesses asked: ${economy.asked} `
      + `(${economy.secondsAsked} seconds of Mara's clock).`,
    `Longest true streak: ${run.longestTrue}. Longest wrong streak: ${run.longestWrong}.`,
  ];
  if (strong) {
    lines.push(`Strongest lie kind: ${strong.kindName} `
      + `(${strong.right}/${strong.stamped} true).`);
  }
  if (weak && weak !== strong) {
    lines.push(`Weakest lie kind: ${weak.kindName} `
      + `(${weak.right}/${weak.stamped} true) — read its field-guide entry.`);
  }
  const remembered = maraMemoryRanking(state);
  if (remembered.length) {
    lines.push(`Mara remembers most: ${remembered[0].text}.`);
  }
  return lines;
}

export function kindAccuracyLines(state) {
  return accuracyByKind(state).map((row) => {
    if (!row.stamped) return `${row.kindName}: not yet stamped.`;
    return `${row.kindName}: ${row.right}/${row.stamped} true `
      + `(${Math.round(row.accuracy * 100)}%).`;
  });
}
