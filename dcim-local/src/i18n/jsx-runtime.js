// Localize presentation only. Stored values, handlers, identifiers and refs stay unchanged.
import {useContext} from 'react';
import {jsx as reactJsx,jsxs as reactJsxs,Fragment} from 'react/jsx-runtime';
import {LocaleContext} from './context';
import {translateText} from './translate';
export {Fragment};
function textChildren(children,lang){
 if(typeof children==='string')return translateText(children,lang);
 if(!Array.isArray(children))return children;
 const result=[];let run=[];
 const flush=()=>{if(run.length){result.push(translateText(run.join(''),lang));run=[];}};
 for(const child of children){if(typeof child==='string'||typeof child==='number')run.push(child);else{flush();result.push(Array.isArray(child)?textChildren(child,lang):child);}}
 flush();return result;
}
function LocalizedElement({tag,original}){
 const lang=useContext(LocaleContext),props={...original};
 if(lang==='en'&&props.translate!=='no'){
  for(const attr of ['title','placeholder','aria-label','aria-description','alt','label'])if(typeof props[attr]==='string')props[attr]=translateText(props[attr],lang);
  if(tag==='option'&&props.value===undefined&&typeof props.children==='string')props.value=props.children;
  if(tag!=='textarea'&&tag!=='script'&&tag!=='style')props.children=textChildren(props.children,lang);
 }
 return reactJsx(tag,props);
}
export function jsx(type,props,key){return typeof type==='string'?reactJsx(LocalizedElement,{tag:type,original:props},key):reactJsx(type,props,key);}
export function jsxs(type,props,key){return typeof type==='string'?reactJsx(LocalizedElement,{tag:type,original:props},key):reactJsxs(type,props,key);}
