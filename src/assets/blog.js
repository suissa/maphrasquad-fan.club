(function () {
  'use strict';
  var KEY='maphra-blog-interactions';
  function esc(s) { return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
  function read(){try{return JSON.parse(localStorage.getItem(KEY)||'{}');}catch(e){return {};}}
  function save(v){try{localStorage.setItem(KEY,JSON.stringify(v));}catch(e){}}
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
    var state=read();
    function renderPosts() {
    var lang = document.documentElement.lang === 'en' ? 'en' : 'pt';
    var posts = all.filter(function(p){return p.lang === lang;});
    host.innerHTML = posts.map(function(p){
      var saved=state[p.slug]||{likes:0,liked:false,rating:0,comments:[]};
      return '<article class="blog-card" id="'+esc(p.slug)+'" data-searchable="'+esc([p.title,p.excerpt,(p.tags||[]).join(' '),p.body].join(' '))+'"><p class="blog-card__meta">'+esc(p.date)+'</p><h2>'+esc(p.title)+'</h2><p>'+esc(p.excerpt)+'</p><div class="blog-card__body">'+markdown(p.body)+'</div><p class="blog-tags">'+(p.tags||[]).map(function(t){return '<a href="buscar.html?q='+encodeURIComponent('#'+t)+'">#'+esc(t)+'</a>';}).join(' ')+'</p><div class="blog-actions"><button type="button" data-blog-like="'+esc(p.slug)+'" class="'+(saved.liked?'is-active':'')+'">♥ <span>'+Number(saved.likes||0)+'</span></button><button type="button" data-blog-rate="'+esc(p.slug)+'">★ '+(saved.rating?esc(saved.rating)+'/5':'Avaliar')+'</button><button type="button" data-blog-share="'+esc(p.slug)+'">Compartilhar</button></div><div class="blog-comments" data-blog-comments="'+esc(p.slug)+'"><label>Comentários <textarea placeholder="Escreva um comentário"></textarea></label><button type="button" data-blog-comment="'+esc(p.slug)+'">Comentar</button><div class="blog-comment-list">'+(saved.comments||[]).map(function(c){return '<p class="blog-comment">'+esc(c)+'</p>';}).join('')+'</div></div></article>';
    }).join('') || '<p class="empty">Nenhum artigo disponível neste idioma.</p>';
    }
    renderPosts();
    document.addEventListener('langchange', renderPosts);
    host.addEventListener('click', function(e) {
      var b=e.target.closest('button'); if(!b) return;
      var slug=b.getAttribute('data-blog-like')||b.getAttribute('data-blog-rate')||b.getAttribute('data-blog-share')||b.getAttribute('data-blog-comment');
      if(!slug)return;
      var saved=state[slug]||{likes:0,liked:false,rating:0,comments:[]};
      if(b.hasAttribute('data-blog-like')) { saved.liked=!saved.liked; saved.likes=Math.max(0,Number(saved.likes||0)+(saved.liked?1:-1)); b.classList.toggle('is-active',saved.liked); b.querySelector('span').textContent=String(saved.likes); }
      if(b.hasAttribute('data-blog-rate')) { var v=prompt('Avalie este artigo de 1 a 5'); if(v && /^[1-5]$/.test(v)){saved.rating=Number(v);b.textContent='★ '+v+'/5';} }
      if(b.hasAttribute('data-blog-share')) { var u=location.origin+location.pathname+'#'+slug; if(navigator.share) navigator.share({url:u}); else if(navigator.clipboard) navigator.clipboard.writeText(u); }
      if(b.hasAttribute('data-blog-comment')) { var box=b.parentNode, ta=box.querySelector('textarea'), val=ta.value.trim(); if(!val)return; saved.comments=saved.comments||[];saved.comments.push(val);var item=document.createElement('p');item.textContent=val;item.className='blog-comment';box.querySelector('.blog-comment-list').appendChild(item);ta.value=''; }
      state[slug]=saved;save(state);
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();