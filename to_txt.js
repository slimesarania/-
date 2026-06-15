const fs = require('fs');
const content = fs.readFileSync('C:\\Users\\huangwenjie09\\.openclaw\\workspace\\时间悖论关卡设计.md', 'utf8');
let plain = content
  .replace(/^#{1,3}\s+/gm, '')
  .replace(/\*\*(.*?)\*\*/g, '$1')
  .replace(/\|/g, ' ')
  .replace(/\*\s/g, '· ')
  .replace(/`/g, '')
  .replace(/─/g, '-')
  .replace(/▼/g, '|')
  .replace(/┌|└|┐|┘/g, '-');
fs.writeFileSync('C:\\Users\\huangwenjie09\\Desktop\\错误提示\\时间悖论关卡设计.txt', plain);
console.log('Done');
