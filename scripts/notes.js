// Tạo nội dung GitHub Release từ release-notes.json
const w = require('../release-notes.json');
const d = w.date.split('-').reverse().join('/');
let md = `## M PlayO v${w.version} · ${d}\n\n`;
for (const [k, t] of [['new', 'Mới'], ['improved', 'Cải thiện'], ['fixed', 'Sửa lỗi']])
  if (w[k] && w[k].length) md += `### ${t}\n` + w[k].map(x => `- ${x}`).join('\n') + '\n\n';
md += 'Tải file **M-PlayO-Setup-' + w.version + '.exe** bên dưới để cài. Máy đã cài bản cũ: bấm nút kiểm tra cập nhật trong app.\n';
process.stdout.write(md);
