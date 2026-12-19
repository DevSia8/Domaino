(function(){
  document.getElementById('ft').setAttribute('tableValues','0 0 1 '.repeat(20).trim());
  var mq=document.getElementById('mq');mq.innerHTML+=mq.innerHTML;

  var D=[['bazar','.ir',12500000,'داغ'],['pixel','.io',48000000,''],['qalam','.ir',6900000,'جدید'],['zist','.app',9800000,''],
    ['parvaz','.com',72000000,'ویژه'],['sabz','.shop',3500000,''],['honar','.ir',8400000,''],['baran','.co',15000000,'جدید'],
    ['mehr','.dev',5200000,''],['setareh','.com',38000000,'داغ'],['kook','.ir',2900000,''],['nakhl','.io',11000000,'']];
  var M={},DB={g:function(k,d){try{var v=localStorage.getItem('dmn_'+k);if(v!==null)return JSON.parse(v)}catch(e){}return k in M?M[k]:d},s:function(k,v){M[k]=v;try{localStorage.setItem('dmn_'+k,JSON.stringify(v))}catch(e){}}};
  var ADMIN={u:'admin',p:'Domaino@2026'},S=null,back=null;
  D=DB.g('domains',D);
  var fa=function(n){return n.toLocaleString('fa-IR')};
  var grid=document.getElementById('grid'),q=document.getElementById('q'),tld='',cart=[];

  function render(){
    var s=q.value.trim().toLowerCase().replace(/\s+/g,'');
    var list=D.filter(function(d){return (!tld||d[1]===tld)&&(d[0]+d[1]).indexOf(s)>-1});
    document.getElementById('total').textContent=fa(list.length)+' دامنه';
    if(!list.length){
      grid.innerHTML='<div class="empty"></div>';
      grid.firstChild.textContent=s?('«'+q.value.trim()+'» توی لیست نیست. اسم دیگه‌ای امتحان کن یا فیلتر پسوند رو بردار.'):'دامنه‌ای با این پسوند نداریم.';
      return;
    }
    grid.innerHTML=list.map(function(d){
      return '<article class="card">'+(d[3]?'<span class="tag">'+d[3]+'</span>':'')+'<div class="row"><span class="tld">'+d[1]+'</span></div>'
      +'<div class="name">'+d[0]+d[1]+'</div><div class="meta"><span>'+fa(d[0].length)+' حرف</span><span>آماده‌ی انتقال</span></div>'
      +'<div class="foot"><div class="price">'+fa(d[2])+' <small>تومان</small></div><button class="btn" type="button" data-n="'+d[0]+d[1]+'">'+(cart.indexOf(d[0]+d[1])>-1?'در سبد ✓':'افزودن')+'</button></div></article>';
    }).join('');
  }
  q.addEventListener('input',render);
  document.getElementById('sf').addEventListener('submit',function(e){e.preventDefault();render();document.getElementById('list').scrollIntoView()});
  document.getElementById('chips').addEventListener('click',function(e){
    var b=e.target.closest('.chip');if(!b)return;
    tld=b.dataset.t;
    this.querySelectorAll('.chip').forEach(function(c){c.setAttribute('aria-pressed',c===b)});
    render();
  });

  var toast=document.getElementById('toast'),tt,dlg=document.getElementById('dlg'),items=document.getElementById('items');
  var price=function(n){for(var i=0;i<D.length;i++)if(D[i][0]+D[i][1]===n)return D[i][2]};
  function say(t){toast.textContent=t;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('on')},1800)}
  function totals(soft){
    var s=0;cart.forEach(function(n){s+=price(n)});
    document.getElementById('cnt').textContent=fa(cart.length);
    document.getElementById('sum').textContent=fa(s)+' تومان';
    if(!soft)document.getElementById('df').hidden=!cart.length;
  }
  function drawCart(){
    var sum=0;
    if(!cart.length)items.innerHTML='<li class="none">سبد خالیه. از لیست دامنه‌ها یکی رو انتخاب کن.</li>';
    else items.innerHTML=cart.map(function(n){sum+=price(n);return '<li class="it"><b>'+n+'</b><span>'+fa(price(n))+' تومان</span><button type="button" data-r="'+n+'" aria-label="حذف '+n+'">حذف</button></li>'}).join('');
    totals();
  }
  function openCart(){drawCart();if(!dlg.open)dlg.showModal()}
  grid.addEventListener('click',function(e){
    var b=e.target.closest('[data-n]');if(!b)return;
    if(cart.indexOf(b.dataset.n)>-1){openCart();return}
    cart.push(b.dataset.n);b.textContent='در سبد ✓';drawCart();say(b.dataset.n+' به سبد اضافه شد');
  });
  document.getElementById('cart').addEventListener('click',openCart);
  var still=function(){return matchMedia('(prefers-reduced-motion:reduce)').matches};
  function closeCart(){
    if(!dlg.open||dlg.classList.contains('closing'))return;
    if(still()){dlg.close();return}
    dlg.classList.add('closing');
    dlg.addEventListener('animationend',function f(e){
      if(e.target!==dlg)return;
      dlg.removeEventListener('animationend',f);
      dlg.classList.remove('closing');dlg.close();
    });
  }
  document.getElementById('dx').addEventListener('click',closeCart);
  dlg.addEventListener('click',function(e){if(e.target===dlg)closeCart()});
  dlg.addEventListener('cancel',function(e){e.preventDefault();closeCart()});
  items.addEventListener('click',function(e){
    var r=e.target.closest('[data-r]');if(!r||r.disabled)return;
    r.disabled=true;
    cart.splice(cart.indexOf(r.dataset.r),1);totals(true);render();
    var li=r.closest('li');
    if(still()){drawCart();return}
    var h=li.offsetHeight;li.style.overflow='hidden';
    li.animate([{transform:'none',opacity:1},{transform:'translateX(-70px) rotate(-3deg)',opacity:0}],{duration:260,easing:'ease-in',fill:'forwards'}).onfinish=function(){
      li.animate([{height:h+'px',marginBottom:'0px',paddingTop:'10px',paddingBottom:'10px',borderWidth:'3px'},{height:'0px',marginBottom:'-14px',paddingTop:'0px',paddingBottom:'0px',borderWidth:'0px'}],{duration:240,easing:'ease-out',fill:'forwards'}).onfinish=function(){
        if(cart.length)li.remove();else drawCart();
      };
    };
  });
  document.getElementById('pay').addEventListener('click',checkout);
  drawCart();

  document.querySelectorAll('#faq details').forEach(function(d){
    var a=d.querySelector('.ans');
    d.querySelector('summary').addEventListener('click',function(e){
      e.preventDefault();
      var opening=!d.classList.contains('on');
      if(still()){d.open=opening;d.classList.toggle('on',opening);return}
      if(opening){d.open=true;a.offsetHeight}
      d.classList.toggle('on',opening);
    });
    a.addEventListener('transitionend',function(e){
      if(e.target===a&&e.propertyName==='grid-template-rows'&&!d.classList.contains('on'))d.open=false;
    });
  });
  document.getElementById('up').addEventListener('click',function(){window.scrollTo({top:0})});
  var F=document.getElementById('sf2'),dn=document.getElementById('dn'),dt=document.getElementById('dt2'),dp=document.getElementById('dp'),dc=document.getElementById('dc'),er=document.getElementById('er'),dpv=document.getElementById('dpv'),dne=document.getElementById('done');
  function num(s){return s.replace(/[۰-۹]/g,function(c){return c.charCodeAt(0)-1776}).replace(/[٠-٩]/g,function(c){return c.charCodeAt(0)-1632}).replace(/\D/g,'').slice(0,12)}
  dn.addEventListener('input',function(){
    var v=dn.value.toLowerCase().replace(/\s/g,''),m='';
    var i=v.indexOf('.');if(i>-1){v=v.slice(0,i);m='پسوند رو اینجا ننویس، از لیست کنار اسم انتخاب کن.'}
    var c=v.replace(/[^a-z0-9-]/g,'');if(c!==v)m='فقط حروف انگلیسی، عدد و خط تیره مجازه.';
    dn.value=c;er.textContent=m;
  });
  dp.addEventListener('input',function(){var v=num(dp.value);dp.value=v?(+v).toLocaleString('en-US'):'';dpv.textContent=v?fa(+v)+' تومان':''});
  F.addEventListener('submit',function(e){
    e.preventDefault();
    var n=dn.value,p=+num(dp.value),c=dc.value.trim(),m='',f=null;
    if(!/^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/.test(n)){m='نام دامنه رو درست وارد کن (بدون پسوند و بدون خط تیره در ابتدا یا انتها).';f=dn}
    else if(!p){m='قیمت پیشنهادیت رو بنویس.';f=dp}
    else if(c.length<5){m='ایمیل یا شماره تماس رو بنویس.';f=dc}
    er.textContent=m;if(f){f.focus();return}
    addReq(n,dt.value,p,c);
    document.getElementById('dd').textContent=n+dt.value;
    document.getElementById('dpp').textContent=fa(p)+' تومان';
    F.hidden=true;dne.hidden=false;
  });
  document.getElementById('again').addEventListener('click',function(){F.reset();dpv.textContent='';er.textContent='';dne.hidden=true;F.hidden=false;dn.focus()});

  var $=function(i){return document.getElementById(i)};
  var users=function(){return DB.g('users',[])},reqs=function(){return DB.g('reqs',[])},ords=function(){return DB.g('orders',[])};
  var SL={new:'در انتظار',ok:'تأیید شد',no:'رد شد'},NAME=/^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/,EM=/^\S+@\S+\.\S+$/,AT='dash',mode='in';
  var fd=function(t){return new Date(t).toLocaleDateString('fa-IR')};
  function addReq(n,t,p,c){var r=reqs();r.unshift({id:Date.now(),n:n,t:t,p:p,c:c,u:S?S.u:'',s:'new'});DB.s('reqs',r)}
  function show(v){
    if(v==='profile'&&S&&S.a)v='admin';
    if((v==='profile'||v==='admin')&&!S)v='login';
    if(v==='admin'&&!S.a)v='profile';
    ['home','login','profile','admin'].forEach(function(n){$('v-'+n).hidden=n!==v});
    if(v==='profile')drawProfile();
    if(v==='admin')drawAdmin();
    drawAuth();clearTimeout(popT);$('pop').classList.remove('closing');$('pop').hidden=true;$('alo').hidden=v!=='admin';
    window.scrollTo(0,0);
  }
  function out(){if(S)dropSess([S.id]);S=null;setTok('');show('home');say('از حساب خارج شدی')}
  $('auth').addEventListener('click',function(){
    if(!S){show('login');return}
    if($('pop').hidden){drawPop();$('pop').hidden=false;$('auth').setAttribute('aria-expanded',true)}else closePop();
  });
  document.querySelector('.logo').addEventListener('click',function(){show('home')});
  document.querySelector('.top nav').addEventListener('click',function(e){if(e.target.closest('a'))show('home')});
  $('lo').addEventListener('click',out);$('alo').addEventListener('click',out);

  function setMode(m){
    mode=m;
    document.querySelectorAll('.tabs [data-m]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.m===m)});
    document.querySelectorAll('[data-up]').forEach(function(e){e.hidden=m==='in'});
    $('as').textContent=m==='in'?'ورود':'ساخت حساب';$('aerr').textContent='';
  }
  document.querySelector('.tabs').addEventListener('click',function(e){var b=e.target.closest('[data-m]');if(b)setMode(b.dataset.m)});
  $('af').addEventListener('submit',function(e){
    e.preventDefault();
    var u=$('au').value.trim().toLowerCase(),p=$('ap').value,m='',x;
    if(mode==='in'){
      if(u===ADMIN.u&&p===DB.g('apw',ADMIN.p))x={u:u,a:1};
      else{var f=users().filter(function(y){return y.u===u&&y.p===p})[0];if(f)x={u:u};else m='نام کاربری یا رمز عبور درست نیست.'}
    }else{
      var n=$('an').value.trim(),em=$('ae').value.trim();
      if(n.length<2)m='نامت رو بنویس.';
      else if(!/^[a-z0-9_]{3,20}$/.test(u))m='نام کاربری باید ۳ تا ۲۰ کاراکتر انگلیسی، عدد یا _ باشه.';
      else if(u===ADMIN.u||users().some(function(y){return y.u===u}))m='این نام کاربری قبلا گرفته شده.';
      else if(!EM.test(em))m='ایمیل رو درست وارد کن.';
      else if(p.length<6)m='رمز عبور حداقل ۶ کاراکتر باشه.';
      else if(p!==$('ap2').value)m='رمز عبور و تکرارش یکی نیستن.';
      else{var us=users();us.push({u:u,p:p,n:n,e:em,t:Date.now()});DB.s('users',us);x={u:u}}
    }
    $('aerr').textContent=m;if(m)return;
    newSess(x);$('af').reset();setMode('in');
    if(back==='cart'&&!S.a){back=null;show('home');openCart()}else show(S.a?'admin':'profile');
  });

  function checkout(){
    if(!cart.length)return;
    checkSess();
    if(!S){back='cart';closeCart();say('اول وارد حسابت بشو');show('login');return}
    var items=cart.map(function(n){return [n,price(n)]}),tot=items.reduce(function(s,i){return s+i[1]},0),os=ords();
    os.push({id:Date.now(),u:S.u,items:items,total:tot});DB.s('orders',os);
    D=D.filter(function(d){return cart.indexOf(d[0]+d[1])<0});DB.s('domains',D);
    cart=[];drawCart();closeCart();render();say('خرید ثبت شد');
  }

  function list(a,f){return a.length?'<ul class="items">'+a.map(f).join('')+'</ul>':null}
  function drawProfile(){
    var u=users().filter(function(y){return y.u===S.u})[0];if(!u){out();return}
    $('pav').textContent=(u.n||u.u).charAt(0).toUpperCase();$('pn').textContent=u.n;$('pu').textContent='@'+u.u;
    $('pfn').value=u.n;$('pfe').value=u.e;$('pfp').value='';$('perr').textContent='';
    var os=ords().filter(function(o){return o.u===S.u&&o.id>=u.t}),it=[];
    os.forEach(function(o){o.items.forEach(function(i){it.push([i[0],i[1],o.id])})});
    $('pord').innerHTML=list(it,function(i){return '<li class="it"><b>'+i[0]+'</b><span>'+fa(i[1])+' تومان</span><span>'+fd(i[2])+'</span></li>'})||'<p class="none">هنوز دامنه‌ای نخریدی.</p>';
    $('preq').innerHTML=list(reqs().filter(function(r){return r.u===S.u&&r.id>=u.t}),function(r){return '<li class="it"><b>'+r.n+r.t+'</b><span>'+fa(r.p)+' تومان</span><span class="sb '+r.s+'">'+SL[r.s]+'</span></li>'})||'<p class="none">درخواستی ثبت نکردی.</p>';
    var ds=sessions().filter(function(x){return x.u===S.u}).sort(function(a,b){return b.l-a.l}),oth=ds.filter(function(x){return x.id!==S.id});
    $('pdev').innerHTML=list(ds,function(x){var me=x.id===S.id;return '<li class="it"><b>'+esc(x.dev)+'</b><span>'+(me?'این دستگاه':'آخرین فعالیت '+fd(x.l)+' '+tm(x.l))+'</span>'+(me?'':'<button class="mini rd" type="button" data-k="'+esc(x.id)+'">خروج دستگاه</button>')+'</li>'})||'';
    $('kall').hidden=!oth.length;
  }
  $('pf').addEventListener('submit',function(e){
    e.preventDefault();
    var n=$('pfn').value.trim(),em=$('pfe').value.trim(),np=$('pfp').value,m='';
    if(n.length<2)m='نامت رو بنویس.';else if(!EM.test(em))m='ایمیل رو درست وارد کن.';else if(np&&np.length<6)m='رمز جدید حداقل ۶ کاراکتر باشه.';
    $('perr').textContent=m;if(m)return;
    var us=users();us.forEach(function(y){if(y.u===S.u){y.n=n;y.e=em;if(np)y.p=np}});DB.s('users',us);
    if(np){killSess(S.u);S=null;setTok('');show('login');say('رمز عوض شد. از همه‌ی دستگاه‌ها خارج شدی، دوباره وارد شو.');return}
    drawProfile();drawAuth();say('اطلاعاتت ذخیره شد');
  });

  function tabs(){
    ['dash','req','dom','ord','usr','set'].forEach(function(k){$('t-'+k).hidden=k!==AT});
    document.querySelectorAll('#v-admin [data-t]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.t===AT)});
    if(AT==='ord'){var sn=DB.g('aseen',{});sn.ord=Date.now();DB.s('aseen',sn)}
    var seen=DB.g('aseen',{});
    bdg('b-req',reqs().filter(function(r){return r.s==='new'}).length);
    bdg('b-ord',ords().filter(function(o){return o.id>(seen.ord||0)}).length);
  }
  var none=function(n){return '<tr><td colspan="'+n+'" class="none">موردی نیست.</td></tr>'};
  function drawAdmin(){
    var os=ords(),rq=reqs(),us=users(),by={},mx=1,tot=os.reduce(function(s,o){return s+o.total},0);
    os.forEach(function(o){o.items.forEach(function(i){var t=i[0].slice(i[0].indexOf('.'));by[t]=(by[t]||0)+i[1]})});
    Object.keys(by).forEach(function(k){mx=Math.max(mx,by[k])});
    $('stats').innerHTML=[['جمع فروش',fa(tot)+' تومان'],['تعداد سفارش',fa(os.length)],['دامنه‌های آماده‌ی فروش',fa(D.length)],['درخواست جدید',fa(rq.filter(function(r){return r.s==='new'}).length)],['کاربران',fa(us.length)]].map(function(a){return '<div class="box"><span>'+a[0]+'</span><b>'+a[1]+'</b></div>'}).join('');
    $('bars').innerHTML=Object.keys(by).map(function(k){return '<div class="hb"><span dir="ltr">'+k+'</span><i data-w="'+Math.round(by[k]/mx*100)+'"></i><b>'+fa(by[k])+'</b></div>'}).join('')||'<p class="none">هنوز فروشی ثبت نشده.</p>';
    document.querySelectorAll('#bars i').forEach(function(i){i.style.width=i.dataset.w+'%'});
    $('rtb').innerHTML=rq.map(function(r){return '<tr><td dir="ltr">'+r.n+r.t+'</td><td>'+fa(r.p)+'</td><td dir="ltr">'+esc(r.c)+'</td><td>'+(r.u?'@'+esc(r.u):'مهمان')+'</td><td>'+fd(r.id)+'</td><td><span class="sb '+r.s+'">'+SL[r.s]+'</span></td><td>'+(r.s==='new'?'<button class="mini" data-a="ok" data-id="'+r.id+'">تأیید</button><button class="mini" data-a="no" data-id="'+r.id+'">رد</button>':'')+'<button class="mini" data-a="rd" data-id="'+r.id+'">حذف</button></td></tr>'}).join('')||none(7);
    $('dtb').innerHTML=D.map(function(d,i){return '<tr><td dir="ltr">'+d[0]+d[1]+'</td><td><input class="pi" inputmode="numeric" value="'+d[2]+'" data-i="'+i+'" aria-label="قیمت"></td><td>'+(d[3]||'-')+'</td><td><button class="mini" data-a="dd" data-id="'+i+'">حذف</button></td></tr>'}).join('')||none(4);
    $('otb').innerHTML=os.slice().reverse().map(function(o,i){return '<tr><td>'+fa(os.length-i)+'</td><td>@'+esc(o.u)+'</td><td dir="ltr">'+o.items.map(function(x){return x[0]}).join(', ')+'</td><td>'+fa(o.total)+' تومان</td><td>'+fd(o.id)+'</td></tr>'}).join('')||none(5);
    var q=$('us').value.trim().toLowerCase(),fl=$('uf').value,cnt=function(u){return os.filter(function(o){return o.u===u.u&&o.id>=u.t}).length};
    $('utb').innerHTML=us.slice().sort(function(a,b){return b.t-a.t}).filter(function(u){
      if(q&&(u.n+' '+u.u+' '+u.e).toLowerCase().indexOf(q)<0)return false;
      if(fl==='buy'&&!cnt(u))return false;
      if(fl==='nobuy'&&cnt(u))return false;
      if(fl==='week'&&Date.now()-u.t>6048e5)return false;
      return true;
    }).map(function(u){return '<tr><td>'+esc(u.n)+'</td><td dir="ltr">@'+esc(u.u)+'</td><td dir="ltr">'+esc(u.e)+'</td><td>'+fd(u.t)+'</td><td>'+fa(cnt(u))+'</td><td><button class="mini" data-a="up" data-u="'+esc(u.u)+'">رمز</button><button class="mini" data-a="ud" data-u="'+esc(u.u)+'">حذف</button></td></tr>'}).join('')||none(6);
    tabs();
  }
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})}
  $('v-admin').addEventListener('click',function(e){
    var t=e.target.closest('[data-t]');if(t){AT=t.dataset.t;tabs();return}
    var b=e.target.closest('[data-a]');if(!b)return;
    var a=b.dataset.a,id=+b.dataset.id,r=reqs();
    if(a==='ok'||a==='no'){
      r.forEach(function(x){if(x.id===id&&x.s==='new'){x.s=a;if(a==='ok'&&!D.some(function(d){return d[0]+d[1]===x.n+x.t}))D.unshift([x.n,x.t,x.p,'جدید'])}});
      DB.s('reqs',r);DB.s('domains',D);render();
    }else if(a==='rd')DB.s('reqs',r.filter(function(x){return x.id!==id}));
    else if(a==='dd'){D.splice(id,1);DB.s('domains',D);render()}
    else if(a==='ud'){DB.s('users',users().filter(function(x){return x.u!==b.dataset.u}));killSess(b.dataset.u)}
    else if(a==='up'){AT='set';tabs();$('upu').value=b.dataset.u;$('upn').focus();return}
    drawAdmin();
  });
  $('dtb').addEventListener('change',function(e){
    var i=e.target.dataset.i;if(i==null)return;
    var v=+num(e.target.value);if(v){D[i][2]=v;DB.s('domains',D);render();say('قیمت به‌روز شد')}
    drawAdmin();
  });
  $('adp').addEventListener('input',function(){var v=num(this.value);this.value=v?(+v).toLocaleString('en-US'):''});
  $('adf').addEventListener('submit',function(e){
    e.preventDefault();
    var n=$('adn').value.trim().toLowerCase(),t=$('adtp').value,p=+num($('adp').value),m='';
    if(!NAME.test(n))m='نام دامنه رو درست وارد کن (بدون پسوند).';
    else if(!p)m='قیمت رو بنویس.';
    else if(D.some(function(d){return d[0]+d[1]===n+t}))m='این دامنه توی لیسته.';
    $('aderr').textContent=m;if(m)return;
    D.unshift([n,t,p,$('adb').value]);DB.s('domains',D);render();this.reset();drawAdmin();say(n+t+' اضافه شد');
  });

  var TLDS=['.com','.net','.org','.ir','.co.ir','.ac.ir','.org.ir','.net.ir','.id.ir','.io','.app','.dev','.co','.shop','.store','.online','.site','.tech','.ai','.xyz','.me','.info','.biz','.cc','.tv','.ly','.life','.live','.blog','.cloud','.digital','.design','.studio','.agency','.academy','.news','.pro','.art','.fun','.games','.club','.space','.website','.link','.top','.vip','.world','.team','.group'];
  function picker(el){
    var v='.com';
    el.className='tp';
    el.innerHTML='<button type="button" class="tpb" aria-haspopup="listbox" aria-expanded="false"><b></b><span aria-hidden="true">▾</span></button><div class="tpp" hidden><input class="tps" type="text" dir="ltr" placeholder="جستجوی پسوند..." autocomplete="off" aria-label="جستجوی پسوند"><div class="tpl" role="listbox"></div></div>';
    var b=el.querySelector('.tpb'),p=el.querySelector('.tpp'),s=el.querySelector('.tps'),l=el.querySelector('.tpl');
    function fill(){
      var q=s.value.trim().toLowerCase().replace(/^\./,'');
      l.innerHTML=TLDS.filter(function(t){return t.indexOf(q)>-1}).map(function(t){return '<button type="button" role="option" class="to" data-v="'+t+'" aria-selected="'+(t===v)+'">'+t+'</button>'}).join('')||'<p class="tpn">پسوندی پیدا نشد.</p>';
    }
    function set(t){v=t;b.firstChild.textContent=t}
    function open(o){p.hidden=!o;b.setAttribute('aria-expanded',o);if(o){s.value='';fill();s.focus()}}
    function pick(t){set(t);open(false);b.focus()}
    b.addEventListener('click',function(){open(p.hidden)});
    l.addEventListener('click',function(e){var o=e.target.closest('.to');if(o)pick(o.dataset.v)});
    s.addEventListener('input',fill);
    s.addEventListener('keydown',function(e){
      if(e.key==='Enter'){e.preventDefault();var f=l.querySelector('.to');if(f)pick(f.dataset.v)}
      else if(e.key==='Escape'){e.stopPropagation();open(false);b.focus()}
    });
    document.addEventListener('click',function(e){if(!p.hidden&&!el.contains(e.target))open(false)});
    Object.defineProperty(el,'value',{get:function(){return v},set:set});
    set(v);
    var f=el.closest('form');if(f)f.addEventListener('reset',function(){setTimeout(function(){set('.com')})});
  }
  picker($('dt2'));picker($('adtp'));

  var EYE='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#000" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  var EYE0='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#000" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/><path d="M3 3l18 18"/></svg>';
  document.querySelectorAll('input[type=password]').forEach(function(i){
    var w=document.createElement('div'),b=document.createElement('button');
    w.className='pw';b.type='button';b.className='eye';b.innerHTML=EYE;b.setAttribute('aria-label','نمایش رمز');
    i.replaceWith(w);w.appendChild(i);w.appendChild(b);
    function hide(){i.type='password';b.innerHTML=EYE;b.setAttribute('aria-label','نمایش رمز')}
    b.addEventListener('click',function(){
      if(i.type==='password'){i.type='text';b.innerHTML=EYE0;b.setAttribute('aria-label','پنهان کردن رمز')}else hide();
    });
    if(i.form)i.form.addEventListener('reset',hide);
  });
  function mm(){var a=$('ap2'),x=$('ap').value;a.classList.toggle('bad',!!a.value&&a.value!==x);a.classList.toggle('ok',!!a.value&&a.value===x)}
  $('ap2').addEventListener('input',mm);$('ap').addEventListener('input',mm);
  $('af').addEventListener('reset',function(){setTimeout(function(){$('ap2').classList.remove('bad','ok')})});

  var popT;
  function closePop(cb){
    var p=$('pop');
    if(p.hidden||p.classList.contains('closing'))return;
    $('auth').setAttribute('aria-expanded',false);
    if(still()){p.hidden=true;if(cb)cb();return}
    p.classList.add('closing');
    popT=setTimeout(function(){p.classList.remove('closing');p.hidden=true;if(cb)cb()},210);
  }
  function drawAuth(){
    var n='ورود';
    if(S){var u=users().filter(function(y){return y.u===S.u})[0];n=S.a?'مدیر':(u&&u.n)||S.u}
    $('aut').textContent=n;$('aui').hidden=!S;
    $('auth').setAttribute('aria-haspopup',S?'true':'false');
  }
  function drawPop(){
    var u=S.a?{n:'مدیر سایت',u:S.u,e:''}:(users().filter(function(y){return y.u===S.u})[0]||{n:S.u,u:S.u,e:''});
    $('pop').innerHTML='<div class="pi2"><b>'+esc(u.n)+'</b><span dir="ltr">@'+esc(u.u)+'</span>'+(u.e?'<span dir="ltr">'+esc(u.e)+'</span>':'')+'</div><button class="btn" type="button" data-p="go">'+(S.a?'پنل مدیریت':'پنل')+'</button><button class="btn red" type="button" data-p="out">خروج از حساب</button>';
  }
  $('pop').addEventListener('click',function(e){
    var b=e.target.closest('[data-p]');if(!b)return;
    closePop(function(){if(b.dataset.p==='out')out();else show(S.a?'admin':'profile')});
  });
  document.addEventListener('click',function(e){if(!$('pop').hidden&&!$('pop').contains(e.target)&&!$('auth').contains(e.target))closePop()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closePop()});

  $('us').addEventListener('input',drawAdmin);$('uf').addEventListener('change',drawAdmin);
  $('apf').addEventListener('submit',function(e){
    e.preventDefault();
    var o=$('apo').value,n=$('apn').value,r=$('apr').value,m='';
    if(o!==DB.g('apw',ADMIN.p))m='رمز فعلی درست نیست.';
    else if(n.length<8)m='رمز جدید حداقل ۸ کاراکتر باشه.';
    else if(n!==r)m='رمز جدید و تکرارش یکی نیستن.';
    $('aperr').textContent=m;if(m)return;
    DB.s('apw',n);killSess(ADMIN.u);this.reset();S=null;setTok('');show('login');say('رمز مدیر تغییر کرد. دوباره وارد شو.');
  });
  $('upf').addEventListener('submit',function(e){
    e.preventDefault();
    var u=$('upu').value.trim().toLowerCase(),n=$('upn').value,m='',us=users(),f=us.filter(function(y){return y.u===u})[0];
    if(!f)m='کاربری با این نام کاربری پیدا نشد.';else if(n.length<6)m='رمز جدید حداقل ۶ کاراکتر باشه.';
    $('uperr').textContent=m;if(m)return;
    f.p=n;DB.s('users',us);killSess(u);this.reset();say('رمز @'+u+' تغییر کرد و از همه‌ی دستگاه‌هایش خارج شد');
  });

  var TOK='';
  function tok(){try{return sessionStorage.getItem('dmn_tok')||TOK}catch(e){return TOK}}
  function setTok(t){TOK=t;try{if(t)sessionStorage.setItem('dmn_tok',t);else sessionStorage.removeItem('dmn_tok')}catch(e){}}
  function sessions(){return DB.g('sessions',[])}
  function dropSess(ids){DB.s('sessions',sessions().filter(function(x){return ids.indexOf(x.id)<0}))}
  function killSess(u){DB.s('sessions',sessions().filter(function(x){return x.u!==u}))}
  function tm(t){return new Date(t).toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit'})}
  function devName(){
    var u=navigator.userAgent,b=/Edg\//.test(u)?'Edge':/OPR\//.test(u)?'Opera':/Chrome\//.test(u)?'Chrome':/Firefox\//.test(u)?'Firefox':/Safari\//.test(u)?'Safari':'مرورگر';
    var o=/Windows/.test(u)?'Windows':/Android/.test(u)?'Android':/iPhone|iPad/.test(u)?'iOS':/Mac OS/.test(u)?'macOS':/Linux/.test(u)?'Linux':'';
    return b+(o?' / '+o:'');
  }
  function newSess(x){
    var id=Date.now().toString(36)+Math.random().toString(36).slice(2,10),n=Date.now(),ss=sessions();
    ss.push({id:id,u:x.u,a:x.a?1:0,dev:devName(),t:n,l:n});DB.s('sessions',ss);setTok(id);S={u:x.u,a:x.a,id:id};
  }
  function loadSess(){
    var n=Date.now(),all=sessions(),ss=all.filter(function(x){return n-x.l<2592e6}),s=ss.filter(function(x){return x.id===tok()})[0];
    if(s&&!s.a&&!users().some(function(y){return y.u===s.u}))s=null;
    if(s){s.l=n;S={u:s.u,a:s.a,id:s.id}}else{S=null;setTok('')}
    if(s||ss.length!==all.length)DB.s('sessions',ss);
  }
  function bdg(id,n){var e=$(id);e.hidden=!n;e.textContent=n>99?fa(99)+'+':fa(n)}
  function checkSess(){
    if(!S)return;
    if(!sessions().some(function(x){return x.id===S.id})){S=null;setTok('');show('login');say('از حساب خارج شدی. دوباره وارد شو.')}
  }
  window.addEventListener('storage',function(e){
    if(e.key==='dmn_domains'){D=DB.g('domains',D);render()}
    checkSess();
    if(S&&S.a&&!$('v-admin').hidden)drawAdmin();
    if(S&&!S.a&&!$('v-profile').hidden)drawProfile();
  });
  window.addEventListener('focus',checkSess);
  document.addEventListener('visibilitychange',function(){if(!document.hidden)checkSess()});
  $('v-profile').addEventListener('click',function(e){
    var k=e.target.closest('[data-k]');
    if(k){dropSess([k.dataset.k]);drawProfile();say('دستگاه از حساب خارج شد');return}
    if(e.target.closest('#kall')){
      dropSess(sessions().filter(function(x){return x.u===S.u&&x.id!==S.id}).map(function(x){return x.id}));
      drawProfile();say('از همه‌ی دستگاه‌های دیگر خارج شدی');
    }
  });
  loadSess();

  show('home');
  render();
})();
