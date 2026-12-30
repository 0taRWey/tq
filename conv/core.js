(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.TQSave = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var VERSION = '1.0.13';
  function ConvError(code, zh, en) {
    var e = new Error(zh + ' / ' + en);
    e.code = code; e.zh = zh; e.en = en;
    return e;
  }
  function sameFormatError(from) {
    return from === 'mobile'
      ? ConvError('SAME', '这个存档已经是手机格式。iOS 和安卓之间不用转换，原样复制到另一部手机即可（见使用说明「iOS 和安卓之间」）。', 'This save is already in the mobile format. No conversion is needed between iOS and Android: copy it unchanged to the other phone (see “Between iOS and Android” in the user guide).')
      : ConvError('SAME', '这个存档已经是电脑版格式。', 'This save is already in the PC format.');
  }
  function u32le(b, i) {
    if (i + 4 > b.length) throw ConvError('EOF', '文件提前结束（偏移 ' + i + '）。', 'Unexpected end of file at offset ' + i + '.');
    return (b[i] | (b[i + 1] << 8) | (b[i + 2] << 16) | (b[i + 3] << 24)) >>> 0;
  }
  function Writer() { this.parts = []; this.len = 0; }
  Writer.prototype.bytes = function (u8) { this.parts.push(u8); this.len += u8.length; };
  Writer.prototype.u32 = function (v) {
    var a = new Uint8Array(4); v = v >>> 0;
    a[0] = v & 255; a[1] = (v >>> 8) & 255; a[2] = (v >>> 16) & 255; a[3] = (v >>> 24) & 255;
    this.bytes(a);
  };
  Writer.prototype.u16 = function (v) { var a = new Uint8Array(2); a[0] = v & 255; a[1] = (v >>> 8) & 255; this.bytes(a); };
  Writer.prototype.ascii = function (s) {
    var a = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i) & 255;
    this.bytes(a);
  };
  Writer.prototype.out = function () {
    var o = new Uint8Array(this.len), p = 0;
    for (var i = 0; i < this.parts.length; i++) { o.set(this.parts[i], p); p += this.parts[i].length; }
    return o;
  };
  function asciiOf(b, i, n) {
    var s = '';
    for (var k = 0; k < n; k++) s += String.fromCharCode(b[i + k]);
    return s;
  }
  function bytesEqual(a, b) {
    if (a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
  }
  function concat(list) { var w = new Writer(); list.forEach(function (x) { w.bytes(x); }); return w.out(); }
  function decodeWide(b, i, count, width) {
    var s = '';
    if (width === 2) {
      for (var k = 0; k < count; k++) s += String.fromCharCode(b[i + 2 * k] | (b[i + 2 * k + 1] << 8));
    } else if (width === 4) {
      for (var k2 = 0; k2 < count; k2++) {
        var cp = u32le(b, i + 4 * k2);
        if (cp > 0x10FFFF || (cp >= 0xD800 && cp <= 0xDFFF)) throw ConvError('BADCHAR', '宽字符串里有无效字符 0x' + cp.toString(16) + '。', 'Invalid code point 0x' + cp.toString(16) + '.');
        s += String.fromCodePoint(cp);
      }
    } else throw ConvError('WIDTH', '宽度只能是 2 或 4。', 'Width must be 2 or 4.');
    return s;
  }
  function wideUnits(s, width) {
    var out = [];
    if (width === 2) { for (var i = 0; i < s.length; i++) out.push(s.charCodeAt(i)); }
    else { for (var ch of s) out.push(ch.codePointAt(0)); }
    return out;
  }
  function writeWide(w, s, width) {
    var units = wideUnits(s, width);
    w.u32(units.length);
    var a = new Uint8Array(units.length * width);
    for (var k = 0; k < units.length; k++) {
      var v = units[k];
      for (var j = 0; j < width; j++) a[k * width + j] = (v >>> (8 * j)) & 255;
    }
    w.bytes(a);
  }
  var CRC_TABLE = (function () {
    var t = new Uint32Array(256);
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      t[n] = c >>> 0;
    }
    return t;
  })();
  function tqCrc32(b, start) {
    var crc = 0;
    for (var i = start || 0; i < b.length; i++) crc = (crc >>> 8) ^ CRC_TABLE[(crc ^ b[i]) & 255];
    return crc >>> 0;
  }
  function zipCrc32(b) {
    var crc = 0xFFFFFFFF;
    for (var i = 0; i < b.length; i++) crc = (crc >>> 8) ^ CRC_TABLE[(crc ^ b[i]) & 255];
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }
  var K256 = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 275423344,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2]);
  function digestHex(msg) {
    var h = new Uint32Array([0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19]);
    var l = msg.length, nb = ((l + 9 + 63) >> 6) << 6;
    var m = new Uint8Array(nb); m.set(msg); m[l] = 0x80;
    var bits = l * 8;
    for (var i = 0; i < 8; i++) m[nb - 1 - i] = Math.floor(bits / Math.pow(2, 8 * i)) & 255;
    var w = new Uint32Array(64);
    for (var off = 0; off < nb; off += 64) {
      for (var t = 0; t < 16; t++) w[t] = (m[off + 4 * t] << 24) | (m[off + 4 * t + 1] << 16) | (m[off + 4 * t + 2] << 8) | m[off + 4 * t + 3];
      for (t = 16; t < 64; t++) {
        var x = w[t - 15], y = w[t - 2];
        var s0 = ((x >>> 7) | (x << 25)) ^ ((x >>> 18) | (x << 14)) ^ (x >>> 3);
        var s1 = ((y >>> 17) | (y << 15)) ^ ((y >>> 19) | (y << 13)) ^ (y >>> 10);
        w[t] = (w[t - 16] + s0 + w[t - 7] + s1) | 0;
      }
      var a = h[0], b = h[1], c = h[2], d = h[3], e = h[4], f = h[5], g = h[6], hh = h[7];
      for (t = 0; t < 64; t++) {
        var S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
        var ch = (e & f) ^ (~e & g);
        var t1 = (hh + S1 + ch + K256[t] + w[t]) | 0;
        var S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
        var mj = (a & b) ^ (a & c) ^ (b & c);
        var t2 = (S0 + mj) | 0;
        hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      h[0] += a; h[1] += b; h[2] += c; h[3] += d; h[4] += e; h[5] += f; h[6] += g; h[7] += hh;
    }
    var s = '';
    for (i = 0; i < 8; i++) s += ('00000000' + h[i].toString(16)).slice(-8);
    return s;
  }
  var STR_KEYS = {
    playerCharacterClass: 1, playerClassTag: 1, mySaveId: 1, playerTexture: 1, skillName: 1, buffSkillName: 1,
    baseName: 1, prefixName: 1, suffixName: 1, relicName: 1, relicBonus: 1, relicName2: 1, relicBonus2: 1,
    itemName: 1, fName: 1, streamData: 1, description: 1,
    primarySkill1: 1, secondarySkill1: 1, primarySkill2: 1, secondarySkill2: 1, primarySkill3: 1, secondarySkill3: 1,
    primarySkill4: 1, secondarySkill4: 1, primarySkill5: 1, secondarySkill5: 1
  };
  var WIDE_KEYS = { myPlayerName: 1, '(*greatestMonsterKilledName)[i]': 1 };
  var UID_KEYS = { uniqueId: 1, teleportUID: 1, markerUID: 1, respawnUID: 1, 'strategicMovementRespawnPoint[i]': 1 };
  function keyType(k) {
    if (STR_KEYS[k]) return 's';
    if (WIDE_KEYS[k]) return 'w';
    if (UID_KEYS[k]) return 'g';
    return 'u';
  }
  function isKeyName(b, i, n) {
    if (n < 1 || n > 64 || i + n > b.length) return false;
    for (var k = 0; k < n; k++) { var c = b[i + k]; if (c < 0x21 || c > 0x7e) return false; }
    return true;
  }
  function parseKV(b, width, start) {
    var toks = [], i = start || 0;
    while (i < b.length) {
      var n = u32le(b, i);
      if (!isKeyName(b, i + 4, n)) { var ke = ConvError('BADKEY', '在偏移 ' + i + ' 处读不到键名（文件损坏或不是这个平台的格式）。', 'No key name at offset ' + i + ' (damaged file or wrong platform format).'); ke.at = i; throw ke; }
      var k = asciiOf(b, i + 4, n); i += 4 + n;
      var t = keyType(k), v;
      if (t === 'u') { if (i + 4 > b.length) throw ConvError('EOF', '文件提前结束。', 'Unexpected end of file.'); v = b.slice(i, i + 4); i += 4; }
      else if (t === 's') { var ln = u32le(b, i); if (i + 4 + ln > b.length) throw ConvError('EOF', '字符串超出文件末尾（键 ' + k + '）。', 'String past end of file (key ' + k + ').'); v = b.slice(i + 4, i + 4 + ln); i += 4 + ln; }
      else if (t === 'w') { var cnt = u32le(b, i); if (i + 4 + cnt * width > b.length) throw ConvError('EOF', '宽字符串超出文件末尾（键 ' + k + '）。', 'Wide string past end of file (key ' + k + ').'); v = decodeWide(b, i + 4, cnt, width); i += 4 + cnt * width; }
      else { if (i + 16 > b.length) throw ConvError('EOF', '文件提前结束。', 'Unexpected end of file.'); v = b.slice(i, i + 16); i += 16; }
      toks.push({ k: k, t: t, v: v });
    }
    return toks;
  }
  function writeKV(toks, width) {
    var w = new Writer();
    for (var j = 0; j < toks.length; j++) {
      var tk = toks[j];
      w.u32(tk.k.length); w.ascii(tk.k);
      if (tk.t === 'u') w.bytes(tk.v);
      else if (tk.t === 's') { w.u32(tk.v.length); w.bytes(tk.v); }
      else if (tk.t === 'w') writeWide(w, tk.v, width);
      else w.bytes(tk.v);
    }
    return w.out();
  }
  function tokU(tk) { return u32le(tk.v, 0); }
  function u32Bytes(v) { var w = new Writer(); w.u32(v); return w.out(); }
  function asciiBytes(s) { var w = new Writer(); w.ascii(s); return w.out(); }
  function bytesAscii(u8) { return asciiOf(u8, 0, u8.length); }
  function findTok(toks, k, from) { for (var i = from || 0; i < toks.length; i++) if (toks[i].k === k) return i; return -1; }
  function tokF32(tk) { return new DataView(tk.v.buffer, tk.v.byteOffset, 4).getFloat32(0, true); }
  function f32Bytes(x) { var a = new Uint8Array(4); new DataView(a.buffer).setFloat32(0, x, true); return a; }
  function chrWidthFromHeader(b) {
    var n = u32le(b, 0);
    if (n !== 13 || asciiOf(b, 4, 13) !== 'headerVersion') throw ConvError('NOTCHR', '不是 Player.chr（开头不是 headerVersion）。', 'Not a Player.chr (does not start with headerVersion).');
    var hv = u32le(b, 17);
    if (hv === 3) return { headerVersion: 3, width: 2, platform: 'pc' };
    if (hv === 4) return { headerVersion: 4, width: 4, platform: 'mobile' };
    throw ConvError('HDRVER', '不认识的 headerVersion = ' + hv + '（只支持电脑版 3、手机版 4）。', 'Unknown headerVersion ' + hv + ' (supported: PC 3, mobile 4).');
  }
  var CHR_PARTS = ['playerLevel', 'myPlayerName', 'masteriesAllowed', 'currentStats.charLevel', 'itemPositionsSavedAsGridCoords', 'useAlternate', 'storedType'];
  function chrCutError() {
    return ConvError('TRUNCATED', '存档文件不完整，可能是复制的时候断了，没有转换；原来的存档没动。请重新复制一次再转。', 'The save file is incomplete; the copy may have been cut off. Nothing was converted, and the original save is unchanged. Copy it again, then convert.');
  }
  function keyCut(b, i) {
    var n = u32le(b, i);
    if (n < 1 || n > 64 || i + 4 + n <= b.length) return false;
    for (var k = i + 4; k < b.length; k++) if (b[k] < 0x21 || b[k] > 0x7e) return false;
    return true;
  }
  function chrEnded(toks) {
    var d = 0;
    for (var i = 0; i < toks.length; i++) {
      if (toks[i].k === 'begin_block') d++;
      else if (toks[i].k === 'end_block' && --d < 0) return false;
    }
    return d === 0 && toks.length > 0 && toks[toks.length - 1].k === 'description' && CHR_PARTS.every(function (k) { return findTok(toks, k) >= 0; });
  }
  function parseChr(b, width) {
    if (b.length < 21) throw chrCutError();
    var hdr = chrWidthFromHeader(b);
    var wd = width || hdr.width, toks;
    try { toks = parseKV(b, wd); } catch (e) { throw e.code === 'EOF' || (e.code === 'BADKEY' && keyCut(b, e.at)) ? chrCutError() : e; }
    if (!chrEnded(toks)) throw chrCutError();
    return { header: hdr, width: wd, toks: toks };
  }
  function chrSummary(toks) {
    var s = {};
    function u(k) { var i = findTok(toks, k); return i < 0 ? null : tokU(toks[i]); }
    function str(k) { var i = findTok(toks, k); return i < 0 ? null : bytesAscii(toks[i].v); }
    var iName = findTok(toks, 'myPlayerName');
    s.name = iName < 0 ? null : toks[iName].v;
    s.headerVersion = u('headerVersion');
    s.playerClass = str('playerCharacterClass');
    s.classTag = str('playerClassTag');
    s.level = u('playerLevel');
    s.currentDifficulty = findTok(toks, 'currentDifficulty') < 0 ? null : u('currentDifficulty');
    s.mySaveId = findTok(toks, 'mySaveId') < 0 ? null : str('mySaveId');
    s.money = u('money'); s.altMoney = u('altMoney');
    s.experience = u('currentStats.experiencePoints');
    s.modifierPoints = u('modifierPoints'); s.skillPoints = u('skillPoints');
    s.masteriesAllowed = u('masteriesAllowed');
    var skills = [];
    for (var i = 0; i < toks.length; i++) {
      if (toks[i].k === 'skillName' && toks[i + 1] && toks[i + 1].k === 'skillLevel') {
        var lv = tokU(toks[i + 1]); var sub = null;
        for (var j = i + 2; j < Math.min(i + 6, toks.length); j++) if (toks[j].k === 'skillSubLevel') { sub = tokU(toks[j]); break; }
        skills.push(bytesAscii(toks[i].v) + '#' + lv + '#' + sub);
      }
    }
    s.skills = skills;
    var items = [];
    for (i = 0; i < toks.length; i++) {
      if (toks[i].k === 'baseName') {
        var parts = [];
        for (j = i; j < Math.min(i + 10, toks.length); j++) parts.push(toks[j].k + '=' + (toks[j].t === 's' ? bytesAscii(toks[j].v) : tokU(toks[j])));
        items.push(parts.join('|'));
      }
    }
    s.items = items;
    s.greatestMonsters = toks.filter(function (t) { return t.k === '(*greatestMonsterKilledName)[i]'; }).map(function (t) { return t.v; });
    s.temp = toks.filter(function (t) { return t.k === 'temp'; }).map(function (t) { return bytesHex(t.v); });
    s.teleports = toks.filter(function (t) { return t.k === 'teleportUID'; }).length;
    s.markers = toks.filter(function (t) { return t.k === 'markerUID'; }).length;
    s.respawns = toks.filter(function (t) { return t.k === 'respawnUID'; }).length;
    var iT = findTok(toks, 'numTutorialPagesV2'); s.tutorialPages = iT < 0 ? null : tokU(toks[iT]);
    return s;
  }
  function bytesHex(u8) { var s = ''; for (var i = 0; i < u8.length; i++) s += ('0' + u8[i].toString(16)).slice(-2); return s; }
  function mobileSaveId(name) {
    var s = '';
    for (var i = 0; i < name.length; i++) s += ('0000' + name.charCodeAt(i).toString(16)).slice(-4);
    return s;
  }
  var WIN_BAD = /[\\\/:*?"<>|\u0000-\u001f]/;
  var NAME_MAX = 14;
  function checkNewName(name) {
    if (typeof name !== 'string' || name.length === 0) return ConvError('NAMEEMPTY', '新名字是空的。', 'The new name is empty.');
    if (WIN_BAD.test(name)) return ConvError('NAMECHAR', '新名字里有不能用的字符（\\ / : * ? " < > | 或控制字符）：' + name, 'The new name contains characters that cannot be used (\\ / : * ? " < > | or control characters): ' + name);
    if (/^\s|\s$/.test(name)) return ConvError('NAMESPACE', '新名字开头或结尾不能是空格。', 'The new name must not start or end with a space.');
    if (/\.$/.test(name)) return ConvError('NAMEDOT', '新名字结尾不能是点（.）。', 'The new name cannot end with a dot (.).');
    if (name.length > NAME_MAX) return ConvError('NAMELONG', '名字太长（最多 ' + NAME_MAX + ' 个字）。', 'The name is too long (at most ' + NAME_MAX + ' characters).');
    for (var i = 0; i < name.length; i++) {
      var c = name.charCodeAt(i);
      if (c >= 0xD800 && c <= 0xDBFF) { var d = name.charCodeAt(i + 1); if (!(d >= 0xDC00 && d <= 0xDFFF)) return ConvError('NAMECHAR', '新名字里有无效字符。', 'The new name contains an invalid character.'); i++; }
      else if (c >= 0xDC00 && c <= 0xDFFF) return ConvError('NAMECHAR', '新名字里有无效字符。', 'The new name contains an invalid character.');
    }
    return null;
  }
  function isAsciiName(name) { return !/[^\u0000-\u007f]/.test(name); }
  var PC_NAME_CHAR = /^[\p{L}\p{Nd} \-_+']$/u;
  function checkPcName(name) {
    var e = checkNewName(name);
    if (e) return e;
    var bad = [];
    Array.from(name).forEach(function (ch) { if (!PC_NAME_CHAR.test(ch) && bad.indexOf(ch) < 0) bad.push(ch); });
    if (bad.length) {
      var list = bad.map(function (ch) { return '「' + ch + '」(U+' + ch.codePointAt(0).toString(16).toUpperCase() + ')'; }).join('、');
      var listEn = bad.map(function (ch) { return '"' + ch + '" (U+' + ch.codePointAt(0).toString(16).toUpperCase() + ')'; }).join(', ');
      var err = ConvError('NAMERULE', '名字「' + name + '」里有电脑版人物名不能用的字：' + list + '。只能用字母（含汉字）、数字、空格和 - _ + \'。', 'The name “' + name + '” contains characters a PC character name cannot have: ' + listEn + '. Only letters (Chinese characters count as letters), digits, spaces and - _ + \' are allowed.');
      err.chars = bad; return err;
    }
    return null;
  }
  function checkOrigName(name) {
    if (/\.$/.test(name)) return ConvError('NAMEDOT', '人物名「' + name + '」结尾是句点，Windows 会把它去掉，电脑版里就看不到这个人物。请在「改名（可选）」里换一个名字再转。', 'The name “' + name + '” ends with a period. Windows drops it, so the PC game will not show this character. Enter another name under “Rename (optional)” and convert again.');
    if (/\s$/.test(name)) return ConvError('NAMESPACE', '人物名「' + name + '」结尾是空格，Windows 会把它去掉，电脑版里就看不到这个人物。请在「改名（可选）」里换一个名字再转。', 'The name “' + name + '” ends with a space. Windows drops it, so the PC game will not show this character. Enter another name under “Rename (optional)” and convert again.');
    return null;
  }
  function pcCanType(name) { return !/^\s/.test(name) && Array.from(name).every(function (ch) { return PC_NAME_CHAR.test(ch); }); }
  function parseDbcsTable(text, trails, code, label) {
    var map = Object.create(null), n = 0;
    String(text).split('\n').forEach(function (ln) {
      if (!ln || ln.charAt(0) === '#') return;
      var tab = ln.indexOf('\t'), lead = parseInt(ln.slice(0, tab), 16), row = ln.slice(tab + 1);
      if (tab !== 2 || !(lead >= 0x81 && lead <= 0xfe) || row.length !== trails.length) throw ConvError(code, label + ' 字表格式不对。', label + ' table is malformed.');
      for (var j = 0; j < row.length; j++) { var ch = row.charAt(j); if (ch !== '\ufffd' && !map[ch]) { map[ch] = [lead, trails[j]]; n++; } }
    });
    return { map: map, count: n };
  }
  function byteRange(ranges) { var t = []; ranges.forEach(function (r) { for (var b = r[0]; b <= r[1]; b++) t.push(b); }); return t; }
  function parseGbkTable(text) { return parseDbcsTable(text, byteRange([[0x40, 0x7e], [0x80, 0xfe]]), 'GBKTABLE', 'GBK'); }
  function parseBig5Table(text) { return parseDbcsTable(text, byteRange([[0x40, 0x7e], [0xa1, 0xfe]]), 'BIG5TABLE', 'Big5'); }
  function gbkEncode(str, table) {
    var out = [], bad = [];
    Array.from(str).forEach(function (ch) {
      var c = ch.codePointAt(0);
      if (c < 0x80) { out.push(c); return; }
      var g = table && table.map[ch];
      if (g) out.push(g[0], g[1]); else if (bad.indexOf(ch) < 0) bad.push(ch);
    });
    return { bytes: new Uint8Array(out), bad: bad };
  }
  function cjkNameError(name) {
    var e = ConvError('NAMECJK', '名字「' + name + '」含中文等字符，英文系统的 Windows 会看不到这个人物。请在「改名（可选）」里改成英文字母和数字；如果你的 Windows 是简体中文或繁体中文，也可以选「我的 Windows 是简体中文，保留中文名」或「我的 Windows 是繁体中文，保留中文名」。',
      'The name “' + name + '” contains Chinese or other non-English characters. Windows set to English will not show this character. Enter English letters and digits in “Rename (optional)”; if your Windows is Simplified or Traditional Chinese, you can instead choose “My Windows is Simplified Chinese, keep the Chinese name” or “My Windows is Traditional Chinese, keep the Chinese name”.');
    e.name = name; return e;
  }
  function setName(toks, newName) {
    var i = findTok(toks, 'myPlayerName');
    if (i < 0) throw ConvError('NOFIELD', '存档里没有人物名。', 'The save has no character name.');
    toks[i] = { k: 'myPlayerName', t: 'w', v: newName };
  }
  var PC_TUTORIAL_MAX = 41;
  function chrMobileToPc(b, notes, newName, sizes, pack) {
    var p = parseChr(b);
    if (p.header.platform !== 'mobile') throw ConvError('WRONGSRC', '这个 Player.chr 不是手机版的（headerVersion ' + p.header.headerVersion + '）。', 'This Player.chr is not a mobile save (headerVersion ' + p.header.headerVersion + ').');
    var t = p.toks.slice();
    t[0] = { k: 'headerVersion', t: 'u', v: u32Bytes(3) };
    var iCD = findTok(t, 'currentDifficulty');
    if (iCD < 0) throw ConvError('NOFIELD', '手机版存档里没有 currentDifficulty。', 'Mobile save has no currentDifficulty.');
    var cd = tokU(t[iCD]);
    t.splice(iCD, 1);
    notes.push({ zh: '手机「当前难度」' + cd + '（0 普通 / 1 史诗 / 2 传奇）电脑版不存，进游戏后在选人物界面自己选难度；已解锁的难度不丢', en: 'Mobile “current difficulty” ' + cd + ' (0 Normal / 1 Epic / 2 Legendary) is not stored on PC; pick the difficulty on the character screen. Unlocked difficulties are kept' });
    var iSID = findTok(t, 'mySaveId');
    if (iSID < 0) throw ConvError('NOFIELD', '手机版存档里没有 mySaveId。', 'Mobile save has no mySaveId.');
    t.splice(iSID, 1);
    if (newName != null) setName(t, newName);
    var iTP = findTok(t, 'numTutorialPagesV2');
    if (iTP >= 0) {
      var n = tokU(t[iTP]);
      if (n > PC_TUTORIAL_MAX) {
        var pages = [];
        for (var q = 1; q <= n; q++) { if (!t[iTP + q] || t[iTP + q].k !== 'currentPageV2') throw ConvError('TUT', '教程页数组和个数对不上。', 'Tutorial page array does not match its count.'); pages.push(tokU(t[iTP + q])); }
        var keep = pages.filter(function (x) { return x < PC_TUTORIAL_MAX; });
        var dropped = pages.filter(function (x) { return x >= PC_TUTORIAL_MAX && x !== 0xFFFFFFFF; }).length;
        keep = keep.slice(0, PC_TUTORIAL_MAX);
        while (keep.length < PC_TUTORIAL_MAX) keep.push(0xFFFFFFFF);
        var repl = [{ k: 'numTutorialPagesV2', t: 'u', v: u32Bytes(PC_TUTORIAL_MAX) }].concat(keep.map(function (x) { return { k: 'currentPageV2', t: 'u', v: u32Bytes(x) }; }));
        t.splice.apply(t, [iTP, n + 1].concat(repl));
        if (dropped > 0) notes.push({ zh: '去掉 ' + dropped + ' 条手机专有的触屏教程记录', en: dropped + ' mobile-only touch tutorial record' + (dropped === 1 ? '' : 's') + ' dropped' });
      }
    }
    var rp = repackForPc(t, sizes, pack);
    t = rp.toks;
    if (rp.moved.length) notes.push(movedNote(rp.moved));
    var out = writeKV(t, 2);
    return { bytes: out, toks: t, srcToks: p.toks, currentDifficulty: cd, moved: rp.moved, overflow: rp.overflow || [] };
  }
  function parseItemSizes(text) {
    var map = Object.create(null), n = 0;
    String(text).split('\n').forEach(function (ln) {
      if (!ln) return;
      if (ln.charAt(0) === '#') return;
      var f = ln.split('\t');
      if (f.length !== 3) throw ConvError('SIZES', '物品格子尺寸表格式不对。', 'Item size table is malformed.');
      map[f[0]] = [+f[1], +f[2]]; n++;
    });
    return { map: map, count: n };
  }
  function sizeKey(base) { return base.toLowerCase().split('/').join('\\'); }
  function itemShort(base) { var s = base.split('/').join('\\'); s = s.slice(s.lastIndexOf('\\') + 1); return s.replace(/\.dbr$/i, ''); }
  function parseItemNames(text) {
    var texts = [], items = {}, affixes = {}, dir = null, n = 0, na = 0;
    var bad = function () { return ConvError('NAMES', '物品名字表格式不对。', 'Item name table is malformed.'); };
    var mo = function (v, pc) { return v === '=' ? pc : v; };
    String(text).split('\n').forEach(function (ln) {
      if (!ln) return;
      if (ln.charAt(0) === '#') return;
      var f = ln.split('\t');
      if (f[0] === 'T' && f.length === 4) texts[+f[1]] = [f[2], f[3]];
      else if (f[0] === 'D' && f.length === 2) dir = f[1];
      else if (f[0] === 'I' && f.length === 10 && dir !== null && /^[AWS]$/.test(f[2])) {
        items[dir + f[1] + '.dbr'] = { k: f[2], pc: [f[3], f[4]], mo: [mo(f[5], f[3]), mo(f[6], f[4])], st: f[7], q: f[8], hp: f[9].indexOf('p') >= 0, hs: f[9].indexOf('s') >= 0 }; n++;
      } else if (f[0] === 'A' && f.length === 6) { affixes[f[1]] = { pc: [f[2], f[3]], mo: [mo(f[4], f[2]), mo(f[5], f[3])] }; na++; }
      else throw bad();
    });
    if (!n) throw bad();
    return { texts: texts, items: items, affixes: affixes, count: n, affixCount: na };
  }
  function stripColor(t) { return t.replace(/\{\^[A-Za-z]\}/g, '').trim(); }
  function gameName(names, target, base, prefix, suffix) {
    var res = { zh: null, en: null, why: null };
    var row = names && names.items[sizeKey(base)];
    if (!row) { res.why = 'norow'; return res; }
    var side = target === 'pc' ? 'pc' : 'mo';
    var aff = function (rec, hide, L) {
      if (!rec || hide) return '';
      var a = names.affixes[sizeKey(rec)];
      if (!a) return null;
      var v = a[side][L];
      return v === '-' ? '' : v === '' ? null : stripColor(v);
    };
    var tx = function (v, L) { if (v === '') return ''; if (v.charAt(0) === '?') return null; var t = names.texts[+v]; return t ? stripColor(t[L]) : null; };
    var why = [];
    [0, 1].forEach(function (L) {
      var b = row[side][L];
      if (b === '') { why.push('noname'); return; }
      b = stripColor(b);
      var out;
      if (row.k === 'S') out = b;
      else {
        var pre = aff(prefix, row.hp, L), suf = aff(suffix, row.hs, L);
        if (pre === null || suf === null) { why.push('affix'); return; }
        var magic = pre !== '' || suf !== '';
        var st = row.k === 'A' ? tx(row.st, L) : '';
        var q = magic ? '' : tx(row.q, L);
        if (st === null || q === null) { why.push('tag'); return; }
        var parts = L === 0 ? (magic ? [suf, pre, st, b] : [q, st, b]) : (magic ? [pre, st, b, suf] : [q, st, b]);
        out = L === 0 ? parts.join('') : parts.filter(function (x) { return x !== ''; }).join(' ');
      }
      if (L === 0) res.zh = out; else res.en = out;
    });
    if (why.length) res.why = why[0];
    return res;
  }
  function tokStr(toks, key) { for (var i = 0; i < toks.length; i++) if (toks[i].k === key) return bytesAscii(toks[i].v); return ''; }
  function labelOf(sizes, base, toks) {
    var short = itemShort(base);
    var nm = sizes && sizes.names ? gameName(sizes.names, sizes.target, base, tokStr(toks || [], 'prefixName'), tokStr(toks || [], 'suffixName')) : { zh: null, en: null };
    return { name: short, nameZh: nm.zh || short, nameEn: nm.en || short };
  }
  function labFields(sizes, base, toks, o) { var l = labelOf(sizes, base, toks); o.name = l.name; o.nameZh = l.nameZh; o.nameEn = l.nameEn; if (o.baseName == null) o.baseName = base; return o; }
  function withNames(sizes, names, target) {
    if (!sizes || !names) return sizes;
    var o = {}; Object.keys(sizes).forEach(function (k) { o[k] = sizes[k]; });
    o.names = names; o.target = target;
    return o;
  }
  var PC_SACK_DIMS = [[12, 5], [8, 5], [8, 5], [8, 5]];
  function pcSackDims(s) { return PC_SACK_DIMS[Math.min(s, PC_SACK_DIMS.length - 1)]; }
  function tokI32(tk) { return new DataView(tk.v.buffer, tk.v.byteOffset, 4).getInt32(0, true); }
  function i32Bytes(v) { var a = new Uint8Array(4); new DataView(a.buffer).setInt32(0, v, true); return a; }
  function readSacks(toks) {
    var i0 = findTok(toks, 'itemPositionsSavedAsGridCoords');
    if (i0 < 0) return null;
    var bad = function () { return ConvError('INVLAYOUT', '物品栏这一段的格式不认识，没法检查物品位置。', 'Unrecognized inventory layout; cannot check item positions.'); };
    if (toks[i0 + 1].k !== 'numberOfSacks' || toks[i0 + 2].k !== 'currentlyFocusedSackNumber' || toks[i0 + 3].k !== 'currentlySelectedSackNumber') throw bad();
    var grid = tokI32(toks[i0]), ns = tokI32(toks[i0 + 1]);
    if (ns < 0 || ns > 16) throw bad();
    var i = i0 + 4, sacks = [];
    for (var s = 0; s < ns; s++) {
      if (!toks[i] || toks[i].k !== 'begin_block' || toks[i + 1].k !== 'tempBool' || toks[i + 2].k !== 'size') throw bad();
      var n = tokI32(toks[i + 2]), head = toks.slice(i, i + 3), groups = [];
      i += 3;
      for (var k = 0; k < n; k++) {
        if (!toks[i] || toks[i].k !== 'begin_block') throw bad();
        var d = 0, j = i;
        do { if (!toks[j]) throw bad(); if (toks[j].k === 'begin_block') d++; else if (toks[j].k === 'end_block') d--; j++; } while (d > 0);
        var blk = toks.slice(i, j);
        var ib = -1, ix = -1, iy = -1;
        blk.forEach(function (tk, q) { if (tk.k === 'baseName' && ib < 0) ib = q; else if (tk.k === 'pointX') ix = q; else if (tk.k === 'pointY') iy = q; });
        if (ib < 0 || ix < 0 || iy < 0) throw bad();
        var it = { toks: blk, base: bytesAscii(blk[ib].v), x: tokI32(blk[ix]), y: tokI32(blk[iy]), ix: ix, iy: iy };
        if (it.x === -1 && it.y === -1 && groups.length) groups[groups.length - 1].stack.push(it);
        else groups.push({ item: it, stack: [], sack: s, origSack: s, origX: it.x, origY: it.y });
        i = j;
      }
      if (!toks[i] || toks[i].k !== 'end_block') throw bad();
      sacks.push({ head: head, groups: groups, tail: toks[i] });
      i++;
    }
    return { start: i0, grid: grid, sacks: sacks, end: i };
  }
  function groupCount(g) { return 1 + g.stack.length; }
  function writeSacks(toks, inv) {
    var mid = [];
    inv.sacks.forEach(function (sk) {
      var n = 0; sk.groups.forEach(function (g) { n += groupCount(g); });
      mid.push(sk.head[0], sk.head[1], { k: 'size', t: 'u', v: i32Bytes(n) });
      sk.groups.forEach(function (g) {
        var b = g.item.toks.slice();
        b[g.item.ix] = { k: 'pointX', t: 'u', v: i32Bytes(g.item.x) };
        b[g.item.iy] = { k: 'pointY', t: 'u', v: i32Bytes(g.item.y) };
        mid = mid.concat(b);
        g.stack.forEach(function (st) { mid = mid.concat(st.toks); });
      });
      mid.push(sk.tail);
    });
    return toks.slice(0, inv.start + 4).concat(mid, toks.slice(inv.end));
  }
  function placeGrid(cols, rows) { var g = []; for (var y = 0; y < rows; y++) { g.push([]); for (var x = 0; x < cols; x++) g[y].push(false); } return { c: cols, r: rows, g: g }; }
  function fits(gr, x, y, w, h) {
    if (x < 0 || y < 0 || x + w > gr.c || y + h > gr.r) return false;
    for (var yy = y; yy < y + h; yy++) for (var xx = x; xx < x + w; xx++) if (gr.g[yy][xx]) return false;
    return true;
  }
  function mark(gr, x, y, w, h) { for (var yy = y; yy < y + h; yy++) for (var xx = x; xx < x + w; xx++) gr.g[yy][xx] = true; }
  function repackForPc(toks, sizes, pack) {
    var inv = readSacks(toks);
    if (!inv) return { toks: toks, moved: [] };
    var szOf = function (it) { return sizes && sizes.map ? sizes.map[sizeKey(it.base)] : undefined; };
    var desc = function (g, extra) {
      var sz = szOf(g.item), l = labelOf(sizes, g.item.base, g.item.toks);
      return { name: l.name, nameZh: l.nameZh, nameEn: l.nameEn, baseName: g.item.base, sack: g.origSack, x: g.origX, y: g.origY, cols: sz ? sz[0] : null, rows: sz ? sz[1] : null, count: groupCount(g), reason: extra };
    };
    var moving = [], unknown = [];
    inv.sacks.forEach(function (sk, s) {
      var dm = pcSackDims(s);
      sk.groups.forEach(function (g) {
        if (g.item.x === -1 && g.item.y === -1) return;
        var sz = szOf(g.item);
        var w = sz ? sz[0] : 1, h = sz ? sz[1] : 1;
        var out = g.item.x < 0 || g.item.y < 0 || g.item.x + w > dm[0] || g.item.y + h > dm[1];
        if (!sz && (out || s > 0)) unknown.push(desc(g, 'nosize'));
        else if (out) moving.push(g);
      });
    });
    if (!moving.length && !unknown.length) return { toks: toks, moved: [] };
    if (!sizes || !sizes.map) throw ConvError('NOSIZES', '物品栏里有物品要换位置，但物品格子尺寸表没有读到。', 'Some items must be moved in the bags, but the item size table is missing.');
    if (moving.length) inv.sacks.forEach(function (sk) { sk.groups.forEach(function (g) {
      if (g.item.x === -1 && g.item.y === -1) return;
      if (!szOf(g.item) && unknown.every(function (u) { return u.baseName !== g.item.base || u.sack !== g.origSack || u.x !== g.origX || u.y !== g.origY; })) unknown.push(desc(g, 'nosize'));
    }); });
    if (unknown.length) throw repackError(unknown, []);
    var grids = inv.sacks.map(function (sk, s) { var dm = pcSackDims(s); return placeGrid(dm[0], dm[1]); });
    inv.sacks.forEach(function (sk, s) { sk.groups.forEach(function (g) {
      if (moving.indexOf(g) >= 0 || (g.item.x === -1 && g.item.y === -1)) return;
      var sz = szOf(g.item);
      if (!fits(grids[s], g.item.x, g.item.y, sz[0], sz[1])) { var lo = labelOf(sizes, g.item.base, g.item.toks); throw ConvError('OVERLAP', '物品栏（袋 ' + s + '）里原有物品互相重叠（' + lo.nameZh + ' ' + g.item.x + ',' + g.item.y + '），存档可能有问题。', 'Items overlap in bag ' + s + ' (' + lo.nameEn + ' ' + g.item.x + ',' + g.item.y + '); the save may be damaged.'); }
      mark(grids[s], g.item.x, g.item.y, sz[0], sz[1]);
    }); });
    var moved = [], failed = [], failedG = [];
    moving.forEach(function (g) {
      var sz = szOf(g.item), w = sz[0], h = sz[1];
      var order = [g.origSack, 0];
      for (var s2 = 1; s2 < inv.sacks.length; s2++) if (order.indexOf(s2) < 0) order.push(s2);
      var spot = null;
      for (var oi = 0; oi < order.length && !spot; oi++) {
        var gr = grids[order[oi]];
        for (var y = 0; y + h <= gr.r && !spot; y++) for (var x = 0; x + w <= gr.c && !spot; x++) if (fits(gr, x, y, w, h)) spot = { s: order[oi], x: x, y: y };
      }
      if (!spot) { failed.push(desc(g, 'nospace')); failedG.push(g); return; }
      mark(grids[spot.s], spot.x, spot.y, w, h);
      g.item.x = spot.x; g.item.y = spot.y; g.sack = spot.s;
      moved.push(labFields(sizes, g.item.base, g.item.toks, { baseName: g.item.base, count: groupCount(g), cols: w, rows: h, from: { sack: g.origSack, x: g.origX, y: g.origY }, to: { sack: spot.s, x: spot.x, y: spot.y } }));
    });
    var overflow = [];
    if (failed.length) {
      var stacked = failedG.filter(function (g) { return g.stack.length > 0; });
      if (!pack || !pack.overflow) throw repackError(failed, moved, pack && pack.hint);
      if (stacked.length) throw repackError(failed.map(function (u, k) { if (failedG[k].stack.length) u.reason = 'stack'; return u; }), moved);
      failedG.forEach(function (g, k) { g.sack = -1; overflow.push({ group: g, desc: failed[k] }); });
    }
    inv.sacks.forEach(function (sk, s) { sk.groups = sk.groups.filter(function (g) { return g.sack === s; }); });
    moving.forEach(function (g) { if (g.sack >= 0 && g.sack !== g.origSack) inv.sacks[g.sack].groups.push(g); });
    var nt = writeSacks(toks, inv);
    checkPcSacks(nt, sizes, toks, overflow.map(function (o) { return o.group; }));
    return { toks: nt, moved: moved, overflow: overflow };
  }
  function repackError(list, moved, hint) {
    var why = function (u) { return u.reason === 'nosize' ? ['不在物品格子尺寸表里', 'not in the item size table'] : u.reason === 'stack' ? ['电脑版物品栏里找不到放得下的空位；一叠的物品不自动放进仓库空间', 'no free space for it in the PC bags; stacks are not moved to the Storage Area automatically'] : ['电脑版物品栏里找不到放得下的空位', 'no free space for it in the PC bags']; };
    var pos = function (u) { return '袋 ' + u.sack + ' (' + u.x + ',' + u.y + ')' + (u.cols ? ' ' + u.cols + '×' + u.rows : ''); };
    var posEn = function (u) { return 'bag ' + u.sack + ' (' + u.x + ',' + u.y + ')' + (u.cols ? ' ' + u.cols + 'x' + u.rows : ''); };
    var zh = '手机版物品栏的扩展袋是 12×5，电脑版是 8×5。下面 ' + list.length + ' 件物品没法放进电脑版物品栏，所以没有转换（不出文件，原存档没动）。请先在手机上把它们挪到主背包或仓库空间、或者卖掉，再转：' +
      list.map(function (u) { return '\n· ' + (u.nameZh || u.name) + '（' + pos(u) + (u.count > 1 ? '，一叠 ' + u.count + ' 个' : '') + '）：' + why(u)[0]; }).join('');
    var en = 'Mobile extra bags are 12×5, PC bags are 8×5. The ' + list.length + ' item(s) below cannot be placed in the PC bags, so nothing was converted (no output; the original save is untouched). Move them to the main bag or the Storage Area on mobile, or sell them, then convert again:' +
      list.map(function (u) { return '\n- ' + (u.nameEn || u.name) + ' (' + posEn(u) + (u.count > 1 ? ', stack of ' + u.count : '') + '): ' + why(u)[1]; }).join('');
    if (hint) { zh += '\n' + hint.zh; en += '\n' + hint.en; }
    var e = ConvError('REPACK', zh, en);
    e.items = list; e.movedBeforeFail = moved; e.hint = hint ? hint.code || true : null;
    return e;
  }
  function movedNote(moved) {
    var p = function (o) { return '袋 ' + o.sack + ' (' + o.x + ',' + o.y + ')'; };
    var pe = function (o) { return 'bag ' + o.sack + ' (' + o.x + ',' + o.y + ')'; };
    return {
      zh: '电脑版物品栏的扩展袋比手机版窄（电脑版 8×5，手机版 12×5），这 ' + moved.length + ' 件物品换了位置，东西都在（袋 0 是主背包，袋 1 ~ 3 是扩展袋，坐标是（列，行），从 0 数）：' +
        moved.map(function (m) { return (m.nameZh || m.name) + (m.count > 1 ? '×' + m.count : '') + ' ' + p(m.from) + ' → ' + p(m.to); }).join('；'),
      en: 'PC extra bags are narrower than on mobile (PC 8×5, mobile 12×5), so these ' + moved.length + ' item(s) were moved; nothing is lost (bag 0 is the main bag, bags 1–3 are the extra bags; positions are (column, row) from 0): ' +
        moved.map(function (m) { return (m.nameEn || m.name) + (m.count > 1 ? ' x' + m.count : '') + ' ' + pe(m.from) + ' -> ' + pe(m.to); }).join('; '),
      moved: moved
    };
  }
  function toStashNote(list) {
    var f = function (o) { return '袋 ' + o.sack + ' (' + o.x + ',' + o.y + ')'; };
    var fe = function (o) { return 'bag ' + o.sack + ' (' + o.x + ',' + o.y + ')'; };
    return {
      zh: '电脑版物品栏的扩展袋比手机版窄（电脑版 8×5，手机版 12×5），物品栏里放不下的 ' + list.length + ' 件物品放进了仓库空间，东西都在（原来的位置：袋 0 是主背包，袋 1 ~ 3 是扩展袋，坐标是（列，行），从 0 数；仓库空间 16 列 × 15 行，从 1 数）：' +
        list.map(function (m) { return (m.nameZh || m.name) + '（原来在' + f(m.from) + '）→ 仓库空间第 ' + (m.to.y + 1) + ' 行第 ' + (m.to.x + 1) + ' 列'; }).join('；'),
      en: 'PC extra bags are narrower than on mobile (PC 8×5, mobile 12×5), so ' + list.length + ' item(s) that did not fit in the bags were put in the Storage Area; nothing is lost (original positions: bag 0 is the main bag, bags 1–3 are the extra bags, (column, row) from 0; the Storage Area has 16 columns × 15 rows, counted from 1): ' +
        list.map(function (m) { return (m.nameEn || m.name) + ' (was in ' + fe(m.from) + ') -> Storage Area row ' + (m.to.y + 1) + ', column ' + (m.to.x + 1); }).join('; '),
      toStash: list
    };
  }
  function sackItemSig(it) { return it.toks.filter(function (tk, q) { return q !== it.ix && q !== it.iy; }).map(function (tk) { return tk.k + ':' + bytesHex(tk.t === 'w' ? asciiBytes(tk.v) : tk.v); }).join('|'); }
  function checkPcSacks(nt, sizes, orig, removed) {
    var a = readSacks(nt), b = readSacks(orig);
    var bug = function () { return ConvError('REPACKBUG', '物品栏重排后物品对不上（网页出错），没有输出。', 'Items differ after rearranging bags (page error); no output.'); };
    var sigs = function (inv) {
      var l = [];
      inv.sacks.forEach(function (sk) { sk.groups.forEach(function (g) { [g.item].concat(g.stack).forEach(function (it) { l.push(sackItemSig(it)); }); }); });
      return l;
    };
    var la = sigs(a), lb = sigs(b);
    (removed || []).forEach(function (g) { [g.item].concat(g.stack).forEach(function (it) { var k = lb.indexOf(sackItemSig(it)); if (k < 0) throw bug(); lb.splice(k, 1); }); });
    if (la.sort().join('\n') !== lb.sort().join('\n')) throw bug();
    a.sacks.forEach(function (sk, s) {
      var dm = pcSackDims(s), gr = placeGrid(dm[0], dm[1]);
      sk.groups.forEach(function (g) {
        if (g.item.x === -1 && g.item.y === -1) return;
        var sz = sizes.map[sizeKey(g.item.base)];
        if (!fits(gr, g.item.x, g.item.y, sz[0], sz[1])) throw ConvError('REPACKBUG', '物品栏重排后袋 ' + s + ' 有物品出界或重叠（网页出错），没有输出。', 'Item out of bounds or overlapping in bag ' + s + ' after rearranging (page error); no output.');
        mark(gr, g.item.x, g.item.y, sz[0], sz[1]);
      });
    });
  }
  function chrPcToMobile(b, notes, opts) {
    opts = opts || {};
    var p = parseChr(b);
    if (p.header.platform !== 'pc') throw ConvError('WRONGSRC', '这个 Player.chr 不是电脑版的（headerVersion ' + p.header.headerVersion + '）。', 'This Player.chr is not a PC save (headerVersion ' + p.header.headerVersion + ').');
    var t = p.toks.slice();
    t[0] = { k: 'headerVersion', t: 'u', v: u32Bytes(4) };
    var iL = findTok(t, 'playerLevel');
    if (iL < 0 || findTok(t, 'playerVersion') !== iL + 1) throw ConvError('LAYOUT', '电脑版存档里 playerLevel 后面不是 playerVersion，不认识的格式。', 'Unexpected PC layout: playerVersion does not follow playerLevel.');
    var cd = opts.currentDifficulty == null ? 0 : opts.currentDifficulty;
    t.splice(iL + 1, 0, { k: 'currentDifficulty', t: 'u', v: u32Bytes(cd) });
    var iN = findTok(t, 'myPlayerName');
    if (iN < 0) throw ConvError('NOFIELD', '电脑版存档里没有人物名。', 'This PC save has no character name.');
    if (opts.rename != null) setName(t, opts.rename);
    var name = t[iN].v;
    t.splice(iN, 0, { k: 'mySaveId', t: 's', v: asciiBytes(mobileSaveId(name)) });
    notes.push({ zh: '手机「当前难度」写成 ' + cd + '（0 普通）：电脑版不存这一项，进游戏后自己选', en: 'Mobile “current difficulty” set to ' + cd + ' (0 = Normal): PC does not store it; pick it in game' });
    var out = writeKV(t, 4);
    return { bytes: out, toks: t, srcToks: p.toks, name: name };
  }
  function QR(b) { this.b = b; this.i = 0; this.h = []; }
  QR.prototype.read = function (n) { var i = this.i; if (i + n > this.b.length) throw ConvError('EOF', 'Quest.myw 提前结束。', 'Quest.myw ended early.'); this.i += n; return this.b.subarray(i, i + n); };
  QR.prototype.uint = function () { return u32le(this.read(4), 0); };
  QR.prototype.string = function (w) { var n = this.uint(); return this.read(n * (w || 1)); };
  QR.prototype.key = function (k, kind) {
    var i = this.i; var s = this.string();
    if (bytesAscii(s) !== k) throw ConvError('QUEST', 'Quest.myw 在偏移 ' + i + ' 处应是 ' + k + '。', 'Quest.myw: expected ' + k + ' at offset ' + i + '.');
    var v = kind ? this.string(kind) : this.uint();
    this.h.push([k, i, this.i, v]); return v;
  };
  QR.prototype.md = function () {
    if (bytesAscii(this.string()) !== 'questName') throw ConvError('QUEST', 'Quest.myw 缺 questName。', 'Quest.myw: questName missing.');
    if (this.key('md5ChunkCount') !== 4) throw ConvError('QUEST', 'Quest.myw md5ChunkCount 不是 4。', 'Quest.myw: md5ChunkCount is not 4.');
    var parts = [];
    for (var j = 0; j < 4; j++) parts.push(bytesHex(u32Bytes(this.key('md5Chunk'))));
    return parts.join('');
  };
  QR.prototype.begin = function () { if (this.key('begin_block') !== 0xb01dface) throw ConvError('QUEST', 'Quest.myw begin_block 标记不对。', 'Quest.myw: bad begin_block.'); };
  QR.prototype.end = function () { if (this.key('end_block') !== 0xdeadc0de) throw ConvError('QUEST', 'Quest.myw end_block 标记不对。', 'Quest.myw: bad end_block.'); };
  QR.prototype.collect = function (w) {
    this.rows = [];
    var sections = ['Trigger', 'Reward'];
    for (var si = 0; si < 2; si++) {
      var section = sections[si];
      this.begin();
      var n = this.key(section === 'Trigger' ? 'numberOfTriggers' : 'numRewards');
      for (var j = 0; j < n; j++) {
        var i = this.i;
        var has = this.i + 15 <= this.b.length && bytesAscii(this.b.subarray(i + 4, i + 15)) === 'begin_block';
        if (has) this.begin();
        var f;
        if (section === 'Trigger') f = [this.md(), this.key('stepIdx'), this.key('triggerIdx'), this.key('target')];
        else f = [this.md(), this.key('region'), bytesAscii(this.key('locationTag', 1)), bytesAscii(this.key('titleTag', 1)), decodeWideRaw(this.key('text', w), w)];
        if (has) this.end();
        this.rows.push([section, j, has, f]);
      }
      this.end();
    }
    if (this.i !== this.b.length) throw ConvError('QUEST', 'Quest.myw 结尾还有多余字节。', 'Quest.myw: trailing bytes.');
    return this;
  };
  function decodeWideRaw(u8, w) { return decodeWide(u8, 0, u8.length / w, w); }
  function questConvert(data, fromW, toW) {
    var r = new QR(data).collect(fromW);
    var pieces = [], pos = 0;
    for (var q = 0; q < r.h.length; q++) {
      var hk = r.h[q];
      if (hk[0] !== 'text') continue;
      var i = hk[1], j = hk[2];
      var s = decodeWideRaw(hk[3], fromW);
      var w = new Writer(); writeWide(w, s, toW);
      pieces.push(data.subarray(pos, i + 8));
      pieces.push(w.out());
      pos = j;
    }
    pieces.push(data.subarray(pos));
    var out = concat(pieces);
    var back = new QR(out).collect(toW);
    if (JSON.stringify(back.rows) !== JSON.stringify(r.rows)) throw ConvError('QUESTCHK', 'Quest.myw 转换后和原件对不上，没有输出。', 'Quest.myw: converted file does not match the original, not written.');
    return { bytes: out, rows: r.rows.length };
  }
  function questRows(data, w) { return new QR(data).collect(w).rows; }
  var SIDE_CUT = {}, SIDE_ODD = {};
  function SideR(b) { this.b = b; this.i = 0; }
  SideR.prototype.skip = function (n) { if (this.i + n > this.b.length) throw SIDE_CUT; this.i += n; };
  SideR.prototype.uint = function () { var i = this.i; this.skip(4); return u32le(this.b, i); };
  SideR.prototype.string = function () { this.skip(this.uint()); };
  SideR.prototype.key = function (k) {
    var w = new Writer(); w.u32(k.length); w.ascii(k);
    var want = w.out();
    for (var j = 0; j < want.length; j++) {
      if (this.i + j >= this.b.length) throw SIDE_CUT;
      if (this.b[this.i + j] !== want[j]) throw SIDE_ODD;
    }
    this.i += want.length; return this;
  };
  SideR.prototype.any = function (keys) {
    var n = this.uint(), i = this.i, b = this.b;
    for (var q = 0; q < keys.length; q++) {
      var k = keys[q], j = 0;
      if (k.length !== n) continue;
      while (j < n && i + j < b.length && b[i + j] === k.charCodeAt(j)) j++;
      if (j === n) { this.i += n; return k; }
      if (i + j === b.length) throw SIDE_CUT;
    }
    throw SIDE_ODD;
  };
  var QUE_KEYS = ['begin_block', 'end_block', 'comments', 'crcFile', 'active', 'hasFired', 'conditionCount', 'isSatisfied', 'actionCount', 'isPendingFire', 'isDeluminate', 'noPrimaryDialog'];
  function sideFileCut(b, name) {
    var r = new SideR(b);
    try {
      if (/\.que$/.test(name)) {
        var depth = 0;
        do {
          var k = r.any(depth ? QUE_KEYS : ['begin_block']);
          if (k === 'comments') r.string(); else r.uint();
          if (k === 'begin_block') depth++; else if (k === 'end_block') depth--;
        } while (depth);
        return false;
      }
      if (name === 'savingchar.txt') { r.key('streaming').uint(); return false; }
      if (name === 'questtoken.myw') {
        if (r.key('versionNumber').uint() !== 1) return false;
        r.key('begin_block').uint();
        for (var n = r.key('numberOfTriggerTokens').uint(); n > 0; n--) {
          r.key('begin_block').uint(); r.key('name').string();
          for (var c = r.key('fileReferenceCount').uint(); c > 0; c--) r.key('fileReference').string();
          r.key('end_block').uint();
        }
        r.key('end_block').uint();
      } else {
        if (r.key('mapVersion').uint() !== 2) return false;
        r.key('mapPath').string(); r.key('modName').string();
        if (r.key('streamSpawnCoords').uint() !== 0) r.key('spawnCoords').skip(64);
      }
    } catch (e) { if (e === SIDE_CUT) return true; if (e !== SIDE_ODD) throw e; }
    return false;
  }
  function sideCopy(p, name, b) {
    if (!sideFileCut(b, name)) return b;
    var ce = chrCutError(); ce.zh = ce.zh.replace('存档文件', '「' + p + '」'); ce.en = ce.en.replace('The save file', '“' + p + '”'); ce.message = ce.zh + ' / ' + ce.en; ce.file = p; throw ce;
  }
  function parseStash(b) {
    if (b.length < 8) throw ConvError('STASH', '箱子文件太短。', 'Stash file too short.');
    var crc = u32le(b, 0);
    var calc = tqCrc32(b, 4);
    var toks = parseKV(b, 2, 4);
    return { crcStored: crc, crcCalc: calc, crcOk: crc === calc, toks: toks };
  }
  function writeStash(toks) {
    var body = writeKV(toks, 2);
    var w = new Writer(); w.u32(tqCrc32(body, 0)); w.bytes(body);
    return w.out();
  }
  var STASH_PC_W = 16, STASH_PC_H = 15;
  var STASH_MOBILE_W = 8, STASH_MOBILE_H = 10;
  var PC_PATH_PREFIX = 'C:\\Users\\Player\\Documents\\/My Games/Titan Quest - Immortal Throne/';
  var MOBILE_PATH_PREFIX = '/var/mobile/Containers/Data/Application/00000000-0000-0000-0000-000000000000/Documents/Preferences/';
  function stashFName(platform, kind, folder, page, ext) {
    if (platform === 'pc') {
      if (kind === 'private') return PC_PATH_PREFIX + 'SaveData/Main/' + folder + '/winsys.' + ext;
      if (kind === 'transfer') return PC_PATH_PREFIX + '/SaveData/Sys//winsys.' + ext;
      return PC_PATH_PREFIX + '/SaveData/Sys//miscsys.' + ext;
    }
    if (kind === 'private') return MOBILE_PATH_PREFIX + 'SaveData/Main/' + folder + '/' + page + 'winsys.' + ext;
    if (kind === 'transfer') return MOBILE_PATH_PREFIX + '/SaveData/Sys//winsys.' + ext;
    return MOBILE_PATH_PREFIX + '/SaveData/Sys/' + page + 'miscsys.' + ext;
  }
  function utf8Decode(u8) {
    var ascii = true; for (var i = 0; i < u8.length; i++) if (u8[i] > 0x7f) { ascii = false; break; }
    if (ascii) return bytesAscii(u8);
    if (typeof TextDecoder !== 'undefined') { try { return new TextDecoder('utf-8', { fatal: true }).decode(u8); } catch (e) { } }
    var s = ''; for (i = 0; i < u8.length; i++) s += String.fromCharCode(u8[i]); return s;
  }
  function readStashFile(b) {
    var p = parseStash(b), t = p.toks, i = 0;
    var bad = function (why, whyEn) { return ConvError('STASHLAYOUT', '箱子文件的格式不认识（' + why + '）。', 'Unrecognized stash file layout (' + whyEn + ').'); };
    var want = function (k) { if (!t[i] || t[i].k !== k) throw bad('第 ' + i + ' 个键应为 ' + k, 'key ' + i + ' should be ' + k); return t[i++]; };
    var head = want('begin_block');
    var ver = tokU(want('stashVersion'));
    var fnTok = want('fName'), fn = utf8Decode(fnTok.v);
    var w = tokU(want('sackWidth')), h = tokU(want('sackHeight'));
    var n = tokU(want('numItems'));
    var items = [];
    for (var k = 0; k < n; k++) {
      var st = want('stackCount');
      if (!t[i] || t[i].k !== 'begin_block') throw bad('物品 ' + k, 'item ' + k);
      var d = 0, j = i;
      do { if (!t[j]) throw bad('物品 ' + k + ' 没结束', 'item ' + k + ' is not closed'); if (t[j].k === 'begin_block') d++; else if (t[j].k === 'end_block') d--; j++; } while (d > 0);
      var blk = t.slice(i, j); i = j;
      var ib = -1; blk.forEach(function (tk, q) { if (tk.k === 'baseName' && ib < 0) ib = q; });
      if (ib < 0) throw bad('物品 ' + k + ' 没有 baseName', 'item ' + k + ' has no baseName');
      var x = tokF32(want('xOffset')), y = tokF32(want('yOffset'));
      if (x !== Math.floor(x) || y !== Math.floor(y)) throw bad('物品 ' + k + ' 坐标不是整数', 'item ' + k + ' has non-integer coordinates');
      items.push({ stack: st, block: blk, base: bytesAscii(blk[ib].v), x: x, y: y });
    }
    var unlocked = null;
    if (t[i] && t[i].k === 'unlockedInventory') unlocked = tokU(t[i++]);
    var tail = want('end_block');
    if (i !== t.length) throw bad('结尾多出 ' + (t.length - i) + ' 个键', (t.length - i) + ' extra key(s) at the end');
    return { crcOk: p.crcOk, version: ver, fName: fn, fNameBytes: fnTok.v, w: w, h: h, items: items, unlocked: unlocked, head: head, tail: tail };
  }
  function writeStashFile(st, platform, fName, unlocked, enc) {
    var t = [st.head || { k: 'begin_block', t: 'u', v: u32Bytes(0xB01DFACE) },
      { k: 'stashVersion', t: 'u', v: u32Bytes(platform === 'pc' ? 5 : 6) },
      { k: 'fName', t: 's', v: (enc || utf8)(fName) },
      { k: 'sackWidth', t: 'u', v: u32Bytes(st.w) }, { k: 'sackHeight', t: 'u', v: u32Bytes(st.h) },
      { k: 'numItems', t: 'u', v: u32Bytes(st.items.length) }];
    st.items.forEach(function (it) {
      t.push(it.stack);
      t = t.concat(it.block);
      t.push({ k: 'xOffset', t: 'u', v: f32Bytes(it.x) }, { k: 'yOffset', t: 'u', v: f32Bytes(it.y) });
    });
    if (platform !== 'pc') t.push({ k: 'unlockedInventory', t: 'u', v: u32Bytes(unlocked ? 1 : 0) });
    t.push(st.tail || { k: 'end_block', t: 'u', v: u32Bytes(0xDEADC0DE) });
    return writeStash(t);
  }
  function pickStashPair(files, base, label, labelEn, warnings) {
    var g = files.filter(function (f) { return f.path.toLowerCase() === base + '.dxg'; })[0];
    var b = files.filter(function (f) { return f.path.toLowerCase() === base + '.dxb'; })[0];
    var sg = null, sb = null, eg = null;
    if (g) { try { sg = readStashFile(g.data); } catch (e) { eg = e; } }
    if (b) { try { sb = readStashFile(b.data); } catch (e) { if (!sg) throw e; } }
    if (sg && sg.crcOk) {
      if (sb && sb.crcOk && stashSig(sg) !== stashSig(sb)) warnings.push({ zh: label + '：.dxg 和 .dxb 内容不一样，用的是 .dxg（游戏先读它）', en: labelEn + ': .dxg and .dxb differ; the .dxg was used (the game reads it first)' });
      return { st: sg, from: g.path };
    }
    if (sb && sb.crcOk) { warnings.push({ zh: label + '：.dxg ' + (g ? '校验不对或打不开' : '没有') + '，用的是 .dxb 备份', en: labelEn + ': .dxg ' + (g ? 'is damaged' : 'is missing') + '; the .dxb backup was used' }); return { st: sb, from: b.path }; }
    if (g || b) throw eg || ConvError('STASHCRC', label + '：.dxg 和 .dxb 的校验都不对，文件可能坏了。', labelEn + ': both .dxg and .dxb fail the checksum; the files may be damaged.');
    return null;
  }
  function stashSig(st) {
    return st.w + 'x' + st.h + '|' + st.unlocked + '|' + st.items.map(function (it) { return itemSig(it) + '@' + it.x + ',' + it.y; }).join(';');
  }
  function itemSig(it) { return bytesHex(it.stack.v) + '|' + it.block.map(function (tk) { return tk.k + ':' + bytesHex(tk.v); }).join('|'); }
  function stashSize(sizes, it) { var z = sizes && sizes.map ? sizes.map[sizeKey(it.base)] : null; return z || null; }
  function bigFirst(list, sizes) {
    return list.map(function (it, i) { return { it: it, i: i, z: stashSize(sizes, it) }; }).sort(function (a, b) {
      var aa = a.z[0] * a.z[1], bb = b.z[0] * b.z[1];
      return bb - aa || b.z[1] - a.z[1] || b.z[0] - a.z[0] || a.i - b.i;
    });
  }
  function packInto(list, sizes, regions) {
    var placed = [], failed = [];
    bigFirst(list, sizes).forEach(function (o) {
      var w = o.z[0], h = o.z[1], spot = null;
      for (var r = 0; r < regions.length && !spot; r++) {
        var gr = regions[r].grid;
        for (var y = 0; y + h <= gr.r && !spot; y++) for (var x = 0; x + w <= gr.c && !spot; x++) if (fits(gr, x, y, w, h)) spot = { r: regions[r], x: x, y: y };
      }
      if (!spot) { failed.push(o.it); return; }
      mark(spot.r.grid, spot.x, spot.y, w, h);
      placed.push({ it: o.it, tag: spot.r.tag, x: spot.x + spot.r.dx, y: spot.y + spot.r.dy });
    });
    return { placed: placed, failed: failed };
  }
  function cloneItem(it, x, y) { return { stack: it.stack, block: it.block, base: it.base, x: x, y: y, src: it.src || null }; }
  function stashRefuse(kindZh, kindEn, list, reasonOf) {
    var zh = kindZh + '放不下，没有转换（不出文件，原存档没动）。下面 ' + list.length + ' 件物品放不进去，请先在原来的平台上把它们拿出来（放到人物身上、卖掉等），再转：' +
      list.map(function (u) { return '\n· ' + (u.nameZh || u.name) + '（' + u.where + (u.size ? ' ' + u.size[0] + '×' + u.size[1] : '') + (u.count > 1 ? '，一叠 ' + u.count + ' 个' : '') + '）：' + reasonOf(u)[0]; }).join('');
    var en = 'The ' + kindEn + ' does not fit, so nothing was converted (no output; the original save is untouched). The ' + list.length + ' item(s) below do not fit; take them out on the original platform first (move to your character, sell, etc.), then convert again:' +
      list.map(function (u) { return '\n- ' + (u.nameEn || u.name) + ' (' + u.whereEn + (u.size ? ' ' + u.size[0] + 'x' + u.size[1] : '') + (u.count > 1 ? ', stack of ' + u.count : '') + '): ' + reasonOf(u)[1]; }).join('');
    var e = ConvError('STASHFULL', zh, en);
    e.items = list;
    return e;
  }
  function itemDesc(it, sizes, where, whereEn, reason) {
    return labFields(sizes, it.base, it.block, { baseName: it.base, where: where, whereEn: whereEn, size: stashSize(sizes, it), count: tokU(it.stack) + 1, reason: reason });
  }
  var REASONS = function (u) { return u.reason === 'nosize' ? ['不在物品格子尺寸表里', 'not in the item size table'] : ['找不到放得下的空位', 'no free space for it']; };
  function mergePagesToPc(pages, sizes, kindZh, kindEn) {
    var ne = [];
    pages.forEach(function (st, i) { if (st && st.items.length) ne.push(i); });
    var area = function (i) { var s = 0; pages[i].items.forEach(function (it) { var z = stashSize(sizes, it); s += z ? z[0] * z[1] : 1; }); return s; };
    var known = function (i) { return pages[i].items.every(function (it) { return !!stashSize(sizes, it); }); };
    var all11 = function (i) { return pages[i].items.every(function (it) { var z = stashSize(sizes, it); return z && z[0] === 1 && z[1] === 1; }); };
    var out = [], how;
    var side = function (list) { list.forEach(function (pi, k) { pages[pi].items.forEach(function (it) { out.push(cloneItem(it, it.x + 8 * k, it.y)); }); }); };
    var moved = [];
    if (ne.length <= 2) {
      side(ne);
      how = ne.length === 0 ? { zh: '三页都是空的', en: 'all three pages are empty', mode: 'empty' } :
        { zh: ne.map(function (pi, k) { return '第 ' + (pi + 1) + ' 页原样放' + (k ? '右半边（第 9 ~ 16 列）' : '左半边（第 1 ~ 8 列）'); }).join('，') + '，第 1 ~ 10 行', en: ne.map(function (pi, k) { return 'page ' + (pi + 1) + ' as it is on the ' + (k ? 'right half (columns 9-16)' : 'left half (columns 1-8)'); }).join(', ') + ', rows 1–10', mode: 'side' };
      return { items: out, how: how, moved: moved, bottomPage: null };
    }
    var cands = ne.filter(known).sort(function (a, b) { return (all11(a) ? 0 : 1) - (all11(b) ? 0 : 1) || area(a) - area(b) || a - b; });
    for (var c = 0; c < cands.length; c++) {
      var bp = cands[c], top = ne.filter(function (i) { return i !== bp; });
      var gr = placeGrid(STASH_PC_W, 5);
      var res = packInto(pages[bp].items, sizes, [{ grid: gr, dx: 0, dy: 10, tag: 'bottom' }]);
      if (res.failed.length) continue;
      side(top);
      res.placed.forEach(function (p) { out.push(cloneItem(p.it, p.x, p.y)); moved.push(labFields(sizes, p.it.base, p.it.block, { from: { page: bp, x: p.it.x, y: p.it.y }, to: { x: p.x, y: p.y } })); });
      how = { zh: '第 ' + (top[0] + 1) + '、' + (top[1] + 1) + ' 页原样并排放第 1 ~ 10 行，第 ' + (bp + 1) + ' 页的 ' + pages[bp].items.length + ' 件按大小重新摆进第 11 ~ 15 行', en: 'pages ' + (top[0] + 1) + ' and ' + (top[1] + 1) + ' side by side as they are in rows 1–10; the ' + pages[bp].items.length + ' item(s) of page ' + (bp + 1) + ' rearranged by size into rows 11–15', mode: 'bottom' };
      return { items: out, how: how, moved: moved, bottomPage: bp };
    }
    var allItems = [], unk = [];
    ne.forEach(function (pi) { pages[pi].items.forEach(function (it) { it.src = { page: pi }; allItems.push(it); if (!stashSize(sizes, it)) unk.push(itemDesc(it, sizes, '第 ' + (pi + 1) + ' 页 (' + it.x + ',' + it.y + ')', 'page ' + (pi + 1) + ' (' + it.x + ',' + it.y + ')', 'nosize')); }); });
    if (unk.length) throw stashRefuse(kindZh, kindEn, unk, REASONS);
    var res2 = packInto(allItems, sizes, [{ grid: placeGrid(STASH_PC_W, STASH_PC_H), dx: 0, dy: 0, tag: 'all' }]);
    if (res2.failed.length) throw stashRefuse(kindZh, kindEn, res2.failed.map(function (it) { return itemDesc(it, sizes, '第 ' + (it.src.page + 1) + ' 页 (' + it.x + ',' + it.y + ')', 'page ' + (it.src.page + 1) + ' (' + it.x + ',' + it.y + ')', 'nospace'); }), REASONS);
    res2.placed.forEach(function (p) { out.push(cloneItem(p.it, p.x, p.y)); moved.push(labFields(sizes, p.it.base, p.it.block, { from: { page: p.it.src.page, x: p.it.x, y: p.it.y }, to: { x: p.x, y: p.y } })); });
    return { items: out, moved: moved, bottomPage: null, how: { zh: '三页摆不成「两页并排 + 一页在下面」，全部 ' + allItems.length + ' 件按大小（大的先放）重新摆', en: 'the three pages could not be laid out as “two side by side + one below”, so all ' + allItems.length + ' item(s) were rearranged by size (largest first)', mode: 'all' } };
  }
  function splitPcToPages(st, sizes, kindZh, kindEn) {
    var unk = st.items.filter(function (it) { return !stashSize(sizes, it); });
    if (unk.length) throw stashRefuse(kindZh, kindEn, unk.map(function (it) { return itemDesc(it, sizes, '(' + it.x + ',' + it.y + ')', '(' + it.x + ',' + it.y + ')', 'nosize'); }), REASONS);
    var pages = [[], [], []], grids = [0, 1, 2].map(function () { return placeGrid(STASH_MOBILE_W, STASH_MOBILE_H); }), rest = [];
    st.items.forEach(function (it) {
      var z = stashSize(sizes, it);
      var pg = it.x + z[0] <= 8 && it.y + z[1] <= 10 ? 0 : it.x >= 8 && it.x + z[0] <= 16 && it.y + z[1] <= 10 ? 1 : -1;
      if (pg < 0) { rest.push(it); return; }
      var x = it.x - 8 * pg;
      if (!fits(grids[pg], x, it.y, z[0], z[1])) { var lo = labelOf(sizes, it.base, it.block); throw ConvError('OVERLAP', kindZh + '里原有物品互相重叠（' + lo.nameZh + ' ' + it.x + ',' + it.y + '），存档可能有问题。', 'Items overlap in the ' + kindEn + ' (' + lo.nameEn + ' ' + it.x + ',' + it.y + '); the save may be damaged.'); }
      mark(grids[pg], x, it.y, z[0], z[1]);
      pages[pg].push(cloneItem(it, x, it.y));
    });
    var moved = [];
    if (rest.length) {
      var res = packInto(rest, sizes, [{ grid: grids[2], dx: 0, dy: 0, tag: 2 }, { grid: grids[0], dx: 0, dy: 0, tag: 0 }, { grid: grids[1], dx: 0, dy: 0, tag: 1 }]);
      if (res.failed.length) throw stashRefuse(kindZh, kindEn, res.failed.map(function (it) { return itemDesc(it, sizes, '(' + it.x + ',' + it.y + ')', '(' + it.x + ',' + it.y + ')', 'nospace'); }), REASONS);
      res.placed.forEach(function (p) { pages[p.tag].push(cloneItem(p.it, p.x, p.y)); moved.push(labFields(sizes, p.it.base, p.it.block, { from: { x: p.it.x, y: p.it.y }, to: { page: p.tag, x: p.x, y: p.y } })); });
    }
    return { pages: pages, moved: moved };
  }
  function fitPcToOnePage(st, sizes, kindZh, kindEn) {
    var gr = placeGrid(STASH_MOBILE_W, STASH_MOBILE_H), keep = [], rest = [];
    st.items.forEach(function (it) {
      var z = stashSize(sizes, it);
      if (z && it.x + z[0] <= 8 && it.y + z[1] <= 10 && fits(gr, it.x, it.y, z[0], z[1])) { mark(gr, it.x, it.y, z[0], z[1]); keep.push(cloneItem(it, it.x, it.y)); }
      else rest.push(it);
    });
    var unk = rest.filter(function (it) { return !stashSize(sizes, it); });
    if (unk.length) throw stashRefuse(kindZh, kindEn, unk.map(function (it) { return itemDesc(it, sizes, '(' + it.x + ',' + it.y + ')', '(' + it.x + ',' + it.y + ')', 'nosize'); }), REASONS);
    var moved = [];
    if (rest.length) {
      var res = packInto(rest, sizes, [{ grid: gr, dx: 0, dy: 0, tag: 0 }]);
      if (res.failed.length) throw stashRefuse(kindZh, kindEn, res.failed.map(function (it) { return itemDesc(it, sizes, '(' + it.x + ',' + it.y + ')', '(' + it.x + ',' + it.y + ')', 'nospace'); }), REASONS);
      res.placed.forEach(function (p) { keep.push(cloneItem(p.it, p.x, p.y)); moved.push(labFields(sizes, p.it.base, p.it.block, { from: { x: p.it.x, y: p.it.y }, to: { x: p.x, y: p.y } })); });
    }
    return { items: keep, moved: moved };
  }
  function checkStashLayout(srcItems, outPages, w, h, sizes) {
    var a = srcItems.map(itemSig).sort().join('\n');
    var all = []; outPages.forEach(function (l) { all = all.concat(l); });
    var b = all.map(itemSig).sort().join('\n');
    if (a !== b) throw ConvError('STASHBUG', '箱子转换后物品对不上（网页出错），没有输出。', 'Stash items differ after conversion (page error); no output.');
    outPages.forEach(function (l) {
      var gr = placeGrid(w, h);
      l.forEach(function (it) {
        var z = stashSize(sizes, it) || [1, 1];
        if (!fits(gr, it.x, it.y, z[0], z[1])) throw ConvError('STASHBUG', '箱子转换后有物品出界或重叠（网页出错），没有输出。', 'Stash item out of bounds or overlapping after conversion (page error); no output.');
        mark(gr, it.x, it.y, z[0], z[1]);
      });
    });
  }
  function movedText(moved, toPc) {
    var f = function (o) { return (o.page != null ? '第 ' + (o.page + 1) + ' 页 ' : '') + '(' + o.x + ',' + o.y + ')'; };
    var fe = function (o) { return (o.page != null ? 'page ' + (o.page + 1) + ' ' : '') + '(' + o.x + ',' + o.y + ')'; };
    return { zh: moved.map(function (m) { return (m.nameZh || m.name) + ' ' + f(m.from) + ' → ' + f(m.to); }).join('；'), en: moved.map(function (m) { return (m.nameEn || m.name) + ' ' + fe(m.from) + ' -> ' + fe(m.to); }).join('; ') };
  }
  var STASH_ITEM_KEYS = ['begin_block', 'baseName', 'prefixName', 'suffixName', 'relicName', 'relicBonus', 'seed', 'var1', 'relicName2', 'relicBonus2', 'var2', 'end_block'];
  function sackItemToStash(g, sizes) {
    var tk = g.item.toks, L = STASH_ITEM_KEYS.length;
    var inner = tk.slice(1, 1 + L);
    var ok = tk.length === L + 4 && tk[0].k === 'begin_block' && inner.map(function (x) { return x.k; }).join(',') === STASH_ITEM_KEYS.join(',') &&
      tk[L + 1].k === 'pointX' && tk[L + 2].k === 'pointY' && tk[L + 3].k === 'end_block' && g.stack.length === 0;
    var lo = labelOf(sizes, g.item.base, g.item.toks);
    if (!ok) throw ConvError('OVERFLOWLAYOUT', '物品栏里的 ' + lo.nameZh + ' 格式和仓库空间里的物品对不上，没法放进仓库空间，所以没有转换（不出文件，原存档没动）。', 'The bag item ' + lo.nameEn + ' does not have the layout of a Storage Area item, so it cannot go into the Storage Area; nothing was converted (no output; the original save is untouched).');
    return { stack: { k: 'stackCount', t: 'u', v: u32Bytes(0) }, block: inner, base: g.item.base, x: g.origX, y: g.origY, fromBag: { sack: g.origSack, x: g.origX, y: g.origY } };
  }
  function convertPagedStash(kind, srcFiles, to, folder, sizes, warnings, enc, extra) {
    var kindZh = kind === 'private' ? '仓库空间' : '遗物保险库', kindEn = kind === 'private' ? 'Storage Area' : 'Relic Vault';
    var stem = kind === 'private' ? 'winsys' : 'miscsys';
    var out = [];
    if (to === 'pc') {
      var pages = [0, 1, 2].map(function (n) { var r = pickStashPair(srcFiles, n + stem, kindZh + '第 ' + (n + 1) + ' 页', kindEn + ' page ' + (n + 1), warnings); return r ? r.st : null; });
      if (!pages.some(Boolean)) return null;
      var src = []; pages.forEach(function (p) { if (p) src = src.concat(p.items); });
      var m = mergePagesToPc(pages, sizes, kindZh, kindEn);
      var items = m.items, toStash = [];
      if (extra && extra.length) {
        var fg = placeGrid(STASH_PC_W, STASH_PC_H);
        m.items.forEach(function (it) {
          var z = stashSize(sizes, it);
          if (!z) throw ConvError('OVERFLOWNOSIZE', kindZh + '里的 ' + labelOf(sizes, it.base, it.block).nameZh + ' 不在物品格子尺寸表里，不知道箱子哪里有空位，物品栏放不下的物品没法放进去，所以没有转换（不出文件，原存档没动）。', 'The ' + kindEn + ' item ' + labelOf(sizes, it.base, it.block).nameEn + ' is not in the item size table, so the free space in it is unknown and the items that do not fit in the bags cannot be put there; nothing was converted (no output; the original save is untouched).');
          if (!fits(fg, it.x, it.y, z[0], z[1])) throw ConvError('STASHBUG', '箱子转换后有物品出界或重叠（网页出错），没有输出。', 'Stash item out of bounds or overlapping after conversion (page error); no output.');
          mark(fg, it.x, it.y, z[0], z[1]);
        });
        var unkx = extra.filter(function (it) { return !stashSize(sizes, it); });
        if (unkx.length) throw ConvError('STASHBUG', '物品栏物品不在尺寸表里（网页出错），没有输出。', 'Bag item not in the size table (page error); no output.');
        var px = packInto(extra, sizes, [{ grid: fg, dx: 0, dy: 0, tag: 'free' }]);
        if (px.failed.length) throw repackError(px.failed.map(function (it) { return it.desc; }), [], { zh: kindZh + '也满了，这些物品也放不进去。', en: 'The ' + kindEn + ' is full too, so these items do not fit there either.', code: 'stashfull' });
        px.placed.forEach(function (p) {
          items = items.concat([cloneItem(p.it, p.x, p.y)]);
          toStash.push(labFields(sizes, p.it.base, p.it.block, { baseName: p.it.base, from: p.it.fromBag, to: { x: p.x, y: p.y } }));
        });
      }
      var st = { head: (pages.filter(Boolean)[0]).head, tail: (pages.filter(Boolean)[0]).tail, w: STASH_PC_W, h: STASH_PC_H, items: items };
      checkStashLayout(src.concat(extra || []), [items], STASH_PC_W, STASH_PC_H, sizes);
      ['dxg', 'dxb'].forEach(function (ext) { out.push({ path: stem + '.' + ext, data: writeStashFile(st, 'pc', stashFName('pc', kind, folder, null, ext), undefined, enc) }); });
      var mt = movedText(m.moved);
      var nzh = kindZh + '：手机版 3 页（每页 8×10）合成电脑版一页 16×15（等于扩充两次）。' + m.how.zh + '。共 ' + src.length + ' 件，一件不少' + (m.moved.length ? '；换了位置的 ' + m.moved.length + ' 件：' + mt.zh : '') + (toStash.length ? '；另外放进了物品栏放不下的 ' + toStash.length + ' 件（见下一条）' : '');
      var nen = 'The ' + kindEn + ': 3 mobile pages (8×10 each) merged into one PC page of 16×15 (the same as upgrading twice). ' + m.how.en + '. ' + src.length + ' item(s), none lost' + (m.moved.length ? '; ' + m.moved.length + ' moved: ' + mt.en : '') + (toStash.length ? '; also ' + toStash.length + ' item(s) from the bags that did not fit there (see the next note)' : '');
      var sinfo = { kind: kind, mode: m.how.mode, items: src.length, moved: m.moved, bottomPage: m.bottomPage };
      if (toStash.length) sinfo.fromBags = toStash.length;
      return { files: out, toStash: toStash, note: { zh: nzh, en: nen, stash: sinfo } };
    }
    var r = pickStashPair(srcFiles, stem, kindZh, kindEn, warnings);
    if (!r) return null;
    var s = splitPcToPages(r.st, sizes, kindZh, kindEn);
    checkStashLayout(r.st.items, s.pages, STASH_MOBILE_W, STASH_MOBILE_H, sizes);
    var nUnl = Math.max(1, Math.min(3, Math.floor(r.st.h / 5)));
    [0, 1, 2].forEach(function (n) {
      var st2 = { head: r.st.head, tail: r.st.tail, w: STASH_MOBILE_W, h: STASH_MOBILE_H, items: s.pages[n] };
      var unl = n < nUnl || s.pages[n].length > 0;
      ['dxg', 'dxb'].forEach(function (ext) { out.push({ path: n + stem + '.' + ext, data: writeStashFile(st2, 'mobile', stashFName('mobile', kind, folder, n, ext), unl) }); });
    });
    var mt2 = movedText(s.moved);
    return { files: out, note: { zh: kindZh + '：电脑版一页 16×' + r.st.h + ' 拆成手机版 3 页（每页 8×10）：左 8 列第 1 ~ 10 行 → 第 1 页、右 8 列 → 第 2 页，其余按大小摆进第 3 页（放不下再放第 1、2 页的空位）。共 ' + r.st.items.length + ' 件，一件不少' + (s.moved.length ? '；换了位置的 ' + s.moved.length + ' 件：' + mt2.zh : ''),
      en: 'The ' + kindEn + ': one PC page of 16x' + r.st.h + ' split into 3 mobile pages (8×10 each): left 8 columns of rows 1–10 → page 1, right 8 columns → page 2, the rest arranged by size into page 3 (then free space on pages 1 and 2). ' + r.st.items.length + ' item(s), none lost' + (s.moved.length ? '; ' + s.moved.length + ' moved: ' + mt2.en : ''),
      stash: { kind: kind, items: r.st.items.length, moved: s.moved, pcHeight: r.st.h, unlockedPages: [0, 1, 2].map(function (n) { return n < nUnl || s.pages[n].length > 0 ? 1 : 0; }) } } };
  }
  function convertTransfer(srcFiles, to, sizes, warnings) {
    var r = pickStashPair(srcFiles, 'winsys', '转移空间', 'Transfer Area', warnings);
    if (!r) return null;
    var out = [], items, moved = [], w, h;
    if (to === 'pc') { items = r.st.items.map(function (it) { return cloneItem(it, it.x, it.y); }); w = STASH_PC_W; h = STASH_PC_H; }
    else { var f = fitPcToOnePage(r.st, sizes, '转移空间', 'Transfer Area'); items = f.items; moved = f.moved; w = STASH_MOBILE_W; h = STASH_MOBILE_H; }
    checkStashLayout(r.st.items, [items], w, h, sizes);
    var st = { head: r.st.head, tail: r.st.tail, w: w, h: h, items: items };
    ['dxg', 'dxb'].forEach(function (ext) { out.push({ path: 'winsys.' + ext, data: writeStashFile(st, to, stashFName(to, 'transfer', null, null, ext), 0) }); });
    var mt = movedText(moved);
    var note = to === 'pc' ? { zh: '转移空间：手机版 1 页 8×10 原样放进电脑版 16×15 的左上角，共 ' + items.length + ' 件', en: 'Transfer Area: the mobile 8×10 page placed as it is in the top-left of the PC 16×15 page, ' + items.length + ' item(s)' }
      : { zh: '转移空间：电脑版 16×' + r.st.h + ' 转手机 1 页 8×10，共 ' + items.length + ' 件' + (moved.length ? '；换了位置的 ' + moved.length + ' 件：' + mt.zh : '，坐标都没变'), en: 'Transfer Area: PC 16x' + r.st.h + ' to one mobile 8×10 page, ' + items.length + ' item(s)' + (moved.length ? '; ' + moved.length + ' moved: ' + mt.en : ', no item moved') };
    note.stash = { kind: 'transfer', items: items.length, moved: moved };
    return { files: out, note: note };
  }
  function sysPlatform(files) {
    var has = function (re) { return files.some(function (f) { return re.test(f.path); }); };
    var mob = has(/^[012]miscsys\.dx[gb]$/i), pc = has(/^miscsys\.dx[gb]$/i);
    if (mob && pc) throw ConvError('SYSMIX', 'Sys 文件夹里同时有手机版和电脑版的遗物保险库文件，不知道是哪个平台的。', 'The Sys folder has both mobile and PC Relic Vault files; cannot tell which platform it is from.');
    if (mob) return 'mobile';
    if (pc) return 'pc';
    var w = ['winsys.dxg', 'winsys.dxb'].map(function (n) { return files.filter(function (f) { return f.path.toLowerCase() === n; })[0]; }).filter(Boolean);
    if (!w.length) return null;
    var ver = null, err = null;
    for (var i = 0; i < w.length; i++) {
      try {
        var st = readStashFile(w[i].data);
        if (st.crcOk) { ver = st.version; break; }
        if (ver === null) ver = st.version;
      } catch (e) { if (!err) err = e; }
    }
    if (ver === null) throw err;
    return ver >= 6 ? 'mobile' : 'pc';
  }
  function findSysFolders(all) {
    var roots = {};
    all.forEach(function (f) {
      var parts = f.path.split('/'), bn = parts[parts.length - 1];
      if (!/^(winsys|[012]?miscsys)\.dx[gb]$/i.test(bn)) return;
      var r = parts.slice(0, -1).join('/');
      if (all.some(function (g) { return g.path === (r ? r + '/' : '') + 'Player.chr'; })) return;
      roots[r] = 1;
    });
    return Object.keys(roots).sort().map(function (r) {
      var pre = r === '' ? '' : r + '/';
      var files = all.filter(function (f) { return f.path.indexOf(pre) === 0 && f.path.slice(pre.length).indexOf('/') < 0; }).map(function (f) { return { path: f.path.slice(pre.length), data: f.data }; });
      return { root: r, folder: r.split('/').pop() || 'Sys', files: files, sys: true };
    });
  }
  function detectSys(files) {
    var p = sysPlatform(files);
    if (!p) throw ConvError('NOSYS', '这里没有转移空间或遗物保险库文件。', 'No Transfer Area or Relic Vault files here.');
    var w = [], tr = pickStashPair(files, 'winsys', '转移空间', 'Transfer Area', w);
    var relic = 0;
    if (p === 'pc') { var rr = pickStashPair(files, 'miscsys', '遗物保险库', 'Relic Vault', w); relic = rr ? rr.st.items.length : null; }
    else [0, 1, 2].forEach(function (n) { var x = pickStashPair(files, n + 'miscsys', '遗物保险库', 'Relic Vault', w); if (x) relic += x.st.items.length; });
    return { platform: p, transferItems: tr ? tr.st.items.length : null, relicItems: relic };
  }
  function convertSys(files, opts) {
    opts = opts || {};
    var from = sysPlatform(files), to = opts.to;
    if (!from) throw ConvError('NOSYS', '这里没有转移空间或遗物保险库文件。', 'No Transfer Area or Relic Vault files here.');
    if (to !== 'pc' && to !== 'mobile') throw ConvError('TARGET', '目标平台只能是电脑版或手机版。', 'Target must be PC or mobile.');
    if (from === to) throw sameFormatError(from);
    var sizes = withNames(opts.itemSizes, opts.itemNames, to);
    if (!sizes || !sizes.map) throw ConvError('NOSIZES', '转换转移空间和遗物保险库需要物品格子尺寸表，但没有读到。', 'The item size table needed to convert the Transfer Area and Relic Vault is missing.');
    var notes = [], warnings = [], out = [], skipped = [];
    var used = {};
    var t = convertTransfer(files, to, sizes, warnings);
    if (t) { out = out.concat(t.files); notes.push(t.note); }
    var rl = convertPagedStash('relic', files, to, null, sizes, warnings);
    if (rl) { out = out.concat(rl.files); notes.push(rl.note); }
    out.forEach(function (f) { used[f.path] = 1; });
    files.forEach(function (f) {
      if (/^(winsys|[012]?miscsys)\.dx[gb]$/i.test(f.path)) return;
      skipped.push({ path: f.path, zh: /\.vdf$/i.test(f.path) ? 'Steam 云存档的记录文件，不带过去' : '不是转移空间、遗物保险库的文件，没带过去', en: /\.vdf$/i.test(f.path) ? 'Steam cloud bookkeeping file, not copied' : 'not a Transfer Area or Relic Vault file, not copied' });
    });
    warnings.unshift({ zh: '转移空间和遗物保险库是这个平台上所有人物共用的。把这个 Sys 文件夹放进去，会替换目标平台上现有的转移空间和遗物保险库：放进去之前，先把原来的 SaveData/Sys 文件夹整个复制一份备份。', en: 'The Transfer Area and Relic Vault are shared by all characters on a platform. Putting this Sys folder in replaces the existing Transfer Area and Relic Vault there: back up the existing SaveData/Sys folder first.' });
    out.sort(function (a, b) { return a.path < b.path ? -1 : a.path > b.path ? 1 : 0; });
    return { folder: 'Sys', from: from, to: to, files: out, notes: notes, warnings: warnings, skipped: skipped };
  }
  function baseName(p) { var k = p.lastIndexOf('/'); return k < 0 ? p : p.slice(k + 1); }
  function detectCharacter(files) {
    var chr = files.filter(function (f) { return f.path === 'Player.chr'; })[0];
    if (!chr) throw ConvError('NOCHR', '文件夹里没有 Player.chr，不是人物文件夹。', 'No Player.chr: this is not a character folder.');
    var ch = parseChr(chr.data), hdr = ch.header, p = ch.toks;
    return { platform: hdr.platform, headerVersion: hdr.headerVersion, summary: chrSummary(p) };
  }
  function convertCharacter(files, opts) {
    opts = opts || {};
    var kc = opts.keepCjkName;
    if (kc != null && kc !== false && kc !== '' && kc !== true && kc !== 'gbk' && kc !== 'big5') throw ConvError('KEEPCS', '「保留中文名」只能选简体中文（gbk）或繁体中文（big5）。', 'Keeping the Chinese name supports only gbk (Simplified) or big5 (Traditional).');
    var info = detectCharacter(files);
    var from = info.platform, to = opts.to;
    if (to !== 'pc' && to !== 'mobile') throw ConvError('TARGET', '目标平台只能是电脑版或手机版。', 'Target must be PC or mobile.');
    var sizesN = withNames(opts.itemSizes, opts.itemNames, to);
    var notes = [], skipped = [], out = [], warnings = [], stashIn = [], stashEnc;
    var name = info.summary.name;
    var newName = (opts.rename == null || opts.rename === '') ? null : opts.rename;
    if (newName != null) { var ne = checkNewName(newName); if (ne) throw ne; }
    if (newName === name) newName = null;
    var origName = name;
    if (newName != null) name = newName;
    if (from === to) throw sameFormatError(from);
    var folder;
    if (to === 'pc') {
      if (WIN_BAD.test(name)) throw ConvError('BADNAME', '人物名里有 Windows 文件名不能用的字符，没法建电脑版的人物文件夹：' + name, 'The character name contains characters Windows does not allow in folder names, so the PC character folder cannot be created: ' + name);
      if (!isAsciiName(name)) {
        var cs = kc === 'big5' ? 'big5' : kc ? 'gbk' : null;
        if (!cs) throw cjkNameError(name);
        var tbl = cs === 'big5' ? opts.big5 : opts.gbk;
        if (!tbl || !tbl.map) throw cs === 'big5' ? ConvError('NOBIG5', '保留中文名需要繁体中文字表，但没有读到。', 'The Traditional Chinese character table needed to keep the Chinese name is missing.') : ConvError('NOGBK', '保留中文名需要简体中文字表，但没有读到。', 'The Simplified Chinese character table needed to keep the Chinese name is missing.');
        var ge = gbkEncode(name, tbl);
        if (ge.bad.length) {
          var gl = ge.bad.map(function (ch) { return '「' + ch + '」(U+' + ch.codePointAt(0).toString(16).toUpperCase() + ')'; }).join('、');
          var glEn = ge.bad.map(function (ch) { return '"' + ch + '" (U+' + ch.codePointAt(0).toString(16).toUpperCase() + ')'; }).join(', ');
          var gerr = cs === 'big5' ?
            ConvError('NAMEBIG5', '名字「' + name + '」里有繁体中文 Windows 显示不了的字：' + gl + '。它们多半是简体字，例如「师」应为「師」。请在「改名（可选）」里改用繁体字或英文。', 'The name “' + name + '” contains characters that Traditional Chinese Windows cannot show: ' + glEn + '. They are most likely Simplified Chinese characters (for example 师 should be 師); use Traditional Chinese characters or English in “Rename (optional)”.') :
            ConvError('NAMEGBK', '名字「' + name + '」里有简体中文 Windows 也显示不了的字：' + gl + '。请在「改名（可选）」里换掉这些字，或改成英文字母和数字。', 'The name “' + name + '” contains characters that Simplified Chinese Windows cannot show either: ' + glEn + '. Replace them in “Rename (optional)”, or use English letters and digits.');
          gerr.chars = ge.bad; throw gerr;
        }
        var pe = (newName == null && checkOrigName(name)) || checkPcName(name); if (pe) throw pe;
        stashEnc = function (str) { return gbkEncode(str, tbl).bytes; };
        warnings.push(cs === 'big5' ?
          { zh: '保留了中文名「' + name + '」：只有繁体中文的 Windows（「非 Unicode 程序的语言」是繁体中文）才能看到这个人物；英文系统、简体中文的 Windows 都看不到。换电脑、把存档给别人时也一样。', en: 'The Chinese name “' + name + '” was kept: only Windows set to Traditional Chinese (the “language for non-Unicode programs”) will show this character; Windows set to English or Simplified Chinese will not. The same applies when you move the save to another computer or give it to someone.' } :
          { zh: '保留了中文名「' + name + '」：只有简体中文的 Windows（「非 Unicode 程序的语言」是简体中文）才能看到这个人物；英文系统的 Windows 看不到。换电脑、把存档给别人时也一样。', en: 'The Chinese name “' + name + '” was kept: only Windows set to Simplified Chinese (the “language for non-Unicode programs”) will show this character; Windows set to English will not. The same applies when you move the save to another computer or give it to someone.' });
      } else if (newName != null) { var pe2 = checkPcName(name); if (pe2) throw pe2; }
      else {
        var oe = checkOrigName(name); if (oe) throw oe;
        if (!pcCanType(name)) warnings.push({ zh: '人物名「' + name + '」里有电脑版起不出来的字（只能用字母、汉字、数字、空格和 - _ + \'，开头不能是空格）。转过去要是用不了，请在「改名（可选）」里换一个名字再转。', en: 'The name “' + name + '” cannot be typed in the PC game (only letters, Chinese characters, digits, spaces and - _ + \' are allowed, and it cannot start with a space). If it does not work there, enter another name under “Rename (optional)” and convert again.' });
      }
      folder = '_' + name;
    } else folder = '__save' + mobileSaveId(name);
    var chrW = { pc: 2, mobile: 4 };
    var pack = null, ovBy = {};
    if (to === 'pc') {
      var hasStash = files.some(function (f) { return f.path === baseName(f.path) && /^[012]winsys\.dx[gb]$/i.test(f.path); });
      if (opts.stash !== false && hasStash) pack = { overflow: true };
      else if (opts.stash === false) pack = { overflow: false, hint: { zh: '勾上仓库空间一起转，这些物品就能放进仓库空间。', en: 'Tick the Storage Area so it is converted too, and these items can go into the Storage Area.', code: 'nostash' } };
      else pack = { overflow: false, hint: { zh: '这个人物没有仓库空间文件，这些物品没地方放。', en: 'This character has no Storage Area file, so there is nowhere else to put these items.', code: 'nofile' } };
    }
    files.slice().sort(function (a, b) { return (a.path === 'Player.chr' ? 0 : 1) - (b.path === 'Player.chr' ? 0 : 1); }).forEach(function (f) {
      var p = f.path, bn = baseName(p);
      var lower = bn.toLowerCase();
      if (lower === '.ds_store' || bn.indexOf('._') === 0) { skipped.push({ path: p, zh: 'macOS 的系统文件，不是存档', en: 'macOS system file, not part of the save' }); return; }
      if (lower === 'fowdata.arz' || lower === 'fowdata.bak') { skipped.push({ path: p, zh: '地图迷雾：两边格式不同，不带过去，进游戏后已去过的地图重新变黑（传送点、任务不受影响）', en: 'map fog: formats differ, not copied; explored map areas become dark again (portals and quests are kept)' }); return; }
      if (lower === 'savingchar.txt') { if (to === 'pc') { skipped.push({ path: p, zh: '手机版专有的保存标记，电脑版不用', en: 'mobile-only save marker, not used on PC' }); } else out.push({ path: p, data: sideCopy(p, lower, f.data) }); return; }
      if (/^[012]?winsys\.dx[gb]$/i.test(bn) && p === bn) {
        if (opts.stash === false) { skipped.push({ path: p, zh: '仓库空间：这次选了不转', en: 'Storage Area: not converted (option off)' }); return; }
        var okName = from === 'pc' ? /^winsys\.dx[gb]$/i.test(bn) : /^[012]winsys\.dx[gb]$/i.test(bn);
        if (!okName) { skipped.push({ path: p, zh: '仓库空间文件名和人物的平台对不上，没带过去', en: 'Storage Area file name does not match the platform, not copied' }); warnings.push({ zh: '仓库空间文件名和平台对不上：' + p, en: 'Storage Area file name does not match the platform: ' + p }); return; }
        stashIn.push({ path: bn.toLowerCase(), data: f.data });
        return;
      }
      if (lower === 'playmenu.mnu') { skipped.push({ path: p, zh: '主菜单缓存，不带过去', en: 'main-menu cache, not copied' }); return; }
      if (lower === 'player.chr') {
        var r;
        try {
          r = to === 'pc' ? chrMobileToPc(f.data, p === 'Player.chr' ? notes : [], newName, sizesN, pack) : chrPcToMobile(f.data, p === 'Player.chr' ? notes : [], { currentDifficulty: opts.currentDifficulty, rename: newName });
        } catch (e) {
          if (e && e.zh && p !== 'Player.chr') { e.zh = p + '：' + e.zh; e.en = p + ': ' + e.en; e.message = e.zh + ' / ' + e.en; }
          if (e) e.file = p;
          throw e;
        }
        out.push({ path: p, data: r.bytes });
        if (r.overflow) ovBy[p] = r.overflow;
        return;
      }
      if (lower === 'quest.myw') {
        var q = questConvert(f.data, chrW[from], chrW[to]);
        out.push({ path: p, data: q.bytes });
        return;
      }
      if (lower === 'questtoken.myw' || lower === 'map.dat' || /\.que$/i.test(bn)) { out.push({ path: p, data: sideCopy(p, lower, f.data) }); return; }
      skipped.push({ path: p, zh: '不认识的文件，没带过去', en: 'unknown file, not copied' });
      warnings.push({ zh: '不认识的文件：' + p, en: 'Unknown file: ' + p });
    });
    var ov = ovBy['Player.chr'] || [];
    var ovSig = function (l) { return l.map(function (o) { var g = o.group; return g.origSack + ',' + g.origX + ',' + g.origY + '|' + sackItemSig(g.item); }).sort().join('\n'); };
    Object.keys(ovBy).forEach(function (p) {
      if (p !== 'Player.chr' && ovSig(ovBy[p]) !== ovSig(ov)) throw ConvError('OVERFLOWBACKUP', p + ' 和 Player.chr 物品栏里放不下的物品不一样，仓库空间只有一份，没法都放进去，所以没有转换（不出文件，原存档没动）。', p + ' and Player.chr differ in the items that do not fit in the bags; there is only one Storage Area, so they cannot all go into it; nothing was converted (no output; the original save is untouched).');
    });
    var extra = ov.map(function (o) { var it = sackItemToStash(o.group, sizesN); it.desc = o.desc; return it; });
    if (extra.length && !stashIn.length) throw ConvError('STASHBUG', '物品栏放不下的物品没有仓库空间可放（网页出错），没有输出。', 'No Storage Area for the items that do not fit in the bags (page error); no output.');
    if (stashIn.length) {
      if (!opts.itemSizes || !opts.itemSizes.map) throw ConvError('NOSIZES', '转换仓库空间需要物品格子尺寸表，但没有读到。', 'The item size table needed to convert the Storage Area is missing.');
      var sr = convertPagedStash('private', stashIn, to, folder, sizesN, warnings, to === 'pc' ? stashEnc : undefined, to === 'pc' ? extra : undefined);
      if (extra.length && (!sr || sr.toStash.length !== extra.length)) throw ConvError('STASHBUG', '物品栏放不下的物品没全放进仓库空间（网页出错），没有输出。', 'Not all bag items were put in the Storage Area (page error); no output.');
      if (sr) { out = out.concat(sr.files); notes.push(sr.note); if (sr.toStash && sr.toStash.length) notes.push(toStashNote(sr.toStash)); }
    }
    if (newName == null && origName.length > NAME_MAX) warnings.push({ zh: '人物名「' + origName + '」有 ' + origName.length + ' 个字，超过电脑版里能输入的 ' + NAME_MAX + ' 个字，进游戏后可能显示不全；可以在「改名（可选）」里改短', en: 'The name “' + origName + '” has ' + origName.length + ' characters, more than the ' + NAME_MAX + ' the PC game accepts; it may not display fully. Use “Rename (optional)” to shorten it' });
    if (newName != null) notes.push({ zh: '人物名「' + origName + '」改成了「' + newName + '」（文件夹名、Player.chr 和 Backup/Player.chr 里的名字' + (to === 'mobile' ? '、手机的存档编号' : '') + '一起改）', en: 'Character renamed from “' + origName + '” to “' + newName + '” (folder name, the name in Player.chr and Backup/Player.chr' + (to === 'mobile' ? ', and the mobile save id' : '') + ')' });
    if (to === 'mobile' && !files.some(function (f) { return f.path === 'SavingChar.txt'; })) {
      out.push({ path: 'SavingChar.txt', data: new Uint8Array([9, 0, 0, 0, 0x73, 0x74, 0x72, 0x65, 0x61, 0x6d, 0x69, 0x6e, 0x67, 0, 0, 0, 0]) });
    }
    out.sort(function (a, b) { return a.path < b.path ? -1 : a.path > b.path ? 1 : 0; });
    return { folder: folder, from: from, to: to, info: info, renamed: newName != null ? { from: origName, to: newName } : null, files: out, skipped: skipped, notes: notes, warnings: warnings };
  }
  function utf8(s) {
    if (typeof TextEncoder !== 'undefined') return new TextEncoder().encode(s);
    var out = [];
    for (var ch of s) {
      var c = ch.codePointAt(0);
      if (c < 0x80) out.push(c);
      else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 63));
      else if (c < 0x10000) out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
      else out.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    }
    return new Uint8Array(out);
  }
  function zipPathKey(p) {
    var o = '';
    for (var i = 0; i < p.length; i++) { var c = p.charAt(i), u = c.toUpperCase(); o += u.length === 1 ? u : c; }
    return o;
  }
  function checkZipPaths(entries) {
    var seen = Object.create(null), dup = [];
    entries.forEach(function (e) {
      var k = zipPathKey(e.path);
      if (k in seen) dup.push([seen[k], e.path]); else seen[k] = e.path;
    });
    if (!dup.length) return;
    var a = dup[0][0], b = dup[0][1];
    var err = ConvError('ZIPDUP',
      '没有打包：有 ' + dup.length + ' 个文件在压缩包里的位置重复，解压时会互相盖掉。第一个是 ' + (a === b ? a : a + ' 和 ' + b + '（只差大小写，Windows 当成同一个）') + '。如果选了两个同名的人物，请分开转换，或给其中一个改名。',
      'No zip was made: ' + dup.length + (dup.length === 1 ? ' file has' : ' files have') + ' the same path as another file and would overwrite it when unzipped. The first is ' + (a === b ? a : a + ' and ' + b + ' (they differ only in upper and lower case, which Windows ignores)') + '. If you selected two characters with the same name, convert them separately or rename one of them.');
    err.paths = dup; throw err;
  }
  function makeZip(entries) {
    checkZipPaths(entries);
    var w = new Writer(), central = new Writer(), count = 0;
    var DOS_TIME = 0, DOS_DATE = (0 << 9) | (1 << 5) | 1;
    var dirs = {}, list = [];
    entries.forEach(function (e) {
      var parts = e.path.split('/');
      for (var i = 1; i < parts.length; i++) { var d = parts.slice(0, i).join('/') + '/'; if (!dirs[d]) { dirs[d] = 1; list.push({ path: d, data: new Uint8Array(0), dir: true }); } }
      list.push(e);
    });
    list.forEach(function (e) {
      var name = utf8(e.path), crc = e.dir ? 0 : zipCrc32(e.data), size = e.data.length, off = w.len;
      w.u32(0x04034b50); w.u16(20); w.u16(0x0800); w.u16(0); w.u16(DOS_TIME); w.u16(DOS_DATE);
      w.u32(crc); w.u32(size); w.u32(size); w.u16(name.length); w.u16(0); w.bytes(name); w.bytes(e.data);
      central.u32(0x02014b50); central.u16(20); central.u16(20); central.u16(0x0800); central.u16(0); central.u16(DOS_TIME); central.u16(DOS_DATE);
      central.u32(crc); central.u32(size); central.u32(size); central.u16(name.length); central.u16(0); central.u16(0); central.u16(0); central.u16(0);
      central.u32(e.dir ? 0x10 : 0); central.u32(off); central.bytes(name);
      count++;
    });
    var cdOff = w.len, cd = central.out();
    w.bytes(cd);
    w.u32(0x06054b50); w.u16(0); w.u16(0); w.u16(count); w.u16(count); w.u32(cd.length); w.u32(cdOff); w.u16(0);
    return w.out();
  }
  function readZip(b) {
    var out = [], i = 0;
    while (i + 4 <= b.length && u32le(b, i) === 0x04034b50) {
      var method = b[i + 8] | (b[i + 9] << 8);
      if (method !== 0) throw ConvError('ZIP', 'zip 里有压缩过的文件，打不开。', 'Compressed zip entry not supported.');
      var size = u32le(b, i + 18), nlen = b[i + 26] | (b[i + 27] << 8), xlen = b[i + 28] | (b[i + 29] << 8);
      var nameBytes = b.subarray(i + 30, i + 30 + nlen);
      var name = typeof TextDecoder !== 'undefined' ? new TextDecoder().decode(nameBytes) : bytesAscii(nameBytes);
      var data = b.slice(i + 30 + nlen + xlen, i + 30 + nlen + xlen + size);
      if (!/\/$/.test(name)) {
        if (zipCrc32(data) !== u32le(b, i + 14)) throw ConvError('ZIP', 'zip 校验不对：' + name, 'Zip CRC mismatch: ' + name);
        out.push({ path: name, data: data });
      }
      i += 30 + nlen + xlen + size;
    }
    return out;
  }
  function readZipAny(b, inflateRaw) {
    var eocd = -1;
    for (var i = b.length - 22; i >= Math.max(0, b.length - 65557); i--) if (u32le(b, i) === 0x06054b50) { eocd = i; break; }
    if (eocd < 0) return Promise.reject(ConvError('ZIP', '不是 zip 文件，或者 zip 不完整。', 'Not a zip file, or the zip is incomplete.'));
    var n = b[eocd + 10] | (b[eocd + 11] << 8), cdOff = u32le(b, eocd + 16);
    var jobs = [], p = cdOff;
    for (var k = 0; k < n; k++) {
      if (u32le(b, p) !== 0x02014b50) return Promise.reject(ConvError('ZIP', 'zip 目录损坏。', 'Damaged zip directory.'));
      var flags = b[p + 8] | (b[p + 9] << 8), method = b[p + 10] | (b[p + 11] << 8);
      var crc = u32le(b, p + 16), csize = u32le(b, p + 20), usize = u32le(b, p + 24);
      var nlen = b[p + 28] | (b[p + 29] << 8), xlen = b[p + 30] | (b[p + 31] << 8), clen = b[p + 32] | (b[p + 33] << 8);
      var loff = u32le(b, p + 42);
      var nb = b.subarray(p + 46, p + 46 + nlen);
      var name = typeof TextDecoder !== 'undefined' ? new TextDecoder().decode(nb) : bytesAscii(nb);
      if (flags & 1) return Promise.reject(ConvError('ZIP', 'zip 加了密码，打不开：' + name, 'The zip is password-protected and cannot be opened: ' + name));
      p += 46 + nlen + xlen + clen;
      if (/\/$/.test(name) || /(^|\/)__MACOSX\//.test(name)) continue;
      var lnl = b[loff + 26] | (b[loff + 27] << 8), lxl = b[loff + 28] | (b[loff + 29] << 8);
      var raw = b.subarray(loff + 30 + lnl + lxl, loff + 30 + lnl + lxl + csize);
      (function (name, method, raw, crc, usize) {
        var pr;
        if (method === 0) pr = Promise.resolve(raw.slice());
        else if (method === 8) pr = Promise.resolve(inflateRaw(raw));
        else pr = Promise.reject(ConvError('ZIP', 'zip 用了不支持的压缩方式（' + method + '）：' + name, 'Unsupported zip compression method ' + method + ': ' + name));
        jobs.push(pr.then(function (d) {
          if (d.length !== usize || zipCrc32(d) !== crc) throw ConvError('ZIP', 'zip 里的文件校验不对：' + name, 'Zip entry CRC mismatch: ' + name);
          return { path: name, data: d };
        }));
      })(name, method, raw, crc, usize);
    }
    return Promise.all(jobs);
  }
  function findCharacters(all) {
    var roots = [];
    all.forEach(function (f) {
      var parts = f.path.split('/');
      if (parts[parts.length - 1] !== 'Player.chr') return;
      if (parts.length >= 2 && parts[parts.length - 2] === 'Backup') return;
      roots.push(parts.slice(0, -1).join('/'));
    });
    roots.sort();
    return roots.map(function (r) {
      var pre = r === '' ? '' : r + '/';
      var files = all.filter(function (f) { return f.path.indexOf(pre) === 0; }).map(function (f) { return { path: f.path.slice(pre.length), data: f.data }; });
      var nested = roots.filter(function (o) { return o !== r && o.indexOf(pre) === 0; }).map(function (o) { return o.slice(pre.length) + '/'; });
      files = files.filter(function (f) { return !nested.some(function (n) { return f.path.indexOf(n) === 0; }); });
      var folder = r.split('/').pop();
      return { root: r, folder: folder, files: files };
    });
  }
  return {
    VERSION: VERSION,
    readZipAny: readZipAny, findCharacters: findCharacters,
    ConvError: ConvError,
    tqCrc32: tqCrc32, zipCrc32: zipCrc32, digestHex: digestHex,
    parseKV: parseKV, writeKV: writeKV, keyType: keyType,
    parseChr: parseChr, chrSummary: chrSummary, chrWidthFromHeader: chrWidthFromHeader,
    chrMobileToPc: chrMobileToPc, chrPcToMobile: chrPcToMobile, mobileSaveId: mobileSaveId,
    questConvert: questConvert, questRows: questRows,
    parseStash: parseStash, writeStash: writeStash,
    detectCharacter: detectCharacter, convertCharacter: convertCharacter, checkNewName: checkNewName, NAME_MAX: NAME_MAX,
    isAsciiName: isAsciiName, checkPcName: checkPcName, parseGbkTable: parseGbkTable, parseBig5Table: parseBig5Table, gbkEncode: gbkEncode, parseItemNames: parseItemNames, gameName: gameName, labelOf: labelOf,
    sackItemToStash: sackItemToStash, STASH_PC_W: STASH_PC_W, STASH_PC_H: STASH_PC_H,
    parseItemSizes: parseItemSizes, readSacks: readSacks, repackForPc: repackForPc, PC_SACK_DIMS: PC_SACK_DIMS, STR_KEYS: STR_KEYS,
    readStashFile: readStashFile, writeStashFile: writeStashFile, convertPagedStash: convertPagedStash, stashFName: stashFName, findSysFolders: findSysFolders, detectSys: detectSys, convertSys: convertSys,
    STASH_PC: [STASH_PC_W, STASH_PC_H], STASH_MOBILE: [STASH_MOBILE_W, STASH_MOBILE_H],
    makeZip: makeZip, readZip: readZip, bytesEqual: bytesEqual, bytesHex: bytesHex
  };
});
