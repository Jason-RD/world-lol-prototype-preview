import ts from 'typescript';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { clean } from '../prod-kit/token-intel/voices.ts';
import { catalog } from '../prod-kit/token-intel/server.ts';
const data = catalog();
let passages = 0;
for (const t of data.tokens) {
  const fields = [...(t.xNarrativeDraft?.whatXIsSaying || []), ...t.xFeed.map((p) => p.text)];
  if (t.story)
    fields.push(
      t.story.whatItDoes,
      t.story.whereItCameFrom,
      ...t.story.keyDates.map((k) => k.text),
    );
  for (const value of fields) {
    assert.ok(clean(value), t.id + ' rejected by D55');
    passages++;
  }
  for (const line of t.xNarrativeDraft?.whatXIsSaying || []) assert.doesNotMatch(line, /\d/);
}
// Statically disallow raw drafts, price fields, and post bodies in the summary sink.
const file = readFileSync('prod-kit/token-intel/voices.ts', 'utf8');
const ast = ts.createSourceFile('voices.ts', file, ts.ScriptTarget.Latest, true);
let guarded = 0;
function visit(n: ts.Node) {
  if (ts.isFunctionDeclaration(n) && n.name?.text === 'summarize') {
    function walk(x: ts.Node) {
      if (ts.isStringLiteralLike(x) && x.text.trim()) assert.ok(clean(x.text), x.text);
      if (ts.isReturnStatement(x) && x.expression) {
        assert.ok(ts.isObjectLiteralExpression(x.expression));
        const prop = x.expression.properties.find((p) => p.name?.getText() === 'whatXIsSaying');
        assert.ok(
          prop && ts.isPropertyAssignment(prop) && ts.isArrayLiteralExpression(prop.initializer),
        );
        for (const v of prop.initializer.elements) {
          assert.ok(
            ts.isCallExpression(v) &&
              v.expression.getText() === 'checked' &&
              v.arguments[0].getText() === 'line',
          );
          guarded++;
        }
      }
      if (ts.isIdentifier(x))
        assert.ok(!['price', 'usd', 'xNarrativeDraft', 'gain', 'eval'].includes(x.text));
      ts.forEachChild(x, walk);
    }
    walk(n);
  }
  ts.forEachChild(n, visit);
}
visit(ast);
assert.ok(guarded > 0);
console.log('D55 passed for ' + passages + ' passages and ' + guarded + ' guarded AST output.');
