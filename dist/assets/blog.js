(function () {
  'use strict';
  var root=document.querySelector('[data-blog-root]'); if(!root)return;
  var articles=[],slug='',lang=document.documentElement.lang==='en'?'en':'pt-BR',visitor='';
  try{visitor=localStorage.getItem('maphra-visitor')||'';if(!visitor){visitor='blog-'+(crypto.randomUUID?crypto.randomUUID():String(Date.now()));localStorage.setItem('maphra-visitor',visitor);}}catch(e){visitor='blog-anonymous';}
  var words={
    'pt-BR':{back:'Todos os artigos',comments:'Comentários',like:'Gostei',rating:'Avalie este artigo',share:'Compartilhar',shareHelp:'Cole o link público da publicação no seu perfil ou rede social para solicitar pontos de Karma.',publicUrl:'URL pública da publicação',submitShare:'Enviar para validação',pending:'Comprovante enviado. O Karma será creditado após a aprovação.',send:'Comentar',author:'Seu nome (necessário sem login)',placeholder:'Escreva seu comentário...',login:'Entre na sua conta para receber Karma pelas interações.',empty:'Ainda não há artigos publicados.',error:'Não foi possível concluir. Tente novamente.',first:'Seja o primeiro a comentar.',stars:'estrelas'},
    en:{back:'All articles',comments:'Comments',like:'Like',rating:'Rate this article',share:'Share',shareHelp:'Paste the public URL of the post on your profile or social network to request Karma points.',publicUrl:'Public post URL',submitShare:'Submit for review',pending:'Proof submitted. Karma will be credited after approval.',send:'Post comment',author:'Your name (required when signed out)',placeholder:'Write your comment...',login:'Sign in to earn Karma for your interactions.',empty:'No articles published yet.',error:'Could not complete the action. Please try again.',first:'Be the first to comment.',stars:'stars'}
  };
  function t(k){return words[lang==='en'?'en':'pt-BR'][k];}
  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
  function inline(s){return esc(s).replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>').replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\*([^*]+)\*/g,'<em>$1</em>');}
  function markdown(src){
    var out=[],p=[],list='';
    function fp(){if(p.length){out.push('<p>'+p.map(inline).join(' ')+'</p>');p=[];}}
    function fl(){if(list){out.push('</'+list+'>');list='';}}
    src.split(/\r?\n/).forEach(function(line){var s=line.trim();if(!s){fp();fl();return;}
      var h=s.match(/^(#{1,3})\s+(.+)$/),u=s.match(/^[-*]\s+(.+)$/),o=s.match(/^\d+\.\s+(.+)$/);
      if(h){fp();fl();var n=h[1].length;out.push('<h'+n+'>'+inline(h[2])+'</h'+n+'>');return;}
      if(u||o){fp();var tag=u?'ul':'ol';if(list!==tag){fl();list=tag;out.push('<'+tag+'>');}out.push('<li>'+inline((u||o)[1])+'</li>');return;}
      if(s.charAt(0)==='>'){fp();fl();out.push('<blockquote>'+inline(s.replace(/^>\s?/,''))+'</blockquote>');return;}
      fl();p.push(s);
    });fp();fl();return out.join('\n');
  }
  function article(){return articles.find(function(a){return a.slug===slug&&a.language===(lang==='en'?'en':'pt-BR');});}
  function api(path,opts){return fetch(path,Object.assign({credentials:'same-origin',headers:{'Content-Type':'application/json'}},opts||{})).then(function(r){return r.json().catch(function(){return {};}).then(function(d){if(!r.ok)throw new Error(d.error||t('error'));return d;});});}
  function list(){var rows=articles.filter(function(a){return a.language===(lang==='en'?'en':'pt-BR');});
    root.innerHTML='<div class="blog-list">'+(rows.length?rows.map(function(a){return '<article class="blog-card"><p class="blog-date">'+esc(a.date)+'</p><h2>'+esc(a.title)+'</h2><p>'+esc(a.excerpt)+'</p><button class="blog-read" data-open="'+esc(a.slug)+'" type="button">'+(lang==='en'?'Read article':'Ler artigo')+' →</button></article>';}).join(''):'<p class="blog-empty">'+t('empty')+'</p>')+'</div>';
    root.querySelectorAll('[data-open]').forEach(function(b){b.addEventListener('click',function(){slug=b.dataset.open;history.replaceState(null,'','?article='+encodeURIComponent(slug));render();});});
  }
  function render(){
    var a=article();if(!a){slug='';list();return;}
    root.innerHTML='<article class="blog-article"><button class="blog-back" type="button" data-back>← '+t('back')+'</button><p class="blog-date">'+esc(a.date)+'</p><h1>'+esc(a.title)+'</h1><p class="blog-excerpt">'+esc(a.excerpt)+'</p><div class="blog-content">'+markdown(a.body)+'</div><section class="blog-actions"><button class="blog-action" type="button" data-like>♡ '+t('like')+' <b data-like-count>0</b></button><div class="blog-rating"><span>'+t('rating')+'</span><div class="blog-stars">'+[1,2,3,4,5].map(function(n){return '<button type="button" data-rating="'+n+'" aria-label="'+n+' '+t('stars')+'">★</button>';}).join('')+'</div><small data-rating-summary>—</small></div><button class="blog-action" type="button" data-share-open>↗ '+t('share')+'</button></section><form class="blog-share-form" data-share-form hidden><p>'+t('shareHelp')+'</p><label>'+t('publicUrl')+'<input name="publicUrl" type="url" placeholder="https://" required></label><button type="submit">'+t('submitShare')+'</button><p data-share-status></p></form><section class="blog-comments"><h2>'+t('comments')+'</h2><form data-comment-form><input name="author" maxlength="24" autocomplete="nickname" placeholder="'+t('author')+'"><textarea name="body" maxlength="600" required placeholder="'+t('placeholder')+'"></textarea><button type="submit">'+t('send')+'</button></form><p class="blog-auth-note">'+t('login')+'</p><div data-comments></div></section></article>';
    root.querySelector('[data-back]').addEventListener('click',function(){slug='';history.replaceState(null,'',location.pathname);list();});
    var like=root.querySelector('[data-like]'),form=root.querySelector('[data-comment-form]'),share=root.querySelector('[data-share-form]'),ratingButtons=[].slice.call(root.querySelectorAll('[data-rating]'));
    var state={mine:false,count:0,rating:0,avg:0,ratingCount:0};
    function paint(){like.classList.toggle('is-active',state.mine);like.querySelector('b').textContent=String(state.count);ratingButtons.forEach(function(b){b.classList.toggle('is-active',Number(b.dataset.rating)<=state.rating);});root.querySelector('[data-rating-summary]').textContent=state.ratingCount?state.avg+' / 5 · '+state.ratingCount:'—';}
    function load(){return api('/api/community?scope=blog&target='+encodeURIComponent(a.slug)+'&visitorId='+encodeURIComponent(visitor)).then(function(d){
      var c=d.comments||{},h=d.hearts||{};state.mine=!!h.mine;state.count=Number(h.count||0);
      root.querySelector('[data-comments]').innerHTML=(c.items||[]).length?c.items.map(function(x){return '<article class="blog-comment"><b>'+esc(x.author)+'</b><time>'+esc(new Date(x.created_at).toLocaleString())+'</time><p>'+esc(x.body)+'</p></article>';}).join(''):'<p class="blog-empty">'+t('first')+'</p>';
      var r=d.rating;if(r){state.rating=Number(r.mine||0);state.avg=Number(r.avg||0);state.ratingCount=Number(r.count||0);}paint();
    }).catch(function(){paint();});}
    like.addEventListener('click',function(){api('/api/hearts',{method:'POST',body:JSON.stringify({scope:'blog',target:a.slug,visitorId:visitor,on:!state.mine})}).then(function(d){state.mine=!!d.hearts.mine;state.count=Number(d.hearts.count||0);paint();}).catch(function(e){alert(e.message);});});
    ratingButtons.forEach(function(b){b.addEventListener('click',function(){api('/api/ratings',{method:'POST',body:JSON.stringify({scope:'blog',target:a.slug,visitorId:visitor,rating:Number(b.dataset.rating)})}).then(function(d){var r=d.rating;state.rating=Number(r.mine||0);state.avg=Number(r.avg||0);state.ratingCount=Number(r.count||0);paint();}).catch(function(e){alert(e.message);});});});
    form.addEventListener('submit',function(e){e.preventDefault();api('/api/comments',{method:'POST',body:JSON.stringify({scope:'blog',target:a.slug,visitorId:visitor,author:new FormData(form).get('author'),body:new FormData(form).get('body')})}).then(function(){form.reset();load();}).catch(function(err){alert(err.message);});});
    root.querySelector('[data-share-open]').addEventListener('click',function(){share.hidden=false;var payload={title:a.title,text:a.excerpt,url:new URL('blog.html?article='+encodeURIComponent(a.slug),location.href).href};if(navigator.share){navigator.share(payload).catch(function(err){if(err&&err.name!=='AbortError')root.querySelector('[data-share-status]').textContent=err.message;});}else if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(payload.url).catch(function(){root.querySelector('[data-share-status]').textContent=payload.url;});}else{window.prompt(lang==='en'?'Copy this article link':'Copie o link deste artigo',payload.url);}});
    share.addEventListener('submit',function(e){e.preventDefault();api('/api/blog/share',{method:'POST',body:JSON.stringify({slug:a.slug,publicUrl:new FormData(share).get('publicUrl')})}).then(function(){root.querySelector('[data-share-status]').textContent=t('pending');share.reset();}).catch(function(err){root.querySelector('[data-share-status]').textContent=err.message;});});
    load();
  }
  function changeLang(){lang=document.documentElement.lang==='en'?'en':'pt-BR';var lead=document.querySelector('.blog-lead');if(lead)lead.textContent=lang==='en'?'Stories, discoveries, and conversations about MAPHRA’s journey.':'Histórias, descobertas e conversas sobre a jornada da MAPHRA.';if(slug)render();else list();}
  document.addEventListener('langchange',changeLang);
  fetch('blog-articles.json').then(function(r){if(!r.ok)throw new Error('articles');return r.json();}).then(function(d){lang=document.documentElement.lang==='en'?'en':'pt-BR';articles=Array.isArray(d)?d:[];slug=new URLSearchParams(location.search).get('article')||'';if(slug&&!article())slug='';changeLang();}).catch(function(){root.innerHTML='<p class="blog-empty">'+t('error')+'</p>';});
})();