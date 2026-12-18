// A reader for the small subset of YAML used by the reformed-standards/compendium data files:
// block maps and lists, plain or quoted scalars, and folded (>-, >) or literal (|-, |) blocks.
// It throws on anything it does not understand rather than guessing.
export function parseYaml(src) {
  const lines = src.replace(/\r/g, '').split('\n').map((raw, n) => ({ raw, n: n + 1 }))
    .filter((l) => l.raw.trim() !== '---' && l.raw.trim() !== '...' && !/^\s*#/.test(l.raw));
  let i = 0;
  const ind = (l) => l.raw.match(/^ */)[0].length;
  const skipBlank = () => { while (i < lines.length && lines[i].raw.trim() === '') i++; };

  function scalar(s, at) {
    s = s.trim();
    if (s === '' || s === '~' || s === 'null') return null;
    if (/^'.*'$/.test(s)) return s.slice(1, -1).replace(/''/g, "'");
    if (/^".*"$/.test(s)) return JSON.parse(s);
    if (/^-?\d+$/.test(s)) return Number(s);
    if (/^[[{]/.test(s) && s !== '[]' && s !== '{}') throw new Error(`flow collection not supported, line ${at}`);
    if (s === '[]') return [];
    if (s === '{}') return {};
    return s;
  }
  function block(style, parentIndent) {
    const out = [];
    let blockIndent = null;
    while (i < lines.length) {
      const l = lines[i];
      if (l.raw.trim() === '') { out.push(''); i++; continue; }
      const d = ind(l);
      if (d <= parentIndent) break;
      if (blockIndent === null) blockIndent = d;
      out.push(l.raw.slice(blockIndent)); i++;
    }
    while (out.length && out[out.length - 1] === '') out.pop();
    if (style[0] === '|') return out.join('\n');
    // folded: lines join with a space, blank lines become newlines
    let s = '';
    for (const x of out) s += x === '' ? '\n' : (s && !s.endsWith('\n') ? ' ' : '') + x;
    return s;
  }
  function value(rest, indent, at) {
    if (/^[>|][-+]?$/.test(rest.trim())) return block(rest.trim(), indent);
    if (rest.trim() !== '') return scalar(rest, at);
    skipBlank();
    if (i >= lines.length || ind(lines[i]) <= indent && !(ind(lines[i]) === indent && /^\s*- /.test(lines[i].raw))) return null;
    return node(ind(lines[i]));
  }
  function node(indent) {
    skipBlank();
    const first = lines[i];
    if (/^\s*-( |$)/.test(first.raw)) {
      const arr = [];
      while (i < lines.length) {
        skipBlank(); if (i >= lines.length) break;
        const l = lines[i];
        if (ind(l) !== indent || !/^\s*-( |$)/.test(l.raw)) { if (ind(l) > indent) throw new Error(`bad indent, line ${l.n}`); break; }
        const rest = l.raw.slice(indent + 1).replace(/^ /, '');
        if (/^[^'"\s][^:]*:( |$)/.test(rest)) {
          // a map that starts on the dash line: re-read it as a map at the deeper indent
          lines[i] = { raw: ' '.repeat(indent + 2) + rest, n: l.n };
          arr.push(node(indent + 2));
        } else { i++; arr.push(value(rest, indent, l.n)); }
      }
      return arr;
    }
    const obj = {};
    while (i < lines.length) {
      skipBlank(); if (i >= lines.length) break;
      const l = lines[i];
      const d = ind(l);
      if (d < indent) break;
      if (d > indent) throw new Error(`bad indent, line ${l.n}`);
      if (/^\s*-( |$)/.test(l.raw)) break;
      const m = l.raw.slice(d).match(/^([^:]+):(?: (.*))?$/);
      if (!m) throw new Error(`cannot read line ${l.n}: ${l.raw}`);
      i++;
      let rest = m[2] || '';
      if (rest.trim() && !/^[>|][-+]?$/.test(rest.trim()) && !/^['"]/.test(rest.trim())) {
        // a plain scalar continued on more deeply indented lines
        while (i < lines.length && lines[i].raw.trim() !== '' && ind(lines[i]) > indent) rest += ' ' + lines[i++].raw.trim();
      }
      obj[scalar(m[1], l.n)] = value(rest, indent, l.n);
    }
    return obj;
  }
  return node(0);
}
