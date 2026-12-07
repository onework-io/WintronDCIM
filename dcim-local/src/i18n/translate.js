import catalog from './en.json' with {type:'json'};
import extra from './en.extra.json' with {type:'json'};
const english={...catalog,...extra};
const cjk=/[\u3400-\u9fff]/;
const escape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const templates=Object.entries(english).filter(([k])=>/\{\d+\}/.test(k)).sort(([a],[b])=>b.replace(/\{\d+\}/g,'').length-a.replace(/\{\d+\}/g,'').length).map(([key,value])=>{
 const indices=[];let pattern='',last=0;
 for(const m of key.matchAll(/\{(\d+)\}/g)){pattern+=escape(key.slice(last,m.index))+'([\\s\\S]*?)';indices.push(Number(m[1]));last=m.index+m[0].length;}
 return {pattern:new RegExp('^'+pattern+escape(key.slice(last))+'$'),indices,value};
});
const fragments=Object.keys(english).filter(k=>!k.includes('{')).sort((a,b)=>b.length-a.length);
const fragmentPattern=new RegExp(fragments.map(escape).join('|'),'g');
const cache=new Map();
export function translateText(text,lang='en'){
 if(lang!=='en'||typeof text!=='string'||!cjk.test(text))return text;
 if(cache.has(text))return cache.get(text);
 const key=text.trim();let result=english[key];
 if(result===undefined){for(const {pattern,indices,value} of templates){const m=key.match(pattern);if(m){const values={};indices.forEach((i,j)=>values[i]=translateText(m[j+1],lang));result=value.replace(/\{(\d+)\}/g,(_,i)=>values[i]);break;}}}
 if(result===undefined)result=key.replace(fragmentPattern,(m,offset)=>{const before=key[offset-1]||'',after=key[offset+m.length]||'';return (/[a-z0-9\u3400-\u9fff]/i.test(before)?' ':'')+english[m]+(/[a-z0-9\u3400-\u9fff]/i.test(after)?' ':'');}).replace(/ {2,}/g,' ').trim();
 result=text.slice(0,text.length-text.trimStart().length)+result+text.slice(text.trimEnd().length);
 if(cache.size>5000)cache.clear();cache.set(text,result);return result;
}
export function currentLanguage(){try{return JSON.parse(localStorage.getItem('aidc.ui.preferences'))?.lang==='en'?'en':'zh';}catch{return 'zh';}}
export function localizeText(text){return translateText(text,currentLanguage());}
export function displayLocale(){return currentLanguage()==='en'?'en-GB':'zh-TW';}

export function matchesText(value,query){const raw=String(value??'');const needle=String(query??'').toLowerCase();return raw.toLowerCase().includes(needle)||translateText(raw).toLowerCase().includes(needle);}
