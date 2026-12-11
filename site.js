const $ = selector => document.querySelector(selector);
const videos = [
  ['winter', 'Vivaldi’s Winter', '维瓦尔第《四季·冬》', '2025 · Graduation recital · Trio', '2025 年 · 硕士毕业音乐会 · 三重奏'],
  ['shanghai', 'Shanghai Spring', '上海之春', '2025 · Accordion orchestra', '2025 年 · 手风琴乐团'],
  ['midyear', 'Master’s Recital', '硕士中期音乐会', '2024 · Solo · Ürümqi', '2024 年 · 独奏 · 乌鲁木齐'],
  ['ensemble', 'Accordion Orchestra', '手风琴乐团展演', '2024 · Ensemble', '2024 年 · 合奏'],
  ...[2024,2021,2020].map(y=>['solo-'+y, 'Solo Accordion', '手风琴独奏', y+' · Solo recording', y+' 年 · 独奏录像'])
];
const modal=$('dialog'), player=$('video'), more=$('.more'), archive=$('#archive');
const translatable = Array.from(document.querySelectorAll('[data-zh]'), el=>[el,el.innerHTML]);
let zh = new URLSearchParams(location.search).get('lang') === 'zh';
const t=(en,cn)=>zh?cn:en;
function playFilm([id,en,cn,detail,description],time){
  $('#film-title').textContent=t(en,cn);
  $('#caption').textContent=t(detail,description)+' · '+t('Excerpt','选段')+' '+time;
  $('#fallback').hidden=true;
  player.poster='media/'+id+'.jpg';
  player.src=$('#fallback').href='media/'+id+'.mp4';
  player.setAttribute('aria-label',t(en,cn));
  modal.showModal();
  player.play().catch(error=>{if (error.name!=='AbortError' && modal.open) $('#fallback').hidden=false;});
}
player.addEventListener('error',()=>{if (modal.open) $('#fallback').hidden=false;});
$('#close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close();};
modal.onclose=()=>{player.pause();player.removeAttribute('src');player.load();};
function moreLabel(){
  more.setAttribute('aria-expanded',String(!archive.hidden));
  more.querySelector('span').textContent=archive.hidden?t('More performances','更多演出'):t('Show fewer performances','收起更多演出');
}
more.onclick=()=>{archive.hidden=!archive.hidden;moreLabel();};
function render(){
  document.documentElement.lang=t('en','zh-CN');
  document.title=t('Minjin Li | Accordionist · 黎泯瑾','黎泯瑾 | 手风琴演奏者 · Minjin Li');
  $('#lang').textContent=t('中文','English');
  $('#lang').lang=t('zh-CN','en');
  $('#close').setAttribute('aria-label',t('Close','关闭'));
  $('.portrait img').alt=t('Minjin Li seated in a black suit','黎泯瑾身着黑色西装的坐姿肖像');
  $('figure img').alt=t('Graduation recital poster, 25 June 2025','2025 年 6 月 25 日硕士毕业音乐会海报');
  for(const [el,en] of translatable) el.innerHTML=t(en,el.dataset.zh);
  moreLabel();
  $('#films').replaceChildren();
  archive.replaceChildren();
  videos.forEach((film,i)=>{
    const [id,en,cn,detail,description]=film;
    const time=id==='solo-2024'?'1:10':'1:40';
    const button=document.createElement('button');
    button.className='film';
    button.setAttribute('aria-haspopup','dialog');
    button.setAttribute('aria-label',t('Play excerpt: '+en+', '+detail,'播放选段：'+cn+'，'+description));
    button.innerHTML='<span class="thumb"><img src="media/'+id+'.jpg" alt="" width="1280" height="720" loading="lazy"><span class="play"></span><span class="duration">'+time+'</span></span><strong>'+t(en,cn)+'</strong><span class="detail">'+t(detail,description)+'</span>';
    button.onclick=()=>playFilm(film,time);
    (i<3?$('#films'):archive).append(button);
  });
}
$('#lang').onclick=()=>{
  zh=!zh;
  const url=new URL(location.href);
  if(zh)url.searchParams.set('lang','zh');else url.searchParams.delete('lang');
  try{history.replaceState(null,'',url);}catch{}
  render();
};
const sections=[...document.querySelectorAll('main section')];
function highlight(){
  let current=sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.34).pop()||sections[0];
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)current=sections.at(-1);
  document.querySelectorAll('nav a').forEach(a=>{
    if(a.hash==='#'+current.id)a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
}
render();
highlight();
addEventListener('scroll',highlight,{passive:true});
addEventListener('resize',highlight);
