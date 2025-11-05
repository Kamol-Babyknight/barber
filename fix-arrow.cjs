const fs = require('fs');
const path = 'src/widgets/hero/ui/Hero.tsx';
let content = fs.readFileSync(path, 'utf8');
content = content.replace(/(onClick=\{\(\) => setViewMonth\(prev => addMonths\(prev, -1\)\)\}[\s\S]*?>)\s*.*?(\n\s*<\/)button>/, '\n                        {\'‹\'}>');
fs.writeFileSync(path, content, 'utf8');
