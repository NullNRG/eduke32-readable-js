import { sourceByteView } from './source_bytes.mjs';
import { createCPrintf } from './c_printf.mjs';

// Browser console and VFS sinks for the original Loguru service ABI.
const encoder = new TextEncoder(), decoder = new TextDecoder();
const cString = value => typeof value === 'string' ? encoder.encode(value+'\0') : value;
const verbosityOff = -9;
let active = null;

export function bindLoguruHeap(heap, services = null) {
  if (active) throw Error('Loguru heap already bound');
  if (typeof heap?.readCString !== 'function') throw TypeError('Loguru requires the engine ABI heap');
  const context = {heap, services, callbacks: []};
  active = context;
  return () => {
    if (active !== context) return;
    try {
      const callbacks = context.callbacks.splice(0);
      syncCallbackCutoff(context);
      for (const {close, data} of callbacks) if (close) close(data);
    } finally {
      active = null;
    }
  };
}

const heap = new Proxy({}, {get(_target, key) {
  if (!active) throw Error('Numeric Loguru pointer requires the engine ABI heap');
  const value = active.heap[key];
  return typeof value === 'function' ? value.bind(active.heap) : value;
}});

function decodeCString(value) {
  if (typeof value === 'string') return value;
  value = sourceByteView(value) ?? value;
  if (!(value instanceof Uint8Array)) return heap.readCString(value);
  const end = value.indexOf(0);
  if (end < 0) throw new TypeError('Unterminated Loguru C string');
  return decoder.decode(value.slice(0, end));
}

function syncCallbackCutoff(context) {
  const cutoff = context.callbacks.reduce((max, entry) => Math.max(max, entry.verbosity), verbosityOff);
  context.services?.writeCallbackCutoff?.(cutoff);
}

export function loguru_add_callback(id, callback, data, verbosity, close = null, flush = null) {
  if (!active) throw Error('Loguru callbacks require the browser C ABI');
  if (typeof callback !== 'function' || (close && typeof close !== 'function') ||
      (flush && typeof flush !== 'function') || !Number.isInteger(verbosity))
    throw TypeError('Invalid original Loguru callback');
  active.callbacks.push({id: decodeCString(id), callback, data, verbosity, close, flush});
  syncCallbackCutoff(active);
}

export function loguru_remove_callback(id) {
  if (!active) throw Error('Loguru callbacks require the browser C ABI');
  const key = decodeCString(id);
  const index = active.callbacks.findIndex(entry => entry.id === key);
  if (index < 0) {
    loguru_log(-2, 'source/build/src/loguru.cpp', 1061, "Failed to locate callback with id '%s'", key);
    return false;
  }
  const [removed] = active.callbacks.splice(index, 1);
  syncCallbackCutoff(active);
  if (removed.close) removed.close(removed.data);
  return true;
}

export function loguru_add_file(id, mode, verbosity) {
  const symbols = active?.services?.symbols;
  if (!symbols) throw Error('Loguru files require the browser C filesystem');
  const key = decodeCString(id);
  let path = key;
  if (path.startsWith('~')) {
    const home = symbols.Bgethomedir();
    if (!home) return false;
    try { path = decodeCString(home) + path.slice(1); }
    finally { symbols.free(home); }
  }
  const slash = path.lastIndexOf('/');
  if (slash > 0) {
    const prefix = path.slice(0, slash);
    for (const parent of [...prefix.matchAll(/\//g)].map(match => prefix.slice(0, match.index)).concat(prefix)) {
      if (parent) symbols.mkdir(cString(parent), 0o777);
    }
  }
  const file = symbols.fopen(cString(path), cString(mode === 0 ? 'w' : 'a'));
  if (!file) {
    loguru_log(-2, 'source/build/src/loguru.cpp', 863, "Failed to open '%s'", path);
    return false;
  }
  try {
    const write = text => {
      const bytes = encoder.encode(text);
      symbols.fwrite(bytes, 1, bytes.length, file);
    };
    if (mode === 1) write('\n\n\n\n\n');
    write('file:line message\n');
    loguru_add_callback(key, (_file, message) => {
      write(decodeCString(message.preamble) + decodeCString(message.indentation) +
            decodeCString(message.prefix) + decodeCString(message.message) + '\n');
    }, file, verbosity, symbols.fclose);
  } catch (error) {
    symbols.fclose(file);
    throw error;
  }
  const now = new Date();
  loguru_log(0, 'source/build/src/loguru.cpp', 901, 'Started at %04d-%02d-%02d %02d:%02d:%02d.%03d',
    now.getFullYear(), now.getMonth()+1, now.getDate(), now.getHours(), now.getMinutes(), now.getSeconds(), now.getMilliseconds());
  return true;
}

export function loguru_log(verbosity, file, line, format, ...arguments_) {
  if (!Number.isInteger(verbosity) || !Number.isInteger(line) || line < 0)
    throw new TypeError('Invalid original Loguru message metadata');
  const chunks = [];
  const formatter = createCPrintf(heap, {streams: new Map([['stdout', bytes => chunks.push(bytes)]])});
  formatter.printf(cString(format), ...arguments_.map(cString));
  const size = chunks.reduce((n, bytes) => n + bytes.length, 0), bytes = new Uint8Array(size+1);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
  const preamble = `${decodeCString(file)}:${line} `;
  if (verbosity <= (active?.services?.stderrCutoff?.() ?? Infinity)) {
    const output = preamble + decoder.decode(bytes.subarray(0, size));
    if (verbosity < 0) console.error(output);
    else console.info(output);
  }
  if (active?.callbacks.length) {
    const empty = cString('');
    const message = {verbosity, filename: cString(file), line, preamble: cString(preamble),
                     indentation: empty, prefix: empty, message: bytes};
    for (const entry of active.callbacks.slice()) {
      if (verbosity > entry.verbosity) continue;
      entry.callback(entry.data, message);
      if (entry.flush) entry.flush(entry.data);
    }
  }
}
