/* Smart Wall Card – Erweiterung: zusätzliche Einstellungsbereiche v1.1
   settings_extra: [{title, hint, items:[{entity, name, icon, on, off, confirm_off}]}]
   input_boolean → Schalter-Kachel · input_select → je Option eine Kachel
   input_number/number → Zeile mit Wert und −/+ (Helfer-Schritt)
   optional sensor: Ist-Wert dazu, z. B. Lux; below:true (Standard) = schaltet unterhalb der Schwelle, max_always: Wert ab dem immer geschaltet wird; presets: [..] Schnellwahl-Knöpfe, −/+ springen dann von Wert zu Wert */
(function(){customElements.whenDefined('smart-wall-card').then(()=>{const C=customElements.get('smart-wall-card');if(!C||C.prototype.__swSetX)return;C.prototype.__swSetX=true;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ico=i=>String(i||'').startsWith('mdi:')?i:'mdi:'+(i||'toggle-switch-outline');
const T='height:auto;min-height:64px;grid-column:span 2';
const orl=C.prototype._relevant;
C.prototype._relevant=function(){const ids=orl.call(this);if(this._page==='settings')(this._cfg.settings_extra||[]).forEach(S=>(S.items||[]).forEach(o=>{ids.push(o&&o.entity);if(o&&o.sensor)ids.push(o.sensor);}));return ids.filter(Boolean);};
const ops=C.prototype._pSettings;
C.prototype._pSettings=function(){let h=ops.call(this);const L=this._cfg.settings_extra;if(!Array.isArray(L)||!L.length)return h;let add='';
  L.forEach(S=>{const parts=(S.items||[]).map(o=>{const s=o&&o.entity&&this._st(o.entity);if(!s)return '';const dom=o.entity.split('.')[0];const nm=o.name||s.attributes.friendly_name||o.entity;
      if(dom==='input_select'||dom==='select'){return {sel:nm,h:(s.attributes.options||[]).map(op=>{const on=s.state===op;return `<div class="tile ${on?'on':''}" style="${T}" data-a="svc" data-d="${dom}" data-s="select_option" data-e="${esc(o.entity)}" data-x="${esc(JSON.stringify({option:op}))}"><ha-icon icon="${esc(ico((o.icons&&o.icons[op])||o.icon||s.attributes.icon))}"></ha-icon><div style="min-width:0"><div class="n" style="overflow-wrap:anywhere">${esc(op)}</div><div class="st">${on?'Aktiv':'&nbsp;'}</div></div></div>`;}).join('')};}
      if(dom==='input_number'||dom==='number'){const v=parseFloat(s.state),a=s.attributes,u=o.unit||a.unit_of_measurement||'';const stp=parseFloat(a.step)||1;
        const fmt=x=>isNaN(x)?'–':((x>0&&o.sign!==false&&parseFloat(a.min)<0)?'+':'')+String(x).replace('.',',')+(u?' '+u:'');
        const pr=Array.isArray(o.presets)?o.presets.map(Number).filter(x=>!isNaN(x)).sort((x,y)=>x-y):null;
        const btn=(d,ic)=>{let nv=Math.round((v+d*stp)*1000)/1000;if(pr&&pr.length){const c=d>0?pr.find(x=>x>v+1e-9):[...pr].reverse().find(x=>x<v-1e-9);nv=c==null?(d>0?parseFloat(a.max)+1:parseFloat(a.min)-1):c;}const dis=isNaN(v)||(d<0&&nv<parseFloat(a.min))||(d>0&&nv>parseFloat(a.max));return `<button class="btn" ${dis?'disabled style="opacity:.3"':''} data-a="svc" data-d="${dom}" data-s="set_value" data-e="${esc(o.entity)}" data-x="${esc(JSON.stringify({value:nv}))}"><ha-icon icon="mdi:${ic}"></ha-icon></button>`;};
        let ist='';if(o.sensor){const ss=this._st(o.sensor);const cv=ss?parseFloat(ss.state):NaN;const su=(ss&&ss.attributes.unit_of_measurement)||u;
          const always=o.max_always!=null&&v>=o.max_always;const hit=always||(!isNaN(cv)&&(o.below===false?cv>v:cv<v));
          ist=` · jetzt ${isNaN(cv)?'–':String(Math.round(cv*10)/10).replace('.',',')+(su?' '+esc(su):'')} · <span style="opacity:1;font-weight:600">${always?'schaltet immer':hit?'würde schalten':(o.below===false?'zu dunkel':'zu hell')}</span>`;}
        const vt=(o.max_always!=null&&v>=o.max_always)?'keine':fmt(v);
        return {num:true,h:`<div class="li"><ha-icon icon="${esc(ico(o.icon||a.icon||'mdi:counter'))}"></ha-icon><div class="grow"><div class="h" style="font-size:11px">${esc(nm)}</div><div class="i">${o.sensor?'Schwelle ':''}${vt}${ist}</div></div>${btn(-1,'minus')}${btn(1,'plus')}</div>${pr&&pr.length?`<div style="display:flex;flex-wrap:wrap;gap:6px;margin:-2px 0 10px 34px">${pr.map(x=>{const on=Math.abs(x-v)<1e-9;const lab=(o.max_always!=null&&x>=o.max_always)?'egal':String(x).replace('.',',');return `<button style="all:unset;cursor:pointer;padding:5px 11px;border-radius:14px;font-size:12px;letter-spacing:.04em;background:${on?'#9ccc65':'rgba(255,255,255,.1)'};${on?'color:#1d2427;font-weight:600':''}" data-a="svc" data-d="${dom}" data-s="set_value" data-e="${esc(o.entity)}" data-x="${esc(JSON.stringify({value:x}))}">${esc(lab)}</button>`;}).join('')}</div>`:''}`};}
      const on=s.state==='on';
      return {h:`<div class="tile ${on?'on':''}" style="${T}" data-a="svc" data-d="${dom==='switch'?'switch':'input_boolean'}" data-s="${on?'turn_off':'turn_on'}" data-e="${esc(o.entity)}"${on&&o.confirm_off?` data-c="${esc(o.confirm_off)}"`:''}${!on&&o.confirm_on?` data-c="${esc(o.confirm_on)}"`:''}><ha-icon icon="${esc(ico(o.icon||s.attributes.icon))}"></ha-icon><div style="min-width:0"><div class="n" style="overflow-wrap:anywhere">${esc(nm)}</div><div class="st">${esc(on?(o.on||'An'):(o.off||'Aus'))}</div></div></div>`};}).filter(Boolean);
    const tg=parts.filter(x=>!x.sel&&!x.num).map(x=>x.h).join('');const ng=parts.filter(x=>x.num).map(x=>x.h).join('');const sg=parts.filter(x=>x.sel).map(x=>`<div class="sub">${esc(x.sel)}</div><div class="grid">${x.h}</div>`).join('');
    if(tg||sg||ng)add+=`<div class="sect"><div class="label">${esc(S.title||'Einstellungen')}</div>${S.hint?`<div class="muted" style="margin-bottom:10px">${esc(S.hint)}</div>`:''}${tg?`<div class="grid">${tg}</div>`:''}${sg}${ng?`<div style="margin-top:10px">${ng}</div>`:''}</div>`;});
  if(!add)return h;if(/Keine Einstellungen konfiguriert/.test(h))h='';return h+add;};
});})();
