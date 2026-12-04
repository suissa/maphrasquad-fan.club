(function () {
  'use strict';
  function esc(s) { return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
  function markdown(src) {
    return src.split(/\n\s*\n/).map(function (block) {
      var s = block.trim(); if (!s) return '';
      if (/^### /.test(s)) return '<h3>' + esc(s.slice(4)) + '</h3>';
      if (/^## /.test(s)) return '<h2>' + esc(s.slice(3)) + '</h2>';
      if (/^# /.test(s)) return '<h1>' + esc(s.slice(2)) + '</h1>';
      if (/^[-*] /.test(s)) return '<ul>' + s.split('\n').map(function(x){return '<li>'+inline(x.replace(/^[-*] /,''))+'</li>';}).join('') + '</ul>';
      return '<p>' + inline(s.replace(/\n/g,' ')) + '</p>';
    }).join('');
  }
  function inline(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>')
      .replace(/(https?:\/\/[^\s]+)/g,'<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>');
  }
  function boot() {
    var host = document.getElementById('blog-list'); if (!host) return;
    var node = document.getElementById('blog-data'); if (!node) return;
    var all = []; try { all = JSON.parse(node.textContent || '[]'); } catch(e) {}
    var lang = document.documentElement.lang === 'en' ? 'en' : 'pt';
    var posts = all.filter(function(p){return p.lang === lang;});
    host.innerHTML = posts.map(function(p){
      var tags = (p.tags || []).map(function(t){return '#'+esc(t);}).join(' ');
      return '<article class="blog-card" data-searchable="'+esc([p.title,p.excerpt,tags,p.body].join(' '))+'"><p class="blog-card__meta">'+esc(p.date)+'</p><h2>'+esc(p.title)+'</h2><p>'+esc(p.excerpt)+'</p><div class="blog-card__body">'+markdown(p.body)+'</div><p class="blog-tags">'+(p.tags||[]).map(function(t){return '<a href="buscar.html?q='+encodeURIComponent('#'+t)+'">#'+esc(t)+'</a>';}).join(' ')+'</p><div class="blog-actions"><button type="button" data-blog-like="'+esc(p.slug)+'">♥ <span>0</span></button><button type="button" data-blog-rate="'+esc(p.slug)+'">★ Avaliar</button><button type="button" data-blog-share="'+esc(p.slug)+'">Compartilhar</button></div><div class="blog-comments" data-blog-comments="'+esc(p.slug)+'"><label>Comentários <textarea placeholder="Escreva um comentário"></textarea></label><button type="button" data-blog-comment="'+esc(p.slug)+'">Comentar</button></div></article>';
    }).join('') || '<p class="empty">Nenhum artigo disponível neste idioma.</p>';
    host.addEventListener('click', function(e) {
      var b=e.target.closest('button'); if(!b) return;
      if(b.hasAttribute('data-blog-like')) { var n=b.querySelector('span'); n.textContent=String(Number(n.textContent)+1); b.classList.toggle('is-active'); }
      if(b.hasAttribute('data-blog-rate')) { var v=prompt('Avalie este artigo de 1 a 5'); if(v && /^[1-5]$/.test(v)) { b.textContent='★ '+v+'/5'; } }
      if(b.hasAttribute('data-blog-share')) { var u=location.origin+location.pathname+'#'+b.getAttribute('data-blog-share'); if(navigator.share) navigator.share({url:u}); else if(navigator.clipboard) navigator.clipboard.writeText(u); }
      if(b.hasAttribute('data-blog-comment')) { var box=b.parentNode, ta=box.querySelector('textarea'), val=ta.value.trim(); if(!val)return; var item=document.createElement('p'); item.textContent=val; item.className='blog-comment'; box.appendChild(item); ta.value=''; }
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();