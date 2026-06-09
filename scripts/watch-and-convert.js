import chokidar from 'chokidar';
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const WATCH_DIR = path.join(__dirname, '..', 'src', 'content');
const CONVERT_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.gif', '.bmp', '.tiff'];

console.log(`👀 Watcher iniciado: Vigilando ${WATCH_DIR} para convertir imágenes a WebP...`);

// Función para convertir una imagen
async function convertImage(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  
  if (ext === '.webp') return;
  if (!CONVERT_EXTENSIONS.includes(ext)) return;

  const dir = path.dirname(filePath);
  const name = path.basename(filePath, ext);
  const webpPath = path.join(dir, `${name}.webp`);

  console.log(`🔄 Convirtiendo: ${path.relative(process.cwd(), filePath)}`);

  try {
    if (fs.existsSync(webpPath)) {
      console.log(`⏭️  WebP ya existe. Borrando original...`);
      fs.unlinkSync(filePath);
      console.log(`🗑️  Eliminado: ${path.relative(process.cwd(), filePath)}`);
      return;
    }

    await sharp(filePath)
      .webp({ quality: 85 })
      .toFile(webpPath);

    console.log(`✅ Creado: ${name}.webp`);

    if (fs.existsSync(webpPath)) {
      fs.unlinkSync(filePath);
      console.log(`🗑️  Eliminado original: ${path.relative(process.cwd(), filePath)}`);
    }
  } catch (error) {
    console.error(`❌ Error procesando ${filePath}:`, error.message);
  }
}

// Función recursiva para buscar y convertir todas las imágenes existentes
async function convertExistingImages(dir) {
  const items = fs.readdirSync(dir);
  
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      await convertExistingImages(fullPath);
    } else {
      await convertImage(fullPath);
    }
  }
}

// Convertir todas las imágenes existentes al iniciar
console.log('🔍 Buscando imágenes existentes para convertir...');
convertExistingImages(WATCH_DIR).then(() => {
  console.log('✅ Conversión inicial completada. Iniciando watcher...\n');
  
  // Iniciar watcher para archivos nuevos
  const watcher = chokidar.watch(WATCH_DIR, {
    ignoreInitial: true,
    ignored: /(^|[\/\\])\../,
    persistent: true
  });

  watcher.on('add', async (filePath) => {
    await convertImage(filePath);
  });

  watcher.on('change', async (filePath) => {
    await convertImage(filePath);
  });

  process.on('SIGINT', () => {
    console.log('\n🛑 Deteniendo watcher...');
    watcher.close();
    process.exit(0);
  });
});
