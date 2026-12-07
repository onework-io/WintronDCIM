import {currentLanguage,translateText} from './translate.js';
export function parseCsv(text){
 const rows=[];let row=[],cell='',quoted=false;
 text=text.replace(/^\ufeff/,'');
 for(let i=0;i<text.length;i++){
  const c=text[i];
  if(c==='"'){if(quoted&&text[i+1]==='"'){cell+='"';i++;}else quoted=!quoted;}
  else if(c===','&&!quoted){row.push(cell);cell='';}
  else if((c==='\r'||c==='\n')&&!quoted){if(c==='\r'&&text[i+1]==='\n')i++;row.push(cell);rows.push(row);row=[];cell='';}
  else cell+=c;
 }
 if(cell||row.length){row.push(cell);rows.push(row);}return rows;
}
export function localizedBlob(parts,options={}){
 if(currentLanguage()!=='en'||!/^text\//.test(options.type||''))return new Blob(parts,options);
 const text=parts.join('');let content;
 if(options.type.includes('csv'))content='\ufeff'+parseCsv(text).map(r=>r.map(c=>'"'+translateText(c).replaceAll('"','""')+'"').join(',')).join('\r\n');
 else if(options.type.includes('html')){
  const doc=new DOMParser().parseFromString(text,'text/html');doc.documentElement.lang='en';
  const walker=doc.createTreeWalker(doc,NodeFilter.SHOW_TEXT);let n;while((n=walker.nextNode()))if(!['STYLE','SCRIPT'].includes(n.parentElement?.tagName))n.nodeValue=translateText(n.nodeValue);
  content='<!doctype html>\n'+doc.documentElement.outerHTML;
 }else content=text.split('\n').map(line=>translateText(line)).join('\n');
 return new Blob([content],options);
}
