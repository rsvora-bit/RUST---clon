import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';

/** Read-only verification of the generated site and the actual local Git tag inventory. */
export function verifyVersionArchive(site,repo=process.cwd(),repository=process.env.GITHUB_REPOSITORY||'rsvora-bit/Tideland'){
  const git=(...args)=>execFileSync('git',args,{cwd:repo,encoding:'utf8'}).trim();
  const tags=git('tag','--list','v*').split(/\r?\n/).filter(t=>/^v\d+\.\d+\.\d+$/.test(t)).sort();
  assert.ok(tags.length,'No historical release tags found');
  const read=(...parts)=>fs.readFileSync(path.join(site,...parts),'utf8');
  const manifest=JSON.parse(read('versions','manifest.json'));
  assert.equal(manifest.repository,repository,'Wrong archive repository');
  assert.ok(Array.isArray(manifest.releases),'Invalid release manifest');
  assert.deepEqual(manifest.releases.map(r=>r.tag).sort(),tags,'Archive tag inventory differs from Git');
  const root=read('index.html'),index=read('versions','index.html');
  assert.ok(root.includes('<script type="module"'),'Missing current game entry point');
  assert.ok(index.includes(`https://github.com/${repository}/releases`),'Stale release navigation');
  for(const entry of manifest.releases){
    assert.equal(entry.commit,git('rev-list','-1',entry.tag),'Tag commit mismatch: '+entry.tag);
    assert.equal(entry.version,entry.tag.slice(1));
    assert.equal(entry.path,`./${entry.tag}/`);
    assert.ok(index.includes(`href="./${entry.tag}/"`),'Missing playable archive link: '+entry.tag);
    const html=read('versions',entry.tag,'index.html');
    const prefix=html.indexOf(`tideland-archive:${entry.tag}:`),module=html.indexOf('<script type="module"');
    assert.ok(prefix>=0&&module>prefix,'Save namespace must be injected before the game: '+entry.tag);
    const entryScript=html.match(/<script\b[^>]*\btype="module"[^>]*\bsrc="([^"]+)"/);
    assert.ok(entryScript,'Missing module asset: '+entry.tag);
    const src=entryScript[1];
    assert.ok(src.startsWith('./')&&!src.split('/').includes('..'),'Archive entry must use a relative local asset: '+src);
    assert.ok(fs.statSync(path.join(site,'versions',entry.tag,src)).isFile(),'Missing module file: '+entry.tag);
  }
  return {repository,tags:tags.length};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const result=verifyVersionArchive(path.resolve(process.argv[2]||'site'));
  console.log(`PASS: ${result.tags} immutable release snapshots verified for ${result.repository}`);
}
