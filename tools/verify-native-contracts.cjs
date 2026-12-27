'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||path.resolve(__dirname,'test-runtime/node_modules/playwright'));
const root=path.resolve(__dirname,'..'),manifest=require('../package.json');
const selected=manifest.files.filter(s=>fs.existsSync(path.join(root,s,'package.json'))),mode='source';
let actions=0,checks=0,cases=0;
const assertValue=async(page,x)=>{
 const l=page.locator(x.selector);let actual;
 switch(x.kind){
 case 'text':actual=await l.textContent();break;
 case 'value':actual=await l.inputValue();break;
 case 'count':actual=await l.count();break;
 case 'attribute':actual=await l.getAttribute(x.attribute||x.name);break;
 case 'disabled':actual=await l.isDisabled();break;
 default:throw Error('Unknown assertion kind '+x.kind);
 }
 assert.equal(actual,x.expected,x.kind+' '+x.selector);checks++;
};
const act=async(page,a)=>{
 const l=a.kind==='named'?page.getByRole('button',{name:a.name,exact:true}):page.locator(a.selector);
 switch(a.kind){
 case 'fill':await l.fill(a.value);break;
 case 'select':await l.selectOption(a.value);break;
 case 'named':case 'click':await l.click();break;
 case 'press':await l.press(a.key);break;
 default:throw Error('Unknown action '+a.kind);
 }
 actions++;
};
(async()=>{let browser;let failed=[];try {
 browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
 for(const slug of selected){
  const fixture=JSON.parse(fs.readFileSync(path.join(root,slug,'tests/fixtures/scenario.json')));
  assert.equal(fixture.component,slug);assert.equal(fixture.version??fixture.schemaVersion,1);
  const file=path.join(root,slug,'index.html');
  for(const width of [930,390,320]){
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference'});
    page.setDefaultTimeout(4000);const errors=[];page.on('pageerror',e=>errors.push(e.message));
    try{await page.goto(pathToFileURL(file).href);for(const x of fixture.initial)await assertValue(page,x);
       for(const s of fixture.steps){await act(page,s.action);for(const x of s.expect)await assertValue(page,x);}
       assert.deepEqual(errors,[]);cases++;console.log(mode,slug,width,'PASS');
    }catch(e){failed.push(mode+' '+slug+' '+width+': '+e.message);console.error(failed.at(-1));}
    finally{await page.close();}
  }
 }
 assert.equal(failed.length,0,failed.join('\n'));
 console.log(mode,cases,'browser cases;',actions,'actions;',checks,'assertions.');
}finally{await browser?.close();}})().catch(e=>{console.error(e);process.exitCode=1});
