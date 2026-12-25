import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projectRoot = path.resolve(__dirname, '..');
const backupDir = path.join(projectRoot, 'src', 'backup');
const componentsDir = path.join(projectRoot, 'src', 'components');

console.log('🔄 Reverting HealCore changes to pre-overhaul backups...');

if (!fs.existsSync(backupDir)) {
  console.error('❌ Backup directory not found at', backupDir);
  process.exit(1);
}

const files = fs.readdirSync(backupDir);

files.forEach((file) => {
  if (file.endsWith('_backup.jsx')) {
    const originalName = file.replace('_backup.jsx', '.jsx');
    const sourcePath = path.join(backupDir, file);
    const targetPath = path.join(componentsDir, originalName);

    fs.copyFileSync(sourcePath, targetPath);
    console.log(`✅ Restored ${originalName} from ${file}`);
  }
});

console.log('🎉 Rollback completed successfully!');
