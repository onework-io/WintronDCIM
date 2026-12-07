import {displayLocale} from './i18n/translate';
import React,{useState,useEffect} from 'react';
export default function InspectionEvidence({task,actor,busy,onSaved}){
 const [file,setFile]=useState(null),[note,setNote]=useState(''),[saving,setSaving]=useState(false),[error,setError]=useState(''),[message,setMessage]=useState('');
 const locked=task.state==='completed',allowed=!locked&&actor===task.assigneeId;
 async function upload(){setSaving(true);setError('');setMessage('');try{
 if(!file||!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>2*1024*1024)throw Error('請選擇 2 MB 以內 PNG、JPEG 或 WebP 圖片');
 const data=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result.split(',')[1]);reader.onerror=()=>reject(Error('無法讀取圖片'));reader.readAsDataURL(file);});
 const r=await fetch(`/api/inspections/${task.id}/evidence`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({revision:task.revision,actorId:actor,name:file.name,mime:file.type,data,note})});const d=await r.json();if(!r.ok)throw Error(d.error);await onSaved();setNote('');setMessage('佐證照片已儲存。');
 }catch(e){setError(e.message);}finally{setSaving(false);}}
 return <section className="inspection-evidence"><h3>巡檢佐證照片（{task.attachments?.length||0}／5）</h3><p>{locked?'巡檢已完成，佐證照片已鎖定。':'每張上限 2 MB，最多 5 張；完成巡檢後鎖定。照片上傳不會儲存尚未送出的檢查結果。'}</p>{!locked&&<div className="capacity-form"><label>選擇佐證照片<input type="file" accept="image/png,image/jpeg,image/webp" disabled={!allowed||busy||saving} onChange={e=>setFile(e.target.files[0]||null)}/></label><label>佐證說明<input value={note} maxLength={300} disabled={!allowed||saving} onChange={e=>setNote(e.target.value)}/></label><button disabled={!allowed||busy||saving||!file||!note.trim()||(task.attachments?.length||0)>=5} onClick={upload}>{saving?'上傳中…':'上傳佐證照片'}</button></div>}{error&&<p role="alert">{error}</p>}{message&&<p role="status">{message}</p>}<div style={{display:'flex',flexWrap:'wrap',gap:16}}>{(task.attachments||[]).map(a=><EvidencePhoto key={a.id} attachment={a}/>)}</div></section>;
}

function EvidencePhoto({attachment:a}){
 const [url,setUrl]=useState(''),[error,setError]=useState('');
 useEffect(()=>{let alive=true,objectUrl;fetch(`/api/inspection-evidence/${a.id}`).then(r=>{if(!r.ok)throw Error('圖片讀取失敗');return r.blob();}).then(blob=>{if(alive){objectUrl=URL.createObjectURL(blob);setUrl(objectUrl);}}).catch(e=>{if(alive)setError(e.message);});return()=>{alive=false;if(objectUrl)URL.revokeObjectURL(objectUrl);};},[a.id]);
 return <figure style={{margin:0,width:220}}>{url&&<a href={url} target="_blank" rel="noreferrer"><img src={url} alt={a.note} style={{width:'100%',height:140,objectFit:'contain',background:'#111'}}/></a>}{error&&<span role="alert">{error}</span>}<figcaption>{a.note}<small style={{display:'block'}}>{a.uploadedBy} · {new Date(a.uploadedAt).toLocaleString(displayLocale(),{timeZone:'Asia/Taipei'})}</small>{url&&<a href={url} download={a.name}>下載 {a.name}</a>}</figcaption></figure>;
}
