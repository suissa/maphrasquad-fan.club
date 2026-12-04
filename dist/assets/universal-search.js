(function () {
  'use strict';
  function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
  function norm(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();}
  function matches(x,q,needle){
    var tags=(x.tags||[]).map(norm), text=norm([x.title,x.description,x.content].join(' '));
    return q.charAt(0)==='#' ? tags.some(function(t){return t===needle || t.indexOf(needle)===0;}) : text.indexOf(needle)!==-1 || tags.some(function(t){return t.indexOf(needle)!==-1;});
  }
  function boot(){
    var input=document.getElementById('q'); if(!input)return;
    input.removeAttribute('data-filter-for');
    input.placeholder=document.documentElement.lang==='en'?'Search everything or #hashtag...':'Buscar tudo ou #hashtag...';
    var panel=document.createElement('div');panel.className='universal-search-results';panel.hidden=true;panel.setAttribute('role','region');panel.setAttribute('aria-live','polite');input.parentNode.appendChild(panel);
    var index=[],sequence=0;
    fetch('assets/search-index.json').then(function(r){return r.ok?r.json():[];}).then(function(d){index=d||[];}).catch(function(){});
    function render(q,needle,extra){
      var local=Array.prototype.slice.call(document.querySelectorAll('[data-searchable]')).map(function(el){
        var text=el.getAttribute('data-searchable')||el.textContent||'';
        var tags=(text.match(/#[A-Za-z0-9_-]+/g)||[]).map(function(t){return t.slice(1);});
        var link=el.closest('article')&&el.closest('article').id?'#'+el.closest('article').id:location.pathname;
        return {type:'Nesta página',title:(el.querySelector('h1,h2,h3')||{}).textContent||'Conteúdo',description:text.slice(0,140),content:text,tags:tags,url:link};
      });
      var all=index.concat(local,extra||[]), seen={}, results=all.filter(function(x){return matches(x,q,needle);}).filter(function(x){var key=x.url+'|'+x.title;if(seen[key])return false;seen[key]=true;return true;}).slice(0,40);
      panel.innerHTML=results.length?results.map(function(x){return '<a class="universal-search-result" href="'+esc(x.url)+'"><small>'+esc(x.type)+'</small><strong>'+esc(x.title)+'</strong><span>'+esc(x.description||'')+'</span><em>'+(x.tags||[]).map(function(t){return '#'+esc(t);}).join(' ')+'</em></a>';}).join(''):'<p class="universal-search-empty">Nenhum conteúdo encontrado.</p>';
      panel.hidden=false;
    }
    function search(){
      var q=input.value.trim();if(!q){panel.hidden=true;panel.innerHTML='';return;}
      var needle=norm(q.replace(/^#/,''));
      var id=++sequence;
      var local=index.filter(function(x){return matches(x,q,needle);});
      render(q,needle,[]);
      fetch('/api/search/posts?q='+encodeURIComponent(q)).then(function(r){return r.ok?r.json():{posts:[]};}).then(function(data){
        if(id!==sequence)return;
        var extra=(data.posts||[]).map(function(p){return {type:'Post da comunidade',title:p.title,description:p.body.slice(0,160),content:p.body,tags:p.tags||[],url:(p.nick?'/'+encodeURIComponent(p.nick):'perfil.html')+'?post='+encodeURIComponent(p.id)};});
        render(q,needle,extra);
      }).catch(function(){});
    }
    input.addEventListener('input',search);
    input.addEventListener('keydown',function(e){if(e.key==='Escape'){input.value='';search();panel.hidden=true;}if(e.key==='Enter'){var first=panel.querySelector('a');if(first)location.href=first.href;}});
    document.addEventListener('click',function(e){if(!input.parentNode.contains(e.target))panel.hidden=true;});
    var params=new URLSearchParams(location.search);if(location.pathname.endsWith('buscar.html')&&params.has('q')){input.value=params.get('q');search();}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();