// Render a local brief through the same layout and validation as the offline editor.
const fs = require('node:fs/promises');
const path = require('node:path');
const { chromium } = require('playwright');

const skill = path.resolve(__dirname, '..');
const poses = {
  daily:   {local:['think','neutral'], demo:'think'},
  partner: {local:['lean','wave'], demo:'mascot'},
  explain: {local:['run'], demo:'run'},
  ama:     {local:['mic'], demo:'mic'},
  faq:     {local:['listen','key'], demo:'listen'}
};
const formats = {'.png':'png', '.webp':'webp', '.svg':'svg+xml', '.jpeg':'jpeg', '.jpg':'jpeg'};

async function getImage(file) {
  const mime = formats[path.extname(file).toLowerCase()];
  if (!mime) throw Error('请使用 PNG、WebP、SVG 或 JPG 素材。');
  const bytes = await fs.readFile(file);
  return `data:image/${mime};base64,${bytes.toString('base64')}`;
}

async function prepare(brief, directory) {
  const { layout = 'daily', width = 1920, fields, assets = {} } = brief;
  if (!Object.hasOwn(poses,layout)) throw Error('未知版式，请检查 layout。');
  if (![1200,1920].includes(width)) throw Error('width 需为 1920 或 1200，画布固定为 16:9。');
  if (!fields || typeof fields !== 'object') throw Error('请在 fields 中填写文案。');
  const {background='default',logoPosition='auto'} = brief;
  if (!['default','white-grid','mint-grid','gradient','gradient-grid','#ffffff','#f5f9f0'].includes(background))
    throw Error('请检查 background，可选择 white-grid、mint-grid、gradient 或 gradient-grid。');
  if (!['auto','top-left','top-center'].includes(logoPosition))
    throw Error('logoPosition 可选择 auto、top-left 或 top-center。');
  const project = {version:1, layout, width, fields, assets:{}, background, logoPosition:layout==='partner' ? 'auto' : logoPosition, accent:brief.accent};
  for (const [key,file] of Object.entries(assets)) {
    if (!/^(logo|mascot|partner|avatar[0-5])$/.test(key)) throw Error('未知素材字段 '+key);
    project.assets[key] = await getImage(path.resolve(directory,file));
  }
  const library = path.join(skill,'assets');
  const names = await fs.readdir(library);
  const logo = ['moss_logo_black.svg','moss_logo_black.png','moss-logo.svg','moss-logo.png']
    .find(name => names.includes(name));
  const mascot = poses[layout].local.map(pose => 'mascot-'+pose+'.png').find(name => names.includes(name));
  if (!project.assets.logo && logo) project.assets.logo = await getImage(path.join(library,logo));
  const demo = 'demo-'+poses[layout].demo+'.png';
  if (!project.assets.mascot) project.assets.mascot = await getImage(path.join(library,mascot || demo));
  project.demoMascot = assets.mascot
    ? /^demo-.*\.png$/i.test(path.basename(assets.mascot))
    : !mascot;
  return project;
}

// Only serve the bundled editor resources from memory. No web server or network access.
async function openEditor(page) {
  const base = 'http://127.0.0.1:3000/';
  const resources = new Map([
    ['poster-builder.html','text/html;charset=utf-8'],
    ['assets/partner-preview.js','application/javascript'],
    ['assets/fonts/Geist.woff2','font/woff2'],
    ['assets/fonts/NotoSansSC.woff2','font/woff2']
  ].map(([file,contentType]) => [base+file,{path:path.join(skill,file),contentType}]));
  await page.route('**/*', route => {
    const file = resources.get(route.request().url());
    return file ? route.fulfill(file) : route.abort();
  });
  await page.goto(base+'poster-builder.html');
  await page.evaluate(async () => { await Promise.all([fontsReady,logoReady,leanReady]); });
}

async function render(project, prefix, draft) {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || undefined});
  try {
    const page = await browser.newPage();
    await openEditor(page);
    const result = await page.evaluate(async ({project,draft}) => {
      // Clear every unused field so examples from the editor cannot leak into the poster.
      const blank = Object.fromEntries(layouts[project.layout].map(([key]) => [key,'']));
      for (const [key,value] of Object.entries(project.fields)) {
        if (!Object.hasOwn(blank,key) || typeof value !== 'string') throw Error('请检查文案字段 '+key);
        blank[key] = value;
      }
      await loadProject({...project, fields:blank});
      await document.fonts.ready;
      const marked = draft || issues.length > 0;
      render(marked);
      if (canvas.width*9 !== canvas.height*16) throw Error('画布比例错误');
      return {marked, issues, size:[canvas.width,canvas.height], png:canvas.toDataURL('image/png'), fields:blank};
    }, {project,draft});
    const base = prefix + (result.marked ? '-draft' : '');
    const png = Buffer.from(result.png.split(',')[1],'base64');
    const json = JSON.stringify({...project,fields:result.fields},null,2);
    await fs.mkdir(path.dirname(base),{recursive:true});
    await fs.writeFile(base+'.json',json);
    await fs.writeFile(base+'.png',png);
    console.log(JSON.stringify({png:base+'.png',project:base+'.json',size:result.size,draft:result.marked,issues:result.issues}));
  } finally {
    await browser.close();
  }
}

async function main() {
  const [input,prefix] = process.argv.slice(2);
  if (!input || !prefix) throw Error('用法：node scripts/render.cjs brief.json output/poster');
  const brief = JSON.parse(await fs.readFile(input,'utf8'));
  const project = await prepare(brief,path.dirname(input));
  await render(project,prefix,Boolean(brief.draft));
}

module.exports = {openEditor, prepare};
if (require.main === module) main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
