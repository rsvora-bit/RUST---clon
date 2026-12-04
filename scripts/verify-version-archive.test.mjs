import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {verifyVersionArchive} from './verify-version-archive.mjs';

test('archive verification preserves tag identities and detects missing or misdirected snapshots',()=>{
  const repo=fs.mkdtempSync(path.join(os.tmpdir(),'tideland-archive-qa-'));
  const git=(...args)=>execFileSync('git',args,{cwd:repo,encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim();
  const write=(file,data)=>{const target=path.join(repo,file);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,data);};
  try{
    git('init');git('config','user.email','qa@example.invalid');git('config','user.name','Tideland QA');
    write('fixture.txt','one');git('add','fixture.txt');git('commit','-m','first');git('tag','v0.1.0');
    write('fixture.txt','two');git('add','fixture.txt');git('commit','-m','second');git('tag','v0.2.0');
    git('tag','scratch');const tags=['v0.1.0','v0.2.0'],repository='rsvora-bit/Tideland',site=path.join(repo,'site');
    const manifest={repository,releases:tags.map(tag=>({tag,version:tag.slice(1),commit:git('rev-list','-1',tag),path:`./${tag}/`}))};
    const module='<script type="module" src="./assets/game.js"></script>';
    write('site/index.html',module);
    write('site/versions/index.html',`<a href="https://github.com/${repository}/releases">Releases</a>`+tags.map(t=>`<a href="./${t}/">Play</a>`).join(''));
    const store=()=>write('site/versions/manifest.json',JSON.stringify(manifest));store();
    for(const tag of tags){
      write(`site/versions/${tag}/index.html`,`<script>/* tideland-archive:${tag}: */</script>`+module);
      write(`site/versions/${tag}/assets/game.js`,'export {};');
    }
    const before=git('show-ref','--tags');
    assert.deepEqual(verifyVersionArchive(site,repo,repository),{repository,tags:2});
    const commit=manifest.releases[0].commit;manifest.releases[0].commit='wrong';store();
    assert.throws(()=>verifyVersionArchive(site,repo,repository),/Tag commit mismatch/);
    manifest.releases[0].commit=commit;store();
    const removed=manifest.releases.pop();store();
    assert.throws(()=>verifyVersionArchive(site,repo,repository),/tag inventory/);
    manifest.releases.push(removed);store();
    write('site/versions/v0.1.0/index.html',module);
    assert.throws(()=>verifyVersionArchive(site,repo,repository),/Save namespace/);
    write('site/versions/v0.1.0/index.html','<script>/* tideland-archive:v0.1.0: */</script>'+module);
    fs.rmSync(path.join(site,'versions/v0.1.0/assets/game.js'));
    assert.throws(()=>verifyVersionArchive(site,repo,repository),/ENOENT/);
    assert.equal(git('show-ref','--tags'),before);
  }finally{fs.rmSync(repo,{recursive:true,force:true});}
});
