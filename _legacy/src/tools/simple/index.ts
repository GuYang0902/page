/**
 * 简单工具集合：数据驱动的纯前端工具。
 * 每个工具的 run 是纯函数（输入 → 输出字符串），与 UI 完全解耦，可单独测试。
 * 新增简单工具：在 SIMPLE_TOOLS 数组加一条 + 写一个 run 函数即可。
 */

export interface InputDef {
  key: string;
  label: string;
  type: 'textarea' | 'text' | 'number';
  placeholder?: string;
  defaultValue?: string;
}

export interface SimpleTool {
  id: string;
  name: string;
  desc: string;
  category: string;
  icon: string;
  inputs: InputDef[];
  actions: { label: string; key: string }[];
  run: (values: Record<string, string>, action: string) => string;
}

const utf8ToB64 = (s: string) => {
  const bytes = new TextEncoder().encode(s);
  let bin = '';
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin);
};
const b64ToUtf8 = (s: string) => {
  const bin = atob(s);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
};

export const SIMPLE_TOOLS: SimpleTool[] = [
  {
    id: 'base64', name: 'Base64 编解码', desc: '文本与 Base64 互转，支持中文', category: '编码', icon: '64',
    inputs: [{ key: 'text', label: '输入文本', type: 'textarea', placeholder: '输入要转换的文本' }],
    actions: [{ label: '编码', key: 'encode' }, { label: '解码', key: 'decode' }],
    run: (v, a) => {
      try { return a === 'encode' ? utf8ToB64(v.text) : b64ToUtf8(v.text.trim()); }
      catch { return '✗ 转换失败，请检查输入'; }
    },
  },
  {
    id: 'url-encode', name: 'URL 编解码', desc: 'URL 编码与解码', category: '编码', icon: '%',
    inputs: [{ key: 'text', label: '输入文本', type: 'textarea', placeholder: '输入要转换的文本' }],
    actions: [{ label: '编码', key: 'encode' }, { label: '解码', key: 'decode' }],
    run: (v, a) => {
      try { return a === 'encode' ? encodeURIComponent(v.text) : decodeURIComponent(v.text); }
      catch { return '✗ 解码失败，输入可能不是合法编码'; }
    },
  },
  {
    id: 'word-count', name: '字数统计', desc: '统计字符、单词、行数、句子数', category: '文本', icon: '#',
    inputs: [{ key: 'text', label: '输入文本', type: 'textarea', placeholder: '粘贴文本' }],
    actions: [{ label: '统计', key: 'count' }],
    run: (v) => {
      const t = v.text;
      const chars = t.length;
      const charsNoSpace = t.replace(/\s/g, '').length;
      const words = (t.match(/[A-Za-z0-9]+/g) || []).length + (t.match(/[\u4e00-\u9fa5]/g) || []).length;
      const lines = t ? t.split('\n').length : 0;
      const sentences = (t.match(/[。！？.!?]/g) || []).length;
      return `字符数（含空格）：${chars}\n字符数（不含空格）：${charsNoSpace}\n词数：${words}\n行数：${lines}\n句子数：${sentences}`;
    },
  },
  {
    id: 'case-convert', name: '大小写转换', desc: '大小写、首字母、驼峰互转', category: '文本', icon: 'Aa',
    inputs: [{ key: 'text', label: '输入文本', type: 'textarea', placeholder: '输入英文文本' }],
    actions: [
      { label: '全大写', key: 'upper' }, { label: '全小写', key: 'lower' },
      { label: '首字母大写', key: 'title' }, { label: '驼峰', key: 'camel' },
    ],
    run: (v, a) => {
      const t = v.text;
      if (a === 'upper') return t.toUpperCase();
      if (a === 'lower') return t.toLowerCase();
      if (a === 'title') return t.replace(/\b\w/g, (c) => c.toUpperCase());
      return t.replace(/[-_\s]+(.)?/g, (_, c) => (c ? c.toUpperCase() : ''));
    },
  },
  {
    id: 'text-reverse', name: '文本反转', desc: '反转字符顺序或行顺序', category: '文本', icon: '↔',
    inputs: [{ key: 'text', label: '输入文本', type: 'textarea', placeholder: '输入文本' }],
    actions: [{ label: '反转字符', key: 'chars' }, { label: '反转行', key: 'lines' }],
    run: (v, a) => (a === 'chars' ? [...v.text].reverse().join('') : v.text.split('\n').reverse().join('\n')),
  },
  {
    id: 'line-tools', name: '文本行处理', desc: '去重、去空行、排序', category: '文本', icon: '≡',
    inputs: [{ key: 'text', label: '输入文本', type: 'textarea', placeholder: '每行一段文本' }],
    actions: [
      { label: '去重', key: 'dedup' }, { label: '去空行', key: 'blank' }, { label: '排序', key: 'sort' },
    ],
    run: (v, a) => {
      let lines = v.text.split('\n');
      if (a === 'dedup') lines = [...new Set(lines)];
      if (a === 'blank') lines = lines.filter((l) => l.trim());
      if (a === 'sort') lines = [...lines].sort();
      return lines.join('\n');
    },
  },
  {
    id: 'uuid', name: 'UUID 生成', desc: '批量生成随机 UUID', category: '生成', icon: 'ID',
    inputs: [{ key: 'count', label: '生成数量', type: 'number', defaultValue: '5' }],
    actions: [{ label: '生成', key: 'gen' }],
    run: (v) => {
      const n = Math.min(Math.max(parseInt(v.count) || 1, 1), 100);
      return Array.from({ length: n }, () => crypto.randomUUID()).join('\n');
    },
  },
  {
    id: 'number-base', name: '进制转换', desc: '十进制、二进制、十六进制互转', category: '计算', icon: '10',
    inputs: [
      { key: 'num', label: '数字', type: 'text', placeholder: '例如 255' },
      { key: 'base', label: '源进制', type: 'number', defaultValue: '10' },
    ],
    actions: [{ label: '转换', key: 'conv' }],
    run: (v) => {
      const n = parseInt(v.num, parseInt(v.base) || 10);
      if (Number.isNaN(n)) return '✗ 无效数字';
      return `十进制：${n}\n二进制：${n.toString(2)}\n八进制：${n.toString(8)}\n十六进制：${n.toString(16).toUpperCase()}`;
    },
  },
  {
    id: 'color-convert', name: '颜色转换', desc: 'HEX 与 RGB 互转', category: '开发', icon: '◐',
    inputs: [{ key: 'color', label: '颜色值', type: 'text', placeholder: '#0071e3 或 rgb(0,113,227)' }],
    actions: [{ label: '转换', key: 'conv' }],
    run: (v) => {
      const s = v.color.trim();
      if (s.startsWith('#')) {
        const h = s.slice(1);
        if (!/^[0-9a-fA-F]{6}$/.test(h)) return '✗ 请输入 6 位 HEX';
        const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
        return `RGB：rgb(${r}, ${g}, ${b})`;
      }
      const m = s.match(/(\d+)[,\s]+(\d+)[,\s]+(\d+)/);
      if (!m) return '✗ 无法识别的颜色格式';
      const hex = [m[1], m[2], m[3]].map((n) => parseInt(n).toString(16).padStart(2, '0')).join('');
      return `HEX：#${hex.toUpperCase()}`;
    },
  },
  {
    id: 'date-diff', name: '日期间隔', desc: '计算两个日期相差天数', category: '日期', icon: '▦',
    inputs: [
      { key: 'start', label: '开始日期', type: 'text', placeholder: '2026-01-01' },
      { key: 'end', label: '结束日期', type: 'text', placeholder: '2026-12-31' },
    ],
    actions: [{ label: '计算', key: 'diff' }],
    run: (v) => {
      const a = new Date(v.start).getTime(), b = new Date(v.end).getTime();
      if (Number.isNaN(a) || Number.isNaN(b)) return '✗ 请输入有效日期';
      const days = Math.round(Math.abs(b - a) / 86400000);
      return `相差 ${days} 天（约 ${(days / 365.25).toFixed(2)} 年）`;
    },
  },
  {
    id: 'rmb-upper', name: '人民币大写', desc: '金额数字转中文大写', category: '计算', icon: '¥',
    inputs: [{ key: 'amount', label: '金额', type: 'text', placeholder: '1234.56' }],
    actions: [{ label: '转换', key: 'conv' }],
    run: (v) => {
      const n = parseFloat(v.amount);
      if (Number.isNaN(n)) return '✗ 无效金额';
      const digits = '零壹贰叁肆伍陆柒捌玖';
      const units = ['', '拾', '佰', '仟'];
      const sections = ['', '万', '亿', '兆'];
      const [intPart, decPart = ''] = n.toFixed(2).split('.');
      let result = '';
      const groups: string[] = [];
      for (let i = intPart.length; i > 0; i -= 4) groups.unshift(intPart.slice(Math.max(0, i - 4), i));
      groups.forEach((g, gi) => {
        let sec = '';
        for (let i = 0; i < g.length; i++) {
          const d = parseInt(g[i]);
          const u = units[g.length - 1 - i];
          if (d === 0) { if (!sec.endsWith('零') && sec) sec += '零'; }
          else sec += digits[d] + u;
        }
        if (sec) result += sec + sections[groups.length - 1 - gi];
      });
      result = result.replace(/零+$/, '') || '零';
      let dec = '';
      if (parseInt(decPart[0]) || parseInt(decPart[1])) {
        if (parseInt(decPart[0])) dec += digits[parseInt(decPart[0])] + '角';
        else if (parseInt(decPart[1])) dec += '零';
        if (parseInt(decPart[1])) dec += digits[parseInt(decPart[1])] + '分';
      } else dec = '整';
      return `${result}元${dec}`;
    },
  },
  {
    id: 'string-split', name: '字符串分割', desc: '按分隔符分割并合并', category: '文本', icon: '|',
    inputs: [
      { key: 'text', label: '输入文本', type: 'textarea', placeholder: 'a,b,c,d' },
      { key: 'sep', label: '分隔符', type: 'text', defaultValue: ',' },
      { key: 'join', label: '合并为', type: 'text', defaultValue: '\n' },
    ],
    actions: [{ label: '处理', key: 'split' }],
    run: (v) => v.text.split(v.sep || ',').map((s) => s.trim()).join(v.join === '\\n' ? '\n' : v.join),
  },
];

export function getSimpleTool(id: string): SimpleTool | undefined {
  return SIMPLE_TOOLS.find((t) => t.id === id);
}
