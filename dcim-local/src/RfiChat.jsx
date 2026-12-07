import {localizeText,displayLocale} from './i18n/translate';
import {localizedBlob} from './i18n/exports';
import React,{useEffect,useRef,useState} from 'react';
import {Sparkles,Send,ArrowRight,User,MessageSquare,Download,Plus,MapPin} from 'lucide-react';
import {queryOperations,operationsTopics} from '../shared/operations-query.mjs';
import {answerQuestion} from '../shared/chat.mjs';
const decisions=['目前需量為什麼超標？','降載能節省多少？','有哪些安全條件？','什麼時候可以復載？','設備健康與保養','查看事件報告'];
const storageKey='aidc-operations-chat-v2';
function restore(){try{const d=JSON.parse(sessionStorage.getItem(storageKey)||'{}');return {messages:Array.isArray(d.messages)?d.messages.slice(-80):[],scope:typeof d.scope==='string'?d.scope:'all'};}catch{return {messages:[],scope:'all'};}}
export default function RfiChat({run,busy,onAnalyze,onNavigate,onOpen}){
 const [initial]=useState(restore),[messages,setMessages]=useState(initial.messages),[scope,setScope]=useState(initial.scope),[topic,setTopic]=useState('daily'),[mode,setMode]=useState('query');
 const [input,setInput]=useState(''),[sending,setSending]=useState(false),[error,setError]=useState('');
 const list=useRef(null),lock=useRef(false),field=useRef(null);
 useEffect(()=>{try{sessionStorage.setItem(storageKey,JSON.stringify({messages,scope}));}catch{}if(list.current)list.current.scrollTop=list.current.scrollHeight;},[messages,scope]);
 async function send(value){const q=value.trim();if(!q||lock.current||busy)return;lock.current=true;setSending(true);setError('');try{
 let reply;
 if(mode==='query'){
 const [data,workorders,inspections]=await Promise.all(['/api/bootstrap','/api/workorders','/api/inspections'].map(async p=>{const r=await fetch(p);if(!r.ok)throw Error('資料讀取失敗，請重試；未將缺少的資料視為零筆。');return r.json();}));
 reply=queryOperations(q,{...data,workorders,inspections},scope);setScope(reply.context||scope);
 }else{
 if(!run)throw Error('請先在下方建立或選取需量事件，再進行決策分析。');
 const snapshot=run.state==='new'?await onAnalyze():run;
 if(!snapshot)throw Error('分析未完成，請重試。');reply=answerQuestion(q,snapshot);
 }
 setMessages(m=>[...m,{role:'user',text:q},{role:'assistant',...reply,time:new Date().toLocaleTimeString(displayLocale(),{hour:'2-digit',minute:'2-digit'}),mode,eventId:mode==='decision'?run?.id:null}].slice(-80));setInput('');
 }catch(e){setError(e.message||'查詢失敗');}finally{lock.current=false;setSending(false);field.current?.focus();}}
 function download(){const content=messages.map(m=>[localizeText(m.role==='user'?'使用者':'GenAI 營運助手')+(m.source?' · '+localizeText(m.source):''),localizeText(m.text),m.columns?.length?[m.columns,...m.rows].map(r=>r.map(v=>localizeText(String(v??''))).join(' | ')).join('\n'):'',(m.advice||[]).map(localizeText).join('\n')].filter(Boolean).join('\n')).join('\n\n');const blob=localizedBlob([content],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=localizeText('4F-運維對話紀錄.txt');a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}

 const followups=messages.at(-1)?.followups||[];
 return <article className="panel operations-chat"><header className="operations-chat-heading"><div><span className="rfi-kicker">OPERATIONS ASSISTANT</span><h3><Sparkles size={22}/>GenAI 營運助手</h3><p>從機房狀態查詢，到工單、巡檢與處置建議。</p></div><div><button disabled={sending||!messages.length} onClick={download}><Download size={15}/>匯出對話</button><button disabled={sending||!messages.length} onClick={()=>{setMessages([]);setScope('all');setError('');}}><Plus size={15}/>新對話</button></div></header>
 <div className="operations-chat-workspace"><aside className="operations-chat-topics"><h4>查詢主題</h4>{operationsTopics.map(t=><button key={t.id} aria-pressed={topic===t.id&&mode==='query'} onClick={()=>{setTopic(t.id);setMode('query');}}>{t.name}<ArrowRight size={14}/></button>)}<label><MapPin size={14}/>查詢範圍<select aria-label="Chat 查詢範圍" value={scope} disabled={sending} onChange={e=>setScope(e.target.value)}><option value="all">4F 全區</option><option value="A">A 區</option><option value="B">B 區</option>{['A','B'].flatMap(z=>Array.from({length:z==='A'?11:22},(_,i)=>`4F-${z}-${String(i+1).padStart(2,'0')}`)).map(id=><option key={id}>{id}</option>)}</select></label><small>追問沿用所選範圍；問題中的區域或機櫃編號優先。</small></aside>
 <section className="operations-chat-main"><div className="rfi-query-modes" role="group" aria-label="助手模式"><button aria-pressed={mode==='query'} onClick={()=>setMode('query')}>數據查詢與建議</button><button aria-pressed={mode==='decision'} onClick={()=>setMode('decision')}>決策分析</button><small>{mode==='query'?`目前範圍：${scope==='all'?'4F A／B 區':scope}`:run?`事件：${run.id}`:'請先建立需量事件'}</small></div>
 <div className="rfi-chat-stream" role="log" aria-label="營運助手對話紀錄" aria-live="polite" ref={list}>{!messages.length&&<div className="operations-chat-welcome"><MessageSquare size={34}/><h3>今天要先了解哪些運維資訊？</h3><p>查詢待辦、定位設備，或追蹤機櫃的工單與巡檢紀錄。</p><button onClick={()=>send('目前維運待辦摘要')}>產生值班摘要 <ArrowRight size={15}/></button></div>}
 {messages.map((m,i)=><div key={i} className={'rfi-message '+m.role}><div className="rfi-avatar">{m.role==='user'?<User size={17}/>:<Sparkles size={17}/>}</div><div className="rfi-bubble"><b>{m.role==='user'?'你':'GenAI 營運助手'}</b><p>{m.text}</p>{m.dataQuery&&<QueryResult message={m} onOpen={onOpen}/>}{m.source&&<small>資料來源：{m.source} · {m.time}</small>}{m.action&&<button disabled={m.eventId!==run?.id} onClick={()=>onNavigate(m.action)}>{m.action==='report'?'查看事件報告':'查看方案與條件檢查'}<ArrowRight size={14}/></button>}{m.action&&m.eventId!==run?.id&&<small>請先選取事件 {m.eventId}。</small>}</div></div>)}</div>
 <div className="rfi-chat-bottom"><div className="rfi-questions">{(mode==='query'?operationsTopics.find(t=>t.id===topic).questions:decisions).map(q=><button key={q} disabled={busy||sending} onClick={()=>send(q)}>{q}</button>)}</div>{mode==='query'&&followups.length>0&&<div className="operations-followups"><small>接著查詢</small>{followups.map(q=><button disabled={sending||busy} key={q} onClick={()=>send(q)}>{q}</button>)}</div>}
 {error&&<p role="alert">{error}</p>}<form onSubmit={e=>{e.preventDefault();send(input);}}><label className="rfi-chat-input"><MessageSquare size={18}/><textarea ref={field} aria-label="輸入 GenAI 問題" placeholder="例如：B 區有哪些逾期工單？" maxLength={1000} value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.nativeEvent.isComposing){e.preventDefault();send(input);}}}/></label><button className="primary" type="submit" disabled={!input.trim()||busy||sending} aria-label="送出問題"><Send size={17}/>{sending?'查詢中…':'送出'}</button></form><small>Enter 送出 · Shift + Enter 換行 · 對話保存於此分頁，最多保留 40 組問答</small></div></section></div></article>;
}
function QueryResult({message:m,onOpen}){return <div className="rfi-query-result"><div className="rfi-query-filter">查詢條件：{m.filter}</div>{m.columns?.length>0&&<div className="rfi-query-table"><table><thead><tr>{m.columns.map(c=><th key={c}>{c}</th>)}</tr></thead><tbody>{m.rows.map((r,i)=><tr key={i}>{r.map((v,j)=><td key={j}>{v}</td>)}</tr>)}</tbody></table></div>}{m.advice?.length>0&&<div className="rfi-query-advice"><b>處置建議</b><ul>{m.advice.map(a=><li key={a}>{a}</li>)}</ul></div>}{m.links?.length>0&&<details className="operations-result-links" open={m.links.length<=5}><summary>相關紀錄與定位（{m.links.length}）</summary><div>{m.links.map((a,i)=><button key={i} onClick={()=>onOpen?.(a)}>{a.label}<ArrowRight size={13}/></button>)}</div></details>}</div>;}
