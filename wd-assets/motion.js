/* White Dog Studio · capa de movimiento para webs de muestra */
(function(){window.WDok=1;
  var html=document.documentElement;
  var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(RM){html.classList.remove('wdm');return;}
  var FINE=matchMedia('(hover: hover) and (pointer: fine)').matches;
  var CFG=window.WD||{};
  var $=function(s,r){return (r||document).querySelector(s)};
  var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var css=function(el,p){return getComputedStyle(el).getPropertyValue(p).trim()};

  function lum(c){var m=c.match(/\d+(\.\d+)?/g);if(!m)return 1;var a=m.slice(0,3).map(function(v){v=v/255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*a[0]+.7152*a[1]+.0722*a[2]}
  function toRGB(c){var d=document.createElement('i');d.style.color=c;document.body.appendChild(d);var r=getComputedStyle(d).color;d.remove();return r}

  function splitWords(el,d0){
    if(!el||el.dataset.wdSplit)return;el.dataset.wdSplit=1;
    var i=0;
    (function walk(node){
      Array.prototype.slice.call(node.childNodes).forEach(function(n){
        if(n.nodeType===3){
          var parts=n.textContent.split(/(\s+)/),frag=document.createDocumentFragment();
          parts.forEach(function(p){
            if(!p)return;
            if(/^\s+$/.test(p)){frag.appendChild(document.createTextNode(' '));return}
            var w=document.createElement('span');w.className='wd-w';var s=document.createElement('span');s.textContent=p;s.style.setProperty('--i',i++);w.appendChild(s);frag.appendChild(w);
          });
          n.parentNode.replaceChild(frag,n);
        }else if(n.nodeType===1&&n.tagName!=='BR'&&n.tagName!=='SVG'&&n.tagName!=='IMG'){walk(n)}
      });
    })(el);
    el.classList.add('wd-split');
    if(d0)el.style.setProperty('--d0',d0+'ms');
  }

  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('wd-in');io.unobserve(e.target)}})},{threshold:.08,rootMargin:'0px 0px -2% 0px'});

  function init(){
    var hero=$('.hero');
    var acc=toRGB(css(html,'--accent')||'#c33');

    /* barra de progreso */
    var bar=document.createElement('div');bar.id='wd-progress';document.body.appendChild(bar);

    /* cortina */
    var key='wd-intro-'+location.pathname,showCurtain=!sessionStorage.getItem(key);
    var curtain=null;
    if(showCurtain){
      sessionStorage.setItem(key,1);
      var hdr=$('header.top');var bg=hdr?getComputedStyle(hdr).backgroundColor:'';
      if(!bg||/rgba|transparent|\//.test(bg))bg=getComputedStyle(document.body).backgroundColor;if(/rgba|transparent|\//.test(bg))bg=getComputedStyle(html).getPropertyValue('--bg')||'#fff';
      bg=bg.replace(/rgba\(([^,]+),([^,]+),([^,]+),[^)]+\)/,'rgb($1,$2,$3)');
      curtain=document.createElement('div');curtain.id='wd-curtain';curtain.style.background=bg;curtain.style.color=lum(bg)>.4?'#151515':'#fff';
      var lg=$('header.top .brand img'),name=($('.wd b')||{}).textContent||document.title;
      if(lg){var im=new Image();im.src=lg.currentSrc||lg.src;im.alt='';if(/logo-ig/.test(im.src))im.className='round';curtain.appendChild(im)}
      if(!lg||/logo-ig/.test(lg.src)||$('header.top .wordmark')){var nm=document.createElement('div');nm.className='nm';nm.textContent=name;curtain.appendChild(nm)}
      var ln=document.createElement('div');ln.className='ln';ln.appendChild(document.createElement('i'));curtain.appendChild(ln);
      document.body.appendChild(curtain);
    }

    /* hero */
    if(hero){
      var h1=$('h1',hero);splitWords(h1,showCurtain?0:150);
      var d=350;
      $$('.kicker',hero).forEach(function(el){el.classList.add('wd-hero-fade');el.style.setProperty('--d','150ms')});
      ['.lead','.ctas','.facts','.open-now','.badge'].forEach(function(s){$$(s,hero).forEach(function(el){el.classList.add('wd-hero-fade');el.style.setProperty('--d',(d+=120)+'ms')})});
      $$('.ctas .btn, .ctas a',hero).forEach(function(b){b.classList.add('wd-mag')});
      ambient(hero);
      if(FINE&&hero.classList.contains('full')){var g=document.createElement('div');g.className='wd-glow';hero.appendChild(g);hero.addEventListener('mousemove',function(e){var r=hero.getBoundingClientRect();g.style.left=(e.clientX-r.left)+'px';g.style.top=(e.clientY-r.top)+'px'})}
      marquee(hero);
    }

    /* titulares de sección */
    $$('section h2, .ticket b').forEach(function(h){if(hero&&hero.contains(h))return;splitWords(h);io.observe(h)});

    /* fotos */
    var pio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){$$(':scope>.wd-img, :scope>*>.wd-img',e.target).forEach(function(f){f.classList.add('wd-in')});if(e.target.classList.contains('wd-img'))e.target.classList.add('wd-in');pio.unobserve(e.target)}})},{threshold:0,rootMargin:'0px 0px -8% 0px'});
    $$('figure.ph').forEach(function(f){if(hero&&hero.contains(f))return;f.classList.add('wd-img');var k=Array.prototype.indexOf.call(f.parentNode.children,f);f.style.transitionDelay=(Math.min(k,6)*90)+'ms';pio.observe(f.parentNode)});

    /* cascadas */
    var groups=['.feats>*','.sgrid>*','.dishes>*','.mgrid>.mcat','.mcat li','.gal>*','.visit .wrap>*','.facts-row>*','.hours li','footer .wrap>*','.story .wrap>div>p','.ticket','.carta .note','.plates>*','.grid>*'];
    groups.forEach(function(sel){
      $$(sel).forEach(function(el){
        if(hero&&hero.contains(el))return;if(el.classList.contains('wd-img')&&el.tagName==='FIGURE'){return}
        if(el.classList.contains('wd-rv'))return;
        var idx=Array.prototype.indexOf.call(el.parentNode.children,el);
        el.classList.add('wd-rv');el.style.setProperty('--i',Math.min(idx,8));io.observe(el);
      });
    });

    /* contadores */
    $$('.hero .facts b, .facts b').forEach(function(b){
      var t=b.textContent,m=t.match(/\d{1,3}(?:\.\d{3})+|\d+(?:,\d+)?/);if(!m)return;
      var raw=m[0],dec=raw.indexOf(',')>-1?raw.split(',')[1].length:0,val=parseFloat(raw.replace(/\./g,'').replace(',','.'));
      if(!isFinite(val)||val<20||dec)return;
      var pre=t.slice(0,m.index),post=t.slice(m.index+raw.length);
      b.dataset.final=t;
      var fmt=function(v){var s=dec?v.toFixed(dec).replace('.',','):Math.round(v).toLocaleString('es-CL');return pre+s+post};
      b.textContent=fmt(0);b.style.fontVariantNumeric='tabular-nums';
      b._run=function(){var t0=performance.now(),D=1600;(function f(n){var p=Math.min(1,(n-t0)/D),e=1-Math.pow(1-p,3);b.textContent=fmt(val*e);if(p<1)requestAnimationFrame(f);else b.textContent=b.dataset.final})(t0)};
    });

    /* escritorio: inclinación e imán */
    if(FINE){
      $$('.star, .dish').forEach(function(c){c.classList.add('wd-tilt');c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(900px) rotateX('+(-y*6)+'deg) rotateY('+(x*7)+'deg) translateY(-4px)'});c.addEventListener('mouseleave',function(){c.style.transform=''})});
      $$('.btn').forEach(function(b){b.classList.add('wd-mag');b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.22)+'px,'+((e.clientY-r.top-r.height/2)*.3)+'px)'});b.addEventListener('mouseleave',function(){b.style.transform=''})});
    }

    /* scroll: progreso, cabecera, parallax */
    var hdr=$('header.top'),lastY=scrollY,par=$$('.wd-img').filter(function(f){return !f.closest('.gal')&&!f.closest('.dishes')&&!f.closest('.sgrid')}),tick=false;
    par.forEach(function(f){var im=$('img',f);if(im)im.style.willChange='translate'});
    function onScroll(){
      tick=false;var y=scrollY,H=document.documentElement.scrollHeight-innerHeight;
      bar.style.transform='scaleX('+(H>0?y/H:0)+')';
      if(hdr){hdr.classList.toggle('wd-scrolled',y>10);if(y>innerHeight*.9&&y>lastY+4)hdr.classList.add('wd-hidden');else if(y<lastY-4||y<innerHeight*.5)hdr.classList.remove('wd-hidden')}
      lastY=y;
      par.forEach(function(f){var r=f.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;var p=(r.top+r.height/2-innerHeight/2)/innerHeight;var im=f.firstElementChild;if(im)im.style.setProperty('--py',(p*-40).toFixed(1)+'px')});
    }
    addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();

    /* arranque */
    function go(){
      document.body.classList.add('wd-go');
      if(h1)setTimeout(function(){h1.classList.add('wd-in')},showCurtain?120:0);
      setTimeout(function(){document.body.classList.add('wd-breathe')},2600);
      setTimeout(function(){$$('.facts b').forEach(function(b){b._run&&b._run()})},900);
    }
    var h1=hero&&$('h1',hero);
    if(curtain){setTimeout(function(){curtain.classList.add('out');go();setTimeout(function(){curtain.remove()},1100)},1150)}
    else requestAnimationFrame(function(){requestAnimationFrame(go)});
  }

  function marquee(hero){
    if(CFG.marquee===false)return;
    var names=[];
    $$('.star h3, .dish h3, .sb h3').forEach(function(h){names.push(h.textContent.trim())});
    if(names.length<5)$$('.mn, .mi-name').forEach(function(h){names.push(h.textContent.trim())});
    var seen={};names=names.filter(function(n){n=n.toLowerCase();if(seen[n]||n.length>34||/^(el|la|los|las|nuestro|nuestra)?\s*(sal[oó]n|mes[oó]n|local|terraza|fachada|barra|interior|jard[ií]n|patio|comedor|letrero)\b/.test(n))return false;seen[n]=1;return true}).slice(0,10);
    if(names.length<3)return;
    var mq=document.createElement('div');mq.className='wd-marquee';mq.setAttribute('aria-hidden','true');
    var tr=document.createElement('div');tr.className='tr';
    var glyph=CFG.glyph||'✦';
    for(var k=0;k<4;k++)names.forEach(function(n){var s=document.createElement('span');s.textContent=n;var i=document.createElement('i');i.textContent=glyph;s.appendChild(i);tr.appendChild(s)});
    mq.appendChild(tr);
    var bg=toRGB(css(document.documentElement,'--accent')||'#c33');
    mq.style.setProperty('--wd-mq-ink',lum(bg)>.35?'#141414':'#fff');
    mq.style.setProperty('--wd-mq-t',(names.length*5)+'s');
    var after=hero.nextElementSibling;if(after&&after.classList.contains('since'))after=after.nextElementSibling;
    if(after&&after.classList.contains('wrap')&&after.querySelector('.ticket')){after=after.nextElementSibling;mq.style.marginTop='28px'}
    hero.parentNode.insertBefore(mq,after);
  }

  function ambient(hero){
    var fx=CFG.fx;if(!fx)return;
    var host=hero.classList.contains('split')?(hero.querySelector('.hero-ph')||hero.querySelector('.ph')):hero;
    if(!host)return;if(getComputedStyle(host).position==='static')host.style.position='relative';
    if(fx==='steam'){
      var box=document.createElement('div');box.className='wd-amb';
      for(var i=0;i<6;i++){var s=document.createElement('div');s.className='wd-steam';s.style.left=(8+i*15+Math.random()*6)+'%';s.style.setProperty('--t',(6+Math.random()*4)+'s');s.style.setProperty('--dl',(i*1.1)+'s');s.style.setProperty('--x',(Math.random()*60-30)+'px');box.appendChild(s)}
      host.appendChild(box);return;
    }
    var cv=document.createElement('canvas');cv.className='wd-amb';host.appendChild(cv);
    var ctx=cv.getContext('2d'),W,H,DPR=Math.min(2,devicePixelRatio||1),P=[],run=true;
    function size(){W=cv.clientWidth;H=cv.clientHeight;cv.width=W*DPR;cv.height=H*DPR;ctx.setTransform(DPR,0,0,DPR,0,0)}
    size();addEventListener('resize',size);
    var N=fx==='embers'?(W<600?28:55):fx==='sea'?(W<600?18:34):(W<600?14:24);
    function mk(init){
      if(fx==='embers')return{x:Math.random()*W,y:init?Math.random()*H:H+10,r:Math.random()*2.2+.6,vy:-(Math.random()*1.1+.4),vx:(Math.random()-.5)*.5,l:Math.random()*.6+.4,f:Math.random()*6.28,h:Math.random()*30+15};
      if(fx==='sea')return{x:Math.random()*W,y:init?Math.random()*H:H+10,r:Math.random()*3.5+1,vy:-(Math.random()*.6+.2),vx:0,f:Math.random()*6.28,l:Math.random()*.35+.15};
      return{x:Math.random()*W,y:Math.random()*H,r:Math.random()*38+14,vy:(Math.random()-.5)*.15,vx:(Math.random()-.5)*.2,f:Math.random()*6.28,l:Math.random()*.16+.05,h:Math.random()*40+20};
    }
    for(var i=0;i<N;i++)P.push(mk(true));
    var vis=true;new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(host);
    function draw(){
      if(!run)return;requestAnimationFrame(draw);if(!vis||document.hidden)return;
      ctx.clearRect(0,0,W,H);
      P.forEach(function(p,i){
        p.f+=.03;p.y+=p.vy;p.x+=p.vx+Math.sin(p.f)*(fx==='sea'?.4:.3);
        if(fx==='embers'){
          var a=p.l*(.6+.4*Math.sin(p.f*3))*Math.min(1,p.y/(H*.5));
          ctx.beginPath();ctx.fillStyle='hsla('+p.h+',100%,'+(55+10*Math.sin(p.f*2))+'%,'+a+')';ctx.shadowColor='hsla('+p.h+',100%,55%,'+a+')';ctx.shadowBlur=8;ctx.arc(p.x,p.y,p.r,0,6.28);ctx.fill();
          if(p.y<-10)P[i]=mk();
        }else if(fx==='sea'){
          ctx.beginPath();ctx.shadowBlur=0;ctx.strokeStyle='rgba(255,255,255,'+p.l+')';ctx.lineWidth=1;ctx.arc(p.x,p.y,p.r,0,6.28);ctx.stroke();
          ctx.beginPath();ctx.fillStyle='rgba(255,255,255,'+(p.l*.8)+')';ctx.arc(p.x-p.r*.35,p.y-p.r*.35,p.r*.25,0,6.28);ctx.fill();
          if(p.y<-10)P[i]=mk();
        }else{
          var g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r);var a2=p.l*(.7+.3*Math.sin(p.f));
          g.addColorStop(0,'hsla('+p.h+',95%,65%,'+a2+')');g.addColorStop(1,'hsla('+p.h+',95%,65%,0)');
          ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.28);ctx.fill();
          if(p.x<-60||p.x>W+60||p.y<-60||p.y>H+60)P[i]=mk(true);
        }
      });
    }
    draw();
  }

  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
