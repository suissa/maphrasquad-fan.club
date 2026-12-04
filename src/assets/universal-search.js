(function () {
  'use strict';
  function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
  function norm(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();}
  function boot(){
    var input=document.getElementById('q'); if(!input)return;
    input.removeAttribute('data-filter-for'); input.placeholder=document.documentElement.lang==='en'?'Search everything or #hashtag...':'Buscar tudo ou #hashtag...';
    var panel=document.createElement('div'); panel.className='universal-search-results'; panel.hidden=true; panel.setAttribute('role','region'); panel.setAttribute('aria-live','polite'); input.parentNode.appendChild(panel);
    var index=[]; fetch('assets/search-index.json').then(function(r){return r.ok?r.json():[];}).then(function(d){index=d||[];}).catch(function(){});
    function search(){
      var q=input.value.trim(); if(!q){panel.hidden=true;panel.innerHTML='';return;}
      var needle=norm(q.replace(/^#/,''));
      var results=index.filter(function(x){
        var tags=(x.tags||[]).map(norm); var text=norm([x.title,x.description,x.content].join(' '));
        return q.charAt(0)==='#' ? tags.some(function(t){return t===needle || t.indexOf(needle)===0;}) : text.indexOf(needle)!==-1 || tags.some(function(t){return t.indexOf(needle)!==-1;});
      }).slice(0,40);
      panel.innerHTML=results.length?results.map(function(x){return '<a class="universal-search-result" href="'+esc(x.url)+'"><small>'+esc(x.type)+'</small><strong>'+esc(x.title)+'</strong><span>'+esc(x.description||'')+'</span><em>'+(x.tags||[]).map(function(t){return '#'+esc(t);}).join(' ')+'</em></a>';}).join(''):'<p class="universal-search-empty">Nenhum conteúdo encontrado.</p>';
      panel.hidden=false;
    }
    input.addEventListener('input',search);
    input.addEventListener('keydown',function(e){if(e.key==='Escape'){input.value='';search();panel.hidden=true;} if(e.key==='Enter'){var first=panel.querySelector('a');if(first)location.href=first.href;}});
    document.addEventListener('click',function(e){if(!input.parentNode.contains(e.target))panel.hidden=true;});
    var params=new URLSearchParams(location.search); if(location.pathname.endsWith('buscar.html') && params.has('q')){input.value=params.get('q');search();}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();