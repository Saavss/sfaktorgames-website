/* SFAKTOR: shared status labels, YouTube cards and language choice. */
const SF_LANGS=["tr","en","de","ko","pt","zh-CN","zh-TW"];
const SF_WORDS={
 tr:{Published:"Yayında","Coming Soon":"Yakında","In Development":"Geliştiriliyor",details:"Detayları Gör",read:"Oyuna git",play:"Videoyu oynat",videos:"Videolar",videosEyebrow:"YOUTUBE",videosDesc:"Oyunlarımızdan görüntüler, etkinlikler ve yenilikler.",channel:"YouTube kanalımıza git"},
 en:{Published:"Out now","Coming Soon":"Coming soon","In Development":"In development",details:"View details",read:"Go to game",play:"Play video",videos:"Videos",videosEyebrow:"YOUTUBE",videosDesc:"Footage, events and updates from our games.",channel:"Visit our YouTube channel"},
 de:{Published:"Erhältlich","Coming Soon":"Demnächst","In Development":"In Entwicklung",details:"Mehr erfahren",read:"Zum Spiel",play:"Video abspielen",videos:"Videos",videosEyebrow:"YOUTUBE",videosDesc:"Einblicke, Events und Neuigkeiten aus unseren Spielen.",channel:"Zu unserem YouTube-Kanal"},
 ko:{Published:"출시됨","Coming Soon":"출시 예정","In Development":"개발 중",details:"자세히 보기",read:"게임 보기",play:"동영상 재생",videos:"동영상",videosEyebrow:"YOUTUBE",videosDesc:"게임 영상, 이벤트, 업데이트를 만나 보세요.",channel:"유튜브 채널 방문"},
 pt:{Published:"Disponível","Coming Soon":"Em breve","In Development":"Em desenvolvimento",details:"Ver detalhes",read:"Ver o jogo",play:"Reproduzir vídeo",videos:"Vídeos",videosEyebrow:"YOUTUBE",videosDesc:"Imagens, eventos e novidades dos nossos jogos.",channel:"Visite nosso canal no YouTube"},
 "zh-CN":{Published:"已上线","Coming Soon":"即将推出","In Development":"开发中",details:"查看详情",read:"前往游戏",play:"播放视频",videos:"视频",videosEyebrow:"YOUTUBE",videosDesc:"游戏画面、活动与最新动态。",channel:"访问我们的 YouTube 频道"},
 "zh-TW":{Published:"已上線","Coming Soon":"即將推出","In Development":"開發中",details:"查看詳情",read:"前往遊戲",play:"播放影片",videos:"影片",videosEyebrow:"YOUTUBE",videosDesc:"遊戲畫面、活動與最新動態。",channel:"造訪我們的 YouTube 頻道"}
};
function sfSavedLang(){try{return localStorage.getItem("sfaktor_lang")}catch{return null}}
function sfPickLang(query){
  if(SF_LANGS.includes(query))return query;
  const saved=sfSavedLang();if(SF_LANGS.includes(saved))return saved;
  for(const raw of navigator.languages||[navigator.language||""]){
    const l=String(raw).toLowerCase();
    if(l.startsWith("zh"))return /tw|hk|mo|hant/.test(l)?"zh-TW":"zh-CN";
    const base=l.split("-")[0];if(SF_LANGS.includes(base))return base;
  }
  return "en";
}
function sfWord(key,lang){return (SF_WORDS[lang]||SF_WORDS.en)[key]||SF_WORDS.en[key]||key}
function sfYoutubeId(value){
  try{
    const u=new URL(value),host=u.hostname.toLowerCase().replace(/^(www|m)\./,"");let id="";
    if(host==="youtu.be")id=u.pathname.split("/")[1]||"";
    else if(host==="youtube.com"||host==="youtube-nocookie.com"){
      if(u.pathname==="/watch")id=u.searchParams.get("v")||"";
      else if(/^\/(embed|shorts|live)\//.test(u.pathname))id=u.pathname.split("/")[2]||"";
    }
    return /^[A-Za-z0-9_-]{11}$/.test(id)?id:null;
  }catch{return null}
}
/* Thumbnail first; the YouTube player only loads after a click. */
function sfVideoCard(video,label,lang){
  const id=sfYoutubeId(video.url);if(!id)return null;
  const card=document.createElement("article");card.className="video-card";
  const b=document.createElement("button");b.type="button";b.className="video-thumb";
  b.setAttribute("aria-label",sfWord("play",lang)+": "+(video.title||label));
  b.style.backgroundImage=`url("https://i.ytimg.com/vi/${id}/hqdefault.jpg")`;
  b.innerHTML='<span class="video-play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>';
  b.addEventListener("click",()=>{
    if(location.protocol==="file:"){window.open("https://www.youtube.com/watch?v="+id,"_blank","noopener");return}
    const f=document.createElement("iframe");f.className="video-thumb";f.src="https://www.youtube-nocookie.com/embed/"+id+"?autoplay=1&rel=0";
    f.title=video.title||label;f.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";f.allowFullscreen=true;f.referrerPolicy="strict-origin-when-cross-origin";
    b.replaceWith(f);f.focus();
  });
  const t=document.createElement("h3");t.textContent=video.title||label;
  card.append(b,t);
  if(label&&label!==video.title){const s=document.createElement("p");s.textContent=label;card.append(s)}
  return card;
}
