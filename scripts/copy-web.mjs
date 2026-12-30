import { mkdir, copyFile } from 'node:fs/promises';

await mkdir('www', { recursive: true });
for (const file of ['index.html', 'style.css', 'game.js']) {
  await copyFile(file, `www/${file}`);
}
console.log('Copied Epic Duels web files into www/.');
