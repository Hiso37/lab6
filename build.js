const fs = require('fs');

fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/result.txt', 'build ok\n');
console.log('build ok');
