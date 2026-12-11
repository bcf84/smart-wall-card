/* Smart Wall Card – Erweiterung: nach Ruhezeit zurück zur Startseite v1.0
   idle_home: 120   (Sekunden ohne Berührung; 0/leer = aus)
   Wechselt ohne Neuladen der Seite zurück auf die Startseite und schließt offene Fenster.
   Ersetzt das Neuladen der Start-URL bei Bildschirm aus (das blieb im pausierten WebView hängen). */
(function(){customElements.whenDefined('smart-wall-card').then(()=>{const C=customElements.get('smart-wall-card');if(!C||C.prototype.__swIdleHome)return;C.prototype.__swIdleHome=true;
const cc=C.prototype.connectedCallback,dc=C.prototype.disconnectedCallback;
C.prototype._idleCheck=function(){const s=Number(this._cfg&&this._cfg.idle_home)||0;if(!s)return;const start=this._cfg.start_page||'home';
  if(Date.now()-(this._idleLast||0)<s*1000)return;
  const pop=this.shadowRoot&&this.shadowRoot.getElementById('swpop');const popOpen=!!(pop&&pop.classList.contains('open'));
  if(this._page===start&&!popOpen)return;
  if(popOpen&&this._closeCt)this._closeCt();
  if(this._page!==start){this._page=start;this._q='';this._render(true);const ct=this.shadowRoot.getElementById('swcontent');if(ct)ct.scrollTop=0;}};
C.prototype.connectedCallback=function(){if(cc)cc.call(this);this._idleLast=Date.now();
  if(!this._idleBound){this._idleBound=()=>{this._idleLast=Date.now();};this.shadowRoot&&this.shadowRoot.addEventListener('pointerdown',this._idleBound,true);}
  if(!this._idleVis){this._idleVis=()=>{if(document.visibilityState==='visible')this._idleCheck();};document.addEventListener('visibilitychange',this._idleVis);}
  clearInterval(this._idleI);this._idleI=setInterval(()=>this._idleCheck(),10000);};
C.prototype.disconnectedCallback=function(){clearInterval(this._idleI);if(this._idleVis){document.removeEventListener('visibilitychange',this._idleVis);this._idleVis=null;}if(dc)dc.call(this);};
});})();
