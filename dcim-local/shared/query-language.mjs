// Normalize supported English intents into the existing read-only query vocabulary.
// This never changes stored records, identifiers, or control commands.
export function normalizeQuestion(question){
 let q=String(question).trim();
 const terms=[
 [/\b(?:all\s+(?:zones|areas)|entire\s+(?:floor|4f))\b/gi,'全區'],
 [/\bzone\s*([ab])\b/gi,'$1 區'],
 [/\b(?:last|previous)\s+month(?:'s)?\b/gi,'上月'],[/\bthis\s+month\b/gi,'本月'],[/\byesterday\b/gi,'昨天'],[/\blast\s+week\b/gi,'上週'],[/\blast\s+year\b/gi,'去年'],
 [/\b(?:delete|remove|erase)\b/gi,'刪除'],[/\b(?:modify|edit|change|set)\b/gi,'修改'],[/\b(?:execute|activate|start|close|assign)\b/gi,'執行'],
 [/\b(?:shift|operations?\s+action)\s+(?:summary|overview)\b/gi,'待辦摘要'],[/\b(?:pending\s+actions?|to-?do)\b/gi,'待辦'],
 [/\b(?:work\s*orders?|tickets?)\b/gi,'工單'],[/\b(?:await(?:ing)?\s+(?:review|acceptance)|pending\s+review)\b/gi,'待驗收'],[/\b(?:open|unclosed)\b/gi,'未結案'],[/\bclosed\b/gi,'已結案'],[/\b(?:overdue|past\s+due)\b/gi,'逾期'],
 [/\binspections?\b/gi,'巡檢'],[/\b(?:incomplete|unfinished)\b/gi,'未完成'],[/\babnormal\b/gi,'異常'],[/\bmaintenance\s+history\b/gi,'維護履歷'],[/\bmaintenance\b/gi,'維護'],
 [/\b(?:water\s*leaks?|leaks?)\b/gi,'漏水'],[/\boffline\b/gi,'離線'],[/\bsensors?\b/gi,'感測'],[/\bassets?|inventory\b/gi,'資產'],[/\balarms?|alerts?\b/gi,'告警'],[/\backnowledged\b/gi,'已確認'],
 [/\b(?:inlet\s+)?temperatures?\b/gi,'溫度'],[/\bhumidity\b/gi,'濕度'],[/\bpower\b/gi,'功率'],[/\benergy\b/gi,'能源'],[/\bmonthly\s+report\b/gi,'月報'],
 [/\b(?:greater\s+than|higher\s+than|above|over|exceeding)\b/gi,'超過'],[/\b(?:less\s+than|lower\s+than|below|under)\b/gi,'低於'],[/\b(?:hottest|highest|largest)\b/gi,'最高'],[/\b(?:lowest|smallest|coolest)\b/gi,'最低'],[/\btop\s*(\d+)\b/gi,'前$1'],
 [/\b(?:restore|restoration|resume|recovery)\b/gi,'復載'],[/\b(?:save|savings?|saving)\b/gi,'節省'],[/\b(?:health|filters?|servicing)\b/gi,'健康'],[/\b(?:tariffs?|off-peak|time-of-use)\b/gi,'電價'],[/\b(?:safety|conditions?|interlocks?)\b/gi,'安全條件'],[/\b(?:fail(?:ure|ed)?|blocked)\b/gi,'失敗'],[/\b(?:demand|load\s+shedding|shed|reduction)\b/gi,'需量降載'],
 [/\b(?:event\s+)?reports?\b/gi,'報告'],[/\bsummary\b/gi,'摘要'],[/\bhistory\b/gi,'歷史'],[/\btrends?\b/gi,'趨勢'],[/\ball\b/gi,'全部'],[/\b(?:current|now|currently|status)\b/gi,'目前'],[/\brecommendations?|advice\b/gi,'建議']
 ];
 for(const [pattern,value] of terms)q=q.replace(pattern,value);
 if(/\d\s*°?\s*C\b/i.test(q)&&!/溫度/.test(q))q+=' 溫度';
 return q.replace(/([\u3400-\u9fff])\s+(?=[\u3400-\u9fff])/g,'$1');
}
