/* 화면 동작: 검색 · 즐겨찾기 · 우리 동네 · 설정 탭, 결과 카드, 4개 언어, 부드러운 움직임
   저장은 전부 이 기기(localStorage)에만 해. 서버로 아무것도 안 보내. */

/* ---------- 이 기기에만 저장 ---------- */
const store={
  get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch{return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}},
  raw(k){try{return localStorage.getItem(k)}catch{return null}},
  put(k,v){try{localStorage.setItem(k,v)}catch{}},
  del(k){try{localStorage.removeItem(k)}catch{}}
};

/* ---------- 언어 ---------- */
const LANGS=["ko","en","ja","zh"];
let LANG=(()=>{const v=store.raw("lang");if(LANGS.includes(v))return v;const n=(navigator.language||"ko").toLowerCase();return n.startsWith("ko")?"ko":n.startsWith("ja")?"ja":n.startsWith("zh")?"zh":"en"})();
const T={
ko:{
  eyebrow:"분리수거 도우미",
  introH1:"헷갈리는 쓰레기,<br><em>3초면 끝.</em>",
  introLead:"치킨 뼈는 음식물일까? 아이스팩은? 버릴 물건 이름만 치면 어디에, 어떻게 버리는지 바로 알려줘.",
  howTitle:"이렇게 써",
  step1:"<b>버릴 물건 이름을 쳐</b><span>\"컵라면 용기\", \"깨진 접시\"처럼 부르는 대로 쓰면 돼. 오타도 웬만큼 알아들어.</span>",
  step2:"<b>어디에 버리는지 확인해</b><span>플라스틱, 비닐, 음식물처럼 수거함이 색깔로 바로 보여.</span>",
  step3:"<b>부품별로 나눠서 버려</b><span>뚜껑, 라벨, 몸통이 따로 버려야 하면 하나씩 알려줘.</span>",
  demoCap:"예를 들어 '투명 페트병'을 치면 ↓",demoQuery:"투명 페트병",
  feat1:"<b>2,500개+</b><span>알아듣는 이름</span>",feat2:"<b>4개 언어</b><span>한·영·일·중</span>",feat3:"<b>오프라인</b><span>인터넷 없어도 돼</span>",
  start:"시작하기",introFoot:"환경부 분리배출 기준이야. 동네마다 세부 규칙은 다를 수 있어.",
  whatIsThis:"K-Bin 소개 보기",appH1:"이거 어디에 버려?",appLead:"헷갈리는 쓰레기, 이름만 치면 어떻게 버리는지 알려줄게.",
  placeholder:"예: 치킨 뼈, 아이스팩",qLabel:"버릴 물건 이름",find:"찾기",installBtn:"홈 화면에 추가",closeHint:"안내 닫기",
  popular:"많이 찾는 것",recent:"최근에 찾은 것",clearAll:"전체 지우기",
  emptyTitle:"여기에 버리는 법이 나와",emptyLead:"왼쪽에 물건 이름을 치거나 많이 찾는 것을 눌러 봐. 색깔은 이렇게 구분돼.",
  foot:"환경부·서울시 분리배출 기준 · 인터넷 없어도 돼 · 동네마다 세부 규칙은 다를 수 있어",
  title:"K-Bin · 이거 어디에 버려?",
  srcMid:"아마 이거야",srcGuess:"추측",safety:"⚠️ 안전 주의 ",tip:"알아두기 ",
  warnHead:"정확하지 않을 수 있어. ",warnMid:x=>`'${x}'(으)로 찾았어. 찾던 게 아니면 이름을 더 자세히 써줘. `,warnGuess:"목록에 없는 물건이라 이름만 보고 추측했어. ",
  warnTail:"확실하지 않으면 사는 구청 홈페이지나 관리사무소에서 확인해 봐.",noTr:"",
  share:"공유하기",notThis:"이 결과가 아니에요",wrong:"정보가 잘못됐어요",again:"다시 찾기",sources:"출처 보기",
  altQ:"혹시 이 중에 있어?",altNone:"비슷한 걸 못 찾았어. 다른 이름으로 쳐 봐.",
  reportIntro:"뭐가 틀렸는지 알려 줘. 확인하고 고칠게.",reportPh:"예: 우리 구는 이거 플라스틱으로 받아요",
  rQuery:"검색어",rResult:"나온 결과",rBody:"내용",rNone:"(안 적음)",rTitle:"[정보 오류] ",
  sendGh:"GitHub로 보내기",copy:"내용 복사",copied:"복사했어",selected:"선택했어, 복사해 줘",
  ghNote:"GitHub로 보내려면 GitHub 계정이 필요해. 없으면 내용을 복사해서 만든 사람한테 보내 줘.",
  srcIntro:"이 안내는 아래 자료를 바탕으로 정리했어. 동네마다 다를 수 있으니 확실하지 않으면 구청에 물어봐.",
  ambigTitle:x=>`어떤 '${x}'이야?`,ambigLead:"종류에 따라 버리는 곳이 달라. 하나 골라 줘.",
  notTrashTitle:x=>`'${x}'은(는) 버리는 게 아니야 🙂`,notTrashPet:"혹시 이런 걸 찾는 거야?",notTrashLead:"버릴 물건 이름을 써줘. 예: 컵라면 용기, 깨진 접시",
  petChips:["강아지 똥","배변패드","고양이 모래","사료","반려동물 장난감"],
  unknownTitle:x=>`'${x}'은(는) 아직 몰라`,unknownLead:"물건 이름을 더 흔한 말로 바꿔서 쳐 봐. 예: '플라스틱 통', '유리병', '비닐 봉지'",
  maybe:"혹시 이거야?",unknownWarn:"그래도 모르겠으면 사는 구청 홈페이지나 관리사무소에 물어보는 게 제일 정확해.",
  del:x=>x+" 지우기",
  getApp:"앱 설치",iosHint:"홈 화면에 추가하면 앱처럼 쓸 수 있어. 아래 공유 버튼 → '홈 화면에 추가'를 눌러 봐.",androidHint:"홈 화면에 추가하면 앱처럼 바로 열려. 인터넷이 없어도 돼.",
  macSafariHint:"맨 위 메뉴바에서 파일 → 'Dock에 추가'를 누르면 앱처럼 설치돼.",chromeHint:"주소창 오른쪽의 설치 아이콘(모니터에 화살표)을 누르거나, 메뉴 ⋮ → '앱 설치' 또는 '홈 화면에 추가'를 눌러 줘.",inAppHint:"지금 앱(카톡 등) 안에서 열려 있어. 사파리나 크롬으로 열면 설치할 수 있어.",
  tab_search:"검색",tab_saved:"즐겨찾기",tab_local:"우리 동네",tab_settings:"설정",
  savedLead:"자주 찾는 건 결과 옆 ☆을 눌러 저장해 둬. 이 기기에만 저장돼.",savedEmpty:"아직 저장한 게 없어. 결과에서 ☆을 눌러 봐.",
  favAdd:"즐겨찾기에 추가",favDel:"즐겨찾기에서 빼기",favAdded:"즐겨찾기에 넣었어 ⭐",favRemoved:"즐겨찾기에서 뺐어",
  shareText:(n,b)=>`${n} → ${b}`,linkCopied:"링크를 복사했어. 붙여넣기 해서 보내 줘.",
  localLead:"사는 구와 쓰레기 내놓는 요일을 정해 두면, 열 때마다 오늘 뭐 버리는 날인지 알려 줄게.",
  localGu:"사는 곳",guNone:"선택 안 함",guOut:"서울 밖",localDays:"내놓는 요일",
  localHow:"요일과 시간은 같은 구 안에서도 동·아파트마다 달라. 구청 홈페이지나 관리사무소 안내문을 보고 정해 줘.",
  localReset:"우리 동네 설정 지우기",timePh:"시간 (예: 저녁 6시~자정)",
  rows:{general:"일반쓰레기",food:"음식물",recycle:"재활용"},
  days:["월","화","수","목","금","토","일"],
  todayIs:d=>`오늘(${d})은 이거 내놓는 날`,todayNot:(d,n,l)=>`오늘(${d})은 쉬는 날 · 다음은 ${n} ${l}`,and:", ",
  setLang:"언어",setTheme:"화면 모드",themeAuto:"자동",themeLight:"밝게",themeDark:"어둡게",setSize:"글자 크기",sizeNormal:"보통",sizeLarge:"크게",
  setData:"내 기록",setDataLead:"전부 이 기기에만 저장돼 있어. 지우면 되돌릴 수 없어.",clearRecent:"최근 기록 지우기",clearFavs:"즐겨찾기 지우기",clearLocal:"동네 설정 지우기",
  tapAgain:"한 번 더 누르면 지워져",cleared:"지웠어",setAbout:"정보",ver:v=>`K-Bin · ${v} 버전 · 서버 없음 · 개인정보 수집 없음`,
  updateReady:"새 버전이 나왔어",updateBtn:"적용",
  gu:"구",
  season:{winter:["택배 상자","아이스팩","핫팩","귤껍질"],spring:["플라스틱 화분","우산","택배 상자"],summer:["수박껍질","아이스크림 막대","아이스팩","모기향"],fall:["밤 껍질","낙엽","택배 상자"]},
  common:["치킨 뼈","컵라면 용기","깨진 유리컵","보조배터리","우유팩","영수증","계란 껍데기","남은 약","티백","마라탕 용기","페트병"],
},
en:{
  eyebrow:"Korea recycling helper",
  introH1:"Confusing trash?<br><em>Sorted in 3 seconds.</em>",
  introLead:"Are chicken bones food waste? What about ice packs? Type what you want to throw away and see where and how it goes in Korea.",
  howTitle:"How it works",
  step1:"<b>Type what you're throwing away</b><span>Write it however you call it, like \"cup noodle\" or \"broken plate\". It handles typos too.</span>",
  step2:"<b>See which bin it goes in</b><span>Plastic, plastic film, food waste… each bin has its own color.</span>",
  step3:"<b>Split it into parts</b><span>If the lid, label and body go in different bins, you get each one.</span>",
  demoCap:"For example, type \"clear PET bottle\" ↓",demoQuery:"clear plastic bottle",
  feat1:"<b>2,500+</b><span>names understood</span>",feat2:"<b>4 languages</b><span>KO · EN · JA · ZH</span>",feat3:"<b>Offline</b><span>works without internet</span>",
  start:"Start",introFoot:"Based on Korean Ministry of Environment rules. Details can differ by neighborhood.",
  whatIsThis:"About K-Bin",appH1:"Where does this go?",appLead:"Type any confusing piece of trash and see how to throw it away.",
  placeholder:"e.g. chicken bones, ice pack",qLabel:"What are you throwing away?",find:"Search",installBtn:"Add to home screen",closeHint:"Close",
  popular:"Popular",recent:"Recent searches",clearAll:"Clear all",
  emptyTitle:"Your answer shows up here",emptyLead:"Type an item on the left or tap a popular one. Bins use these colors.",
  foot:"Korean Ministry of Environment & Seoul rules · Works offline · Details can differ by neighborhood",
  title:"K-Bin · Where does this go?",
  srcMid:"Probably this",srcGuess:"Best guess",safety:"⚠️ Safety ",tip:"Good to know ",
  warnHead:"This may not be exact. ",warnMid:x=>`Showing "${x}". If that's not it, try a more specific name. `,warnGuess:"This item isn't in our list, so this is a guess from its name. ",
  warnTail:"If you're unsure, check your district office website or building manager.",noTr:"No English guide for this item yet, so it's shown in Korean.",
  share:"Share",notThis:"Not what I meant",wrong:"Report a mistake",again:"Search again",sources:"Sources",
  altQ:"Is it one of these?",altNone:"Couldn't find anything similar. Try another name.",
  reportIntro:"Tell us what's wrong and we'll fix it.",reportPh:"e.g. My district takes this as plastic",
  rQuery:"Search",rResult:"Result",rBody:"Details",rNone:"(none)",rTitle:"[Info error] ",
  sendGh:"Send via GitHub",copy:"Copy text",copied:"Copied",selected:"Selected, please copy",
  ghNote:"Sending via GitHub needs a GitHub account. If you don't have one, copy the text and send it to the maker.",
  srcIntro:"This guide is based on the sources below (in Korean). Rules can differ by neighborhood, so ask your district office if unsure.",
  ambigTitle:x=>`Which "${x}"?`,ambigLead:"It depends on the type. Pick one.",
  notTrashTitle:x=>`"${x}" isn't something you throw away 🙂`,notTrashPet:"Were you looking for one of these?",notTrashLead:"Type an item to throw away, like cup noodle or broken plate.",
  petChips:["dog poop","pee pad","cat litter"],
  unknownTitle:x=>`Don't know "${x}" yet`,unknownLead:"Try a more common name, like \"plastic container\", \"glass bottle\" or \"plastic bag\". Korean works too.",
  maybe:"Did you mean?",unknownWarn:"If you still can't find it, your district office or building manager will know for sure.",
  del:x=>"Remove "+x,
  getApp:"Install app",iosHint:"Add this to your home screen to use it like an app: tap Share → 'Add to Home Screen'.",androidHint:"Add to your home screen to open it like an app, even offline.",
  macSafariHint:"In the menu bar, choose File → 'Add to Dock' to install it like an app.",chromeHint:"Click the install icon at the right of the address bar, or open the ⋮ menu → 'Install app' / 'Add to home screen'.",inAppHint:"You're inside another app's browser. Open this page in Safari or Chrome to install it.",
  tab_search:"Search",tab_saved:"Saved",tab_local:"My area",tab_settings:"Settings",
  savedLead:"Tap ☆ next to a result to save things you look up often. Saved only on this device.",savedEmpty:"Nothing saved yet. Tap ☆ on a result.",
  favAdd:"Save",favDel:"Remove from saved",favAdded:"Saved ⭐",favRemoved:"Removed from saved",
  shareText:(n,b)=>`${n} → ${b}`,linkCopied:"Link copied. Paste it to share.",
  localLead:"Set your district and collection days, and you'll see what goes out today every time you open the app.",
  localGu:"Where you live",guNone:"Not set",guOut:"Outside Seoul",localDays:"Collection days",
  localHow:"Days and times differ even within a district, by neighborhood and building. Check your district office website or building notice.",
  localReset:"Reset my area",timePh:"Time (e.g. 6 pm – midnight)",
  rows:{general:"General waste",food:"Food waste",recycle:"Recycling"},
  days:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
  todayIs:d=>`Today (${d}), put out:`,todayNot:(d,n,l)=>`Nothing today (${d}) · Next: ${n} ${l}`,and:", ",
  setLang:"Language",setTheme:"Appearance",themeAuto:"Auto",themeLight:"Light",themeDark:"Dark",setSize:"Text size",sizeNormal:"Normal",sizeLarge:"Large",
  setData:"My data",setDataLead:"Everything is saved only on this device. Clearing can't be undone.",clearRecent:"Clear recent",clearFavs:"Clear saved",clearLocal:"Clear area",
  tapAgain:"Tap again to clear",cleared:"Cleared",setAbout:"About",ver:v=>`K-Bin · version ${v} · no server · no personal data collected`,
  updateReady:"A new version is ready",updateBtn:"Update",
  gu:"-gu",
  season:{winter:["delivery box","ice pack","hand warmer","fruit peel"],spring:["umbrella","delivery box","face mask"],summer:["watermelon rind","ice cream stick","ice pack"],fall:["delivery box","eggs","umbrella"]},
  common:["chicken bones","cup noodle","broken glass","power bank","milk carton","receipt","eggshells","medicine","tea bag","pet bottle"],
},
ja:{
  eyebrow:"韓国のごみ分別ヘルパー",
  introH1:"迷うごみも、<br><em>3秒で解決。</em>",
  introLead:"鶏の骨は生ごみ？保冷剤は？捨てたい物の名前を入れるだけで、韓国でどこに・どう捨てるかすぐ分かるよ。",
  howTitle:"使い方",
  step1:"<b>捨てたい物の名前を入れる</b><span>「カップ麺」「割れたお皿」のように普段の呼び方でOK。韓国語でも大丈夫。</span>",
  step2:"<b>どのごみ箱か確認</b><span>プラスチック、ビニール、生ごみ…ごみ箱ごとに色分けして表示するよ。</span>",
  step3:"<b>部品ごとに分けて捨てる</b><span>ふた・ラベル・本体を別々に捨てるときは一つずつ教えるよ。</span>",
  demoCap:"たとえば「透明ペットボトル」と入れると ↓",demoQuery:"透明ペットボトル",
  feat1:"<b>2,500+</b><span>分かる名前</span>",feat2:"<b>4言語</b><span>韓・英・日・中</span>",feat3:"<b>オフライン</b><span>ネットなしでOK</span>",
  start:"はじめる",introFoot:"韓国環境部の分別基準だよ。地域によって細かいルールは違うことがあるよ。",
  whatIsThis:"K-Binについて",appH1:"これ、どこに捨てる？",appLead:"迷うごみの名前を入れると、捨て方を教えるよ。",
  placeholder:"例：鶏の骨、保冷剤",qLabel:"捨てたい物の名前",find:"検索",installBtn:"ホーム画面に追加",closeHint:"閉じる",
  popular:"よく調べられている物",recent:"最近調べた物",clearAll:"すべて消す",
  emptyTitle:"ここに捨て方が出るよ",emptyLead:"左に物の名前を入れるか、よく調べられている物を押してみて。色の区別はこう。",
  foot:"韓国環境部・ソウル市の分別基準 · オフラインでも使える · 地域によってルールが違うことがあるよ",
  title:"K-Bin · これ、どこに捨てる？",
  srcMid:"たぶんこれ",srcGuess:"推測",safety:"⚠️ 安全注意 ",tip:"ポイント ",
  warnHead:"正確じゃないかも。",warnMid:x=>`「${x}」で探したよ。違ったらもっと詳しい名前を入れてね。`,warnGuess:"リストにない物なので名前から推測したよ。",
  warnTail:"不安なら区役所のサイトや管理事務所で確認してね。",noTr:"この品目の日本語案内はまだないので韓国語で表示しているよ。",
  share:"共有",notThis:"これじゃない",wrong:"情報が間違っている",again:"もう一度探す",sources:"出典を見る",
  altQ:"この中にある？",altNone:"似た物が見つからなかったよ。別の名前で入れてみて。",
  reportIntro:"何が違うか教えてね。確認して直すよ。",reportPh:"例：うちの区ではプラスチックで出します",
  rQuery:"検索語",rResult:"結果",rBody:"内容",rNone:"（なし）",rTitle:"[情報の誤り] ",
  sendGh:"GitHubで送る",copy:"内容をコピー",copied:"コピーしたよ",selected:"選択したのでコピーしてね",
  ghNote:"GitHubで送るにはGitHubアカウントが必要。なければ内容をコピーして作者に送ってね。",
  srcIntro:"この案内は下の資料（韓国語）をもとにまとめたよ。地域で違うことがあるので、不安なら区役所に聞いてね。",
  ambigTitle:x=>`どの「${x}」？`,ambigLead:"種類によって捨てる場所が違うよ。一つ選んでね。",
  notTrashTitle:x=>`「${x}」は捨てる物じゃないよ 🙂`,notTrashPet:"もしかしてこれを探してる？",notTrashLead:"捨てたい物の名前を入れてね。例：カップ麺、割れたお皿",
  petChips:["犬のフン","ペットシーツ","猫砂"],
  unknownTitle:x=>`「${x}」はまだ分からない`,unknownLead:"もっと一般的な名前で入れてみて。例：「プラスチック容器」「ガラスびん」「ビニール袋」。韓国語でもOK。",
  maybe:"もしかしてこれ？",unknownWarn:"それでも分からなければ、区役所や管理事務所に聞くのが一番確実だよ。",
  del:x=>x+"を消す",
  getApp:"アプリを入れる",iosHint:"ホーム画面に追加するとアプリのように使えるよ。下の共有ボタン →「ホーム画面に追加」を押してね。",androidHint:"ホーム画面に追加するとアプリのようにすぐ開けるよ。ネットなしでもOK。",
  macSafariHint:"上のメニューバーで ファイル →「Dockに追加」を押すとアプリのように入るよ。",chromeHint:"アドレスバー右のインストールアイコンを押すか、メニュー ⋮ →「アプリをインストール」を押してね。",inAppHint:"今は別のアプリの中で開いているよ。SafariかChromeで開くとインストールできるよ。",
  tab_search:"検索",tab_saved:"お気に入り",tab_local:"わが町",tab_settings:"設定",
  savedLead:"よく調べる物は結果の横の☆で保存してね。この端末にだけ保存されるよ。",savedEmpty:"まだ保存した物はないよ。結果で☆を押してみて。",
  favAdd:"お気に入りに追加",favDel:"お気に入りから外す",favAdded:"お気に入りに入れたよ ⭐",favRemoved:"お気に入りから外したよ",
  shareText:(n,b)=>`${n} → ${b}`,linkCopied:"リンクをコピーしたよ。貼り付けて送ってね。",
  localLead:"住んでいる区とごみを出す曜日を決めておくと、開くたびに今日何を出す日か教えるよ。",
  localGu:"住んでいる所",guNone:"選ばない",guOut:"ソウル以外",localDays:"出す曜日",
  localHow:"曜日と時間は同じ区でも町やマンションごとに違うよ。区役所のサイトや管理事務所の案内を見て決めてね。",
  localReset:"わが町の設定を消す",timePh:"時間（例：18時〜24時）",
  rows:{general:"一般ごみ",food:"生ごみ",recycle:"資源ごみ"},
  days:["月","火","水","木","金","土","日"],
  todayIs:d=>`今日（${d}）出すもの`,todayNot:(d,n,l)=>`今日（${d}）はお休み · 次は${n} ${l}`,and:"、",
  setLang:"言語",setTheme:"画面モード",themeAuto:"自動",themeLight:"ライト",themeDark:"ダーク",setSize:"文字の大きさ",sizeNormal:"ふつう",sizeLarge:"大きく",
  setData:"自分の記録",setDataLead:"すべてこの端末にだけ保存されているよ。消すと元に戻せないよ。",clearRecent:"最近の記録を消す",clearFavs:"お気に入りを消す",clearLocal:"町の設定を消す",
  tapAgain:"もう一度押すと消えるよ",cleared:"消したよ",setAbout:"情報",ver:v=>`K-Bin · バージョン ${v} · サーバーなし · 個人情報の収集なし`,
  updateReady:"新しいバージョンがあるよ",updateBtn:"更新",
  gu:"区",
  season:{winter:["段ボール箱","保冷剤","カイロ","みかんの皮"],spring:["傘","段ボール箱","マスク"],summer:["スイカの皮","アイスの棒","保冷剤"],fall:["段ボール箱","卵","傘"]},
  common:["鶏の骨","カップ麺","割れたガラス","モバイルバッテリー","牛乳パック","レシート","卵の殻","薬","ティーバッグ","ペットボトル"],
},
zh:{
  eyebrow:"韩国垃圾分类助手",
  introH1:"垃圾不会分？<br><em>3秒搞定。</em>",
  introLead:"鸡骨头是厨余垃圾吗？冰袋呢？输入要扔的东西，马上告诉你在韩国扔哪里、怎么扔。",
  howTitle:"怎么用",
  step1:"<b>输入要扔的东西</b><span>像「杯面」「碎盘子」这样平时怎么叫就怎么写。输韩语也可以。</span>",
  step2:"<b>看扔进哪个回收箱</b><span>塑料、塑料膜、厨余……每种回收箱都有自己的颜色。</span>",
  step3:"<b>按部件分开扔</b><span>盖子、标签、瓶身要分开扔的话，会一个一个告诉你。</span>",
  demoCap:"比如输入「透明塑料瓶」↓",demoQuery:"透明塑料瓶",
  feat1:"<b>2,500+</b><span>能识别的名称</span>",feat2:"<b>4种语言</b><span>韩・英・日・中</span>",feat3:"<b>离线可用</b><span>没网也能用</span>",
  start:"开始",introFoot:"依据韩国环境部分类标准。各地细则可能不同。",
  whatIsThis:"关于 K-Bin",appH1:"这个扔哪里？",appLead:"输入搞不清的垃圾，告诉你怎么扔。",
  placeholder:"例：鸡骨头、冰袋",qLabel:"要扔的东西",find:"搜索",installBtn:"添加到主屏幕",closeHint:"关闭",
  popular:"大家常查",recent:"最近查过",clearAll:"全部删除",
  emptyTitle:"扔法会显示在这里",emptyLead:"在左边输入名称，或点一下大家常查的。颜色是这样区分的。",
  foot:"韩国环境部・首尔市分类标准 · 离线可用 · 各地细则可能不同",
  title:"K-Bin · 这个扔哪里？",
  srcMid:"大概是这个",srcGuess:"推测",safety:"⚠️ 安全提醒 ",tip:"小贴士 ",
  warnHead:"可能不准确。",warnMid:x=>`按「${x}」找到的。不是的话请写得更具体一点。`,warnGuess:"这个东西不在列表里，是根据名字推测的。",
  warnTail:"不确定的话请看区厅网站或问物业管理处。",noTr:"这个物品还没有中文说明，先用韩语显示。",
  share:"分享",notThis:"不是这个",wrong:"信息有误",again:"再查一次",sources:"查看出处",
  altQ:"是这里面的吗？",altNone:"没找到相似的，换个名字试试。",
  reportIntro:"告诉我们哪里不对，我们会核实修改。",reportPh:"例：我们区这个按塑料回收",
  rQuery:"搜索词",rResult:"结果",rBody:"内容",rNone:"（未填写）",rTitle:"[信息错误] ",
  sendGh:"通过 GitHub 发送",copy:"复制内容",copied:"已复制",selected:"已选中，请复制",
  ghNote:"通过 GitHub 发送需要 GitHub 账号。没有的话请复制内容发给作者。",
  srcIntro:"本说明根据以下资料（韩语）整理。各地可能不同，不确定的话请问区厅。",
  ambigTitle:x=>`哪种「${x}」？`,ambigLead:"种类不同扔法也不同，请选一个。",
  notTrashTitle:x=>`「${x}」不是用来扔的 🙂`,notTrashPet:"你是在找这些吗？",notTrashLead:"请输入要扔的东西。例：杯面、碎盘子",
  petChips:["狗屎","宠物尿垫","猫砂"],
  unknownTitle:x=>`还不认识「${x}」`,unknownLead:"换个更常用的名字试试。例：「塑料容器」「玻璃瓶」「塑料袋」。也可以输入韩语。",
  maybe:"是这个吗？",unknownWarn:"还是不知道的话，问区厅或物业管理处最准确。",
  del:x=>"删除"+x,
  getApp:"安装应用",iosHint:"添加到主屏幕就能像应用一样用。点下方分享按钮 →「添加到主屏幕」。",androidHint:"添加到主屏幕就能像应用一样打开，没网也能用。",
  macSafariHint:"在顶部菜单栏选 文件 →「添加到程序坞」，就能像应用一样安装。",chromeHint:"点地址栏右边的安装图标，或打开菜单 ⋮ →「安装应用」。",inAppHint:"现在是在其他应用里打开的。用 Safari 或 Chrome 打开才能安装。",
  tab_search:"搜索",tab_saved:"收藏",tab_local:"我的社区",tab_settings:"设置",
  savedLead:"常查的东西点结果旁的☆收藏起来。只保存在这台设备上。",savedEmpty:"还没有收藏。在结果里点☆试试。",
  favAdd:"收藏",favDel:"取消收藏",favAdded:"已收藏 ⭐",favRemoved:"已取消收藏",
  shareText:(n,b)=>`${n} → ${b}`,linkCopied:"链接已复制，粘贴发送即可。",
  localLead:"设好你住的区和倒垃圾的日子，每次打开都会告诉你今天该扔什么。",
  localGu:"居住地",guNone:"不设置",guOut:"首尔以外",localDays:"投放日",
  localHow:"同一个区里，不同洞和公寓的日子和时间也不一样。请看区厅网站或物业通知来设置。",
  localReset:"删除社区设置",timePh:"时间（例：晚上6点～12点）",
  rows:{general:"一般垃圾",food:"厨余垃圾",recycle:"可回收物"},
  days:["周一","周二","周三","周四","周五","周六","周日"],
  todayIs:d=>`今天（${d}）要扔`,todayNot:(d,n,l)=>`今天（${d}）不扔 · 下次：${n} ${l}`,and:"、",
  setLang:"语言",setTheme:"显示模式",themeAuto:"自动",themeLight:"浅色",themeDark:"深色",setSize:"字体大小",sizeNormal:"标准",sizeLarge:"大",
  setData:"我的记录",setDataLead:"全部只保存在这台设备上。删除后无法恢复。",clearRecent:"删除最近记录",clearFavs:"删除收藏",clearLocal:"删除社区设置",
  tapAgain:"再点一次就删除",cleared:"已删除",setAbout:"关于",ver:v=>`K-Bin · 版本 ${v} · 无服务器 · 不收集个人信息`,
  updateReady:"有新版本了",updateBtn:"更新",
  gu:"区",
  season:{winter:["快递纸箱","冰袋","暖宝宝","橘子皮"],spring:["雨伞","快递纸箱","口罩"],summer:["西瓜皮","冰棍棍","冰袋"],fall:["快递纸箱","鸡蛋","雨伞"]},
  common:["鸡骨头","杯面","碎玻璃","充电宝","牛奶盒","收据","鸡蛋壳","药","茶包","塑料瓶"],
}};
const t=k=>T[LANG][k]!==undefined?T[LANG][k]:T.en[k]!==undefined?T.en[k]:T.ko[k];
const BIN_L={
  en:{"플라스틱":"Plastic","비닐":"Plastic film","종이":"Paper","종이팩":"Paper cartons","캔·고철":"Cans & metal","유리병":"Glass bottles","음식물":"Food waste","일반쓰레기":"General waste bag","대형·특수":"Special / bulky","싱크대":"Sink (drain)"},
  ja:{"플라스틱":"プラスチック","비닐":"ビニール","종이":"紙","종이팩":"紙パック","캔·고철":"缶・金属","유리병":"ガラスびん","음식물":"生ごみ","일반쓰레기":"一般ごみ（指定袋）","대형·특수":"特殊・粗大ごみ","싱크대":"流し（排水口）"},
  zh:{"플라스틱":"塑料","비닐":"塑料膜","종이":"纸类","종이팩":"纸盒","캔·고철":"易拉罐・金属","유리병":"玻璃瓶","음식물":"厨余垃圾","일반쓰레기":"一般垃圾（计量袋）","대형·특수":"特殊・大件垃圾","싱크대":"水槽（下水道）"}};
const binShort=b=>LANG!=="ko"&&BIN_L[LANG][b]||b;
const binName=b=>LANG!=="ko"&&BIN_L[LANG][b]?`${BIN_L[LANG][b]} (${b})`:b;
const examples=()=>{const m=new Date().getMonth()+1;const s=m>=11||m<=2?"winter":m<=5?"spring":m<=8?"summer":"fall";return[...new Set([...t("season")[s],...t("common")])].slice(0,6)};

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], out=$("#out"), q=$("#q");
const reduced=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
let lastQuery="";
const BY=new Map(DB.map(d=>[d.item,d]));
const nameOf=x=>{const d=BY.get(x);return LANG!=="ko"&&d&&d[LANG]&&d[LANG].name||x};
const sugg=x=>[...new Set(suggest(x).map(nameOf))];
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}

/* ---------- 결과를 지금 언어로 ---------- */
function loc(r){
  if(LANG==="ko") return {item:r.item,parts:r.parts,tip:r.tip};
  if(r.raw) return {item:r.item,parts:r.parts.map(p=>({...p,steps:LANG==="en"&&p.enSteps||p.steps})),tip:"",noTr:LANG!=="en"};
  const base=r.src||r, e=base[LANG];
  if(!e) return {item:r.item,parts:r.parts,tip:r.tip,noTr:true};
  const parts=r.parts.map(p=>{const i=base.parts.indexOf(p),ep=e.parts[i]||{};return {bin:p.bin,name:ep.name||p.name,steps:ep.steps||p.steps}});
  let item=e.name;
  if(r.focus==="part") item=`${e.name} · ${parts[0].name}`;
  else if(r.focus==="empty") item=parts.length===1&&parts[0].name?parts[0].name:LANG==="en"?"Empty "+e.name.toLowerCase():LANG==="ja"?"空の"+e.name:"空的"+e.name;
  return {item,parts,tip:r.focus?"":e.tip};
}

/* ---------- 알림 (아래에 잠깐) ---------- */
let toastTimer;
function toast(text,btn,fn,ms=2800){
  const b=$("#toast"),k=$("#toastBtn");clearTimeout(toastTimer);
  $("#toastText").textContent=text;k.hidden=!btn;if(btn){k.textContent=btn;k.onclick=()=>{b.hidden=true;fn&&fn()}}
  b.hidden=true;void b.offsetWidth;b.hidden=false;
  if(ms)toastTimer=setTimeout(()=>b.hidden=true,ms);
}

/* ---------- 최근 검색 ---------- */
const loadRecent=()=>store.get("recent",[]);
function saveRecent(name){store.set("recent",[name,...loadRecent().filter(x=>x!==name)].slice(0,6));drawRecent()}
function drawRecent(){
  const list=loadRecent(), box=$("#recent"); box.innerHTML="";
  $("#recentBox").hidden=!list.length;
  list.forEach((x,i)=>{const c=chip(nameOf(x),i);c.classList.add("rec");const del=el("span","x","×");del.setAttribute("role","button");del.setAttribute("aria-label",t("del")(x));del.tabIndex=0;
    const rm=e=>{e.stopPropagation();store.set("recent",loadRecent().filter(y=>y!==x));drawRecent()};
    del.onclick=rm;del.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();rm(e)}};c.append(del);box.append(c)});
}
function chip(x,i=0){const c=document.createElement("button");c.type="button";c.className="chip";c.textContent=x;c.style.setProperty("--i",i);c.onclick=()=>{q.value=x;if(tabNow!=="search")go("app");ask()};return c}

/* ---------- 즐겨찾기 ---------- */
const loadFavs=()=>store.get("favs",[]);
const isFav=k=>loadFavs().some(f=>f.k===k);
function toggleFav(k){
  const list=loadFavs();
  if(list.some(f=>f.k===k)){store.set("favs",list.filter(f=>f.k!==k));toast(t("favRemoved"));return false}
  store.set("favs",[{k},...list].slice(0,60));toast(t("favAdded"));return true;
}
function drawFavs(){
  const list=loadFavs(), box=$("#favs"); box.innerHTML="";
  $("#favEmpty").hidden=!!list.length;
  list.forEach((f,i)=>{
    const d=BY.get(f.k); if(!d) return;
    const b=el("button","fav");b.type="button";b.style.setProperty("--i",i);
    const txt=el("span","ftext");txt.append(el("b",null,nameOf(f.k)));
    const bins=el("span","fbins");[...new Set(d.parts.map(p=>p.bin))].forEach(x=>{const s=el("span",null,binShort(x));s.style.setProperty("--c",`var(${BINS[x]||"--general"})`);bins.append(s)});
    txt.append(bins);
    const del=el("span","fdel","×");del.setAttribute("role","button");del.setAttribute("aria-label",t("favDel"));
    del.onclick=e=>{e.stopPropagation();b.classList.add("out");setTimeout(()=>{store.set("favs",loadFavs().filter(x=>x.k!==f.k));drawFavs()},reduced()?0:260)};
    b.append(txt,del);
    b.onclick=()=>{q.value=nameOf(f.k);go("app");ask()};
    box.append(b);
  });
}

/* ---------- 결과 아래: 공유 / 아니에요 / 잘못됐어요 / 다시 / 출처 ---------- */
const REPO="https://github.com/sugeo-app/sugeo-app.github.io/issues/new";
const SRC_L=(ko,en,ja,zh,u)=>({ko,en,ja:ja||en,zh:zh||en,u});
const GENERAL_SRC=[SRC_L("서울시 「헷갈리는 분리배출 기준」(2025)","Seoul Metropolitan Government: confusing recycling rules (2025, Korean)","ソウル市「迷いやすい分別基準」(2025・韓国語)","首尔市《易混淆的分类标准》(2025，韩语)","https://news.seoul.go.kr/env/archives/564022"),SRC_L("환경부 생활폐기물 분리배출 누리집","Ministry of Environment household waste guide (Korean)","環境部 生活ごみ分別サイト(韓国語)","环境部生活垃圾分类网站(韩语)","https://www.wasteguide.or.kr")];
const BRIEF=SRC_L("대한민국 정책브리핑: 부탄가스 안전 안내","Korea.kr policy briefing: butane gas safety (Korean)","政策ブリーフィング：カセットボンベの安全(韓国語)","政策简报：丁烷气罐安全(韩语)","https://www.korea.kr/news/policyNewsView.do?newsId=148923719");
const MED=SRC_L("서울시: 폐의약품 올바른 배출 방법","Seoul: how to dispose of medicine (Korean)","ソウル市：薬の正しい捨て方(韓国語)","首尔市：废药品正确处理方法(韩语)","https://news.seoul.go.kr/env/archives/564807");
const ITEM_SRC={
  "부탄가스·스프레이":[BRIEF,SRC_L("서울시: 부탄가스 배출 방법(소방청 안내)","Seoul: butane gas disposal, citing the National Fire Agency (Korean)","","","https://news.seoul.go.kr/env/archives/558471")],
  "가스 용기":[BRIEF],"남은 약":[MED],"남은 영양제":[MED],
  "LED 조명":[SRC_L("LED등 재활용 의무화 관련 기사(2021)","News: LED lights become mandatory recycling items (2021, Korean)","","","https://www.hapt.co.kr/news/articleView.html?idxno=151712")],
};
const shareURL=x=>location.origin+location.pathname+"#q="+encodeURIComponent(x);
async function share(name,bins,query){
  const url=shareURL(query||name), text=t("shareText")(name,bins);
  if(navigator.share){try{await navigator.share({title:"K-Bin",text,url});return}catch(e){if(e&&e.name==="AbortError")return}}
  try{await navigator.clipboard.writeText(`${text}\n${url}`);toast(t("linkCopied"))}catch{toast(url,null,null,8000)}
}
function actions(r,shown,query){
  const box=el("div","actbox"), row=el("div","actions"), panel=el("div","panel");panel.hidden=true;
  const btn=(label,f,cls)=>{const b=el("button","link"+(cls?" "+cls:""),label);b.type="button";b.onclick=f;row.append(b);return b};
  const open=fill=>{panel.innerHTML="";fill(panel);panel.hidden=true;void panel.offsetWidth;panel.hidden=false};
  const base=(r.src||r).item;
  btn("↗ "+t("share"),()=>share(shown.item,[...new Set(shown.parts.map(p=>binShort(p.bin)))].join(" + "),query),"share");
  btn(t("notThis"),()=>open(p=>{
    const alt=sugg(query||r.item).filter(x=>x!==shown.item&&x!==r.item);
    p.append(el("p",null,alt.length?t("altQ"):t("altNone")));
    if(alt.length){const c=el("div","chips");alt.forEach((x,i)=>c.append(chip(x,i)));p.append(c)}
  }));
  btn(t("wrong"),()=>open(p=>{
    p.append(el("p",null,t("reportIntro")));
    const ta=el("textarea");ta.id="reportText";ta.placeholder=t("reportPh");p.append(ta);
    const row2=el("div","row");
    const make=()=>`${t("rQuery")}: ${query||"-"}\n${t("rResult")}: ${shown.item} / ${base} (${[...new Set((r.parts||[]).map(x=>x.bin))].join(", ")})\n${t("rBody")}: ${ta.value.trim()||t("rNone")}\nlang: ${LANG}`;
    const a=el("a","btn2",t("sendGh"));a.target="_blank";a.rel="noopener";
    const upd=()=>{a.href=REPO+"?title="+encodeURIComponent(t("rTitle")+base)+"&body="+encodeURIComponent(make())};upd();ta.oninput=upd;
    const cp=el("button","btn2 ghost",t("copy"));cp.type="button";
    cp.onclick=async()=>{try{await navigator.clipboard.writeText(make());cp.textContent=t("copied")}catch{ta.value=make();ta.select();cp.textContent=t("selected")}};
    row2.append(a,cp);p.append(row2);
    p.append(el("p","foot",t("ghNote")));
  }));
  btn(t("again"),()=>{q.value="";out.innerHTML="";lastQuery="";q.focus();window.scrollTo({top:0,behavior:reduced()?"auto":"smooth"})});
  btn(t("sources"),()=>open(p=>{
    p.append(el("p",null,t("srcIntro")));
    const ul=el("ul");[...(ITEM_SRC[base]||[]),...GENERAL_SRC].forEach(s=>{const li=el("li"),a=el("a",null,s[LANG]||s.en);a.href=s.u;a.target="_blank";a.rel="noopener";li.append(a);ul.append(li)});p.append(ul);
  }));
  box.append(row,panel);
  return box;
}

// 안전 품목: 결과 위에 경고 (공식 안내의 요지만)
const SAFETY=(()=>{
  const S=(ko,en,ja,zh)=>({ko,en,ja,zh});
  const gas=S("구멍을 뚫지 마. 남은 가스 때문에 폭발·중독 사고가 날 수 있어.","Don't puncture it. Leftover gas can cause explosions and poisoning.","穴を開けないで。残ったガスで爆発や中毒の事故が起きることがあるよ。","不要扎孔。残留的气体可能引起爆炸和中毒。");
  const bat=S("종량제 봉투에 넣으면 수거차·선별장에서 불이 날 수 있어. 꼭 전용 수거함에 넣어.","In a general waste bag it can start fires in garbage trucks and sorting plants. Always use the special bin.","一般ごみに入れると収集車や選別場で火事になることがあるよ。必ず専用の回収箱へ。","放进一般垃圾可能在垃圾车或分拣场起火。一定要放进专用回收箱。");
  const med=S("변기나 하수구에 버리지 마. 물이 오염돼.","Don't flush it or pour it down the drain. It pollutes water.","トイレや排水口に捨てないで。水が汚れるよ。","不要冲进马桶或倒进下水道，会污染水源。");
  const sharp=S("신문지로 단단히 싸고 겉에 표시해 줘. 수거하는 사람이 다칠 수 있어.","Wrap it well in newspaper and label it. Collectors can get hurt.","新聞紙でしっかり包んで外に書いてね。回収する人がけがをすることがあるよ。","用报纸包好并在外面写明，回收人员可能会受伤。");
  return {"부탄가스·스프레이":gas,"가스 용기":gas,"건전지":bat,"보조배터리":bat,"단추형 전지":bat,"전자담배":bat,"무선 이어폰·헤드셋":bat,
    "남은 약":med,"안약·연고":med,
    "주사기·바늘":S("바늘은 뚜껑을 씌워 단단한 통에 모아. 그냥 버리면 수거하는 사람이 찔릴 수 있어.","Cap needles and collect them in a hard container. Loose needles can stab collectors.","針はキャップをして硬い容器に集めてね。そのまま捨てると回収する人に刺さるよ。","针头盖上针帽放进硬容器。直接扔可能扎伤回收人员。"),
    "형광등":S("수은이 들어 있어. 깨지지 않게 전용 수거함에 넣어.","It contains mercury. Keep it unbroken and use the special bin.","水銀が入っているよ。割れないように専用の回収箱へ。","含有汞。不要打碎，放进专用回收箱。"),
    "폐식용유":S("하수구에 부으면 배관이 막히고 물이 오염돼.","Pouring it down the drain clogs pipes and pollutes water.","排水口に流すと配管が詰まって水が汚れるよ。","倒进下水道会堵塞管道、污染水源。"),
    "소화기":S("압력이 남아 있어서 종량제 봉투에 넣으면 위험해.","It's still under pressure, so a general waste bag is dangerous.","圧力が残っているので一般ごみに入れると危険だよ。","里面还有压力，放进一般垃圾很危险。"),
    "페인트·화학약품":S("하수구에 버리지 마. 많이 남았으면 구청에 물어봐.","Don't pour it down the drain. If there's a lot left, ask your district office.","排水口に流さないで。たくさん残っていたら区役所に聞いてね。","不要倒进下水道。剩很多的话问区厅。"),
    "깨진 유리·유리컵":sharp,"깨진 유리병":sharp,"가위·칼":sharp,
    "기름통·말통":S("하수구나 땅에 절대 버리지 마. 불이 붙기 쉬워.","Never pour it down drains or on the ground. It catches fire easily.","排水口や地面に絶対に捨てないで。火がつきやすいよ。","千万不要倒进下水道或地上，很容易着火。"),
    "숯·번개탄":S("불씨가 완전히 꺼졌는지 꼭 확인해. 봉투 안에서 불이 날 수 있어.","Make sure it's completely out. Hidden embers can start a fire in the bag.","火種が完全に消えたか必ず確認してね。袋の中で火事になることがあるよ。","一定确认火星完全熄灭，否则可能在袋子里起火。")};
})();
// 구마다 다른 것 (확인된 것만)
const GU_NOTES={"금천구":{"된장·고추장 같은 장류":{ko:"금천구는 장류를 일반쓰레기로 받아.",en:"Geumcheon-gu takes the paste itself as general waste.",ja:"衿川区では味噌類そのものは一般ごみで出すよ。",zh:"衿川区把酱类本身按一般垃圾收。"}}};
const SRC={mid:["srcMid","--pack"],guess:["srcGuess","--warn"]};

function render(r,src,query,o=out){
  o.innerHTML="";
  const v0=loc(r), parts=Array.isArray(v0.parts)?v0.parts:[];
  const top=el("div","top");
  top.append(el("p","item",v0.item||"?"));
  const bins=new Set(parts.map(p=>p.bin));
  if(SRC[src]){const [key,color]=SRC[src];
    const s=el("span","src");const dot=el("i");dot.style.setProperty("--c",`var(${color})`);s.append(dot,document.createTextNode(t(key)));top.append(s);}
  const key=!r.raw&&(r.src||r).item;
  if(o===out&&src!=="example"&&key&&BY.has(key)){
    const st=el("button","star",isFav(key)?"★":"☆");st.type="button";st.setAttribute("aria-pressed",isFav(key));st.setAttribute("aria-label",t(isFav(key)?"favDel":"favAdd"));
    st.onclick=()=>{const on=toggleFav(key);st.textContent=on?"★":"☆";st.setAttribute("aria-pressed",on);st.setAttribute("aria-label",t(on?"favDel":"favAdd"));st.classList.remove("pop");void st.offsetWidth;st.classList.add("pop");drawFavs()};
    top.append(st);
  }
  o.append(top);
  if(v0.noTr&&t("noTr")) o.append(el("p","noen",t("noTr")));
  const v=el("p","verdict");v.append(el("span","arrow","→"));
  [...bins].forEach((b,i)=>{if(i)v.append(el("span","plus","+"));const s=el("span","v",binName(b||"일반쓰레기"));s.style.setProperty("--c",`var(${BINS[b]||"--general"})`);v.append(s)});
  o.append(v);
  const warn=SAFETY[(r.src||r).item]; if(warn&&src!=="example"){const a=el("p","alert");a.append(el("b",null,t("safety")),document.createTextNode(warn[LANG]||warn.en));o.append(a)}
  const gu=store.get("local",{}).gu, gn=gu&&GU_NOTES[gu]&&GU_NOTES[gu][(r.src||r).item];
  if(gn&&src!=="example"){const a=el("p","tip");a.append(el("b",null,"📍 "+gu+" "),document.createTextNode(gn[LANG]||gn.en));o.append(a)}
  if(src==="mid"||src==="guess"){const w=el("p","warn");
    const note=LANG==="ko"?r.note:r.noteEn;
    w.append(el("b",null,t("warnHead")),document.createTextNode((note?note+" ":src==="mid"?t("warnMid")(v0.item):t("warnGuess"))+t("warnTail")));o.append(w)}
  const list=el("div","parts");
  parts.forEach(p=>{
    const c=`var(${BINS[p.bin]||"--general"})`;
    const row=el("div","part");
    const d=el("span","dot"); d.style.setProperty("--c",c);
    const ph=el("div","ph");
    if(parts.length>1&&p.name) ph.append(el("span","pname",p.name));
    if(parts.length>1){const b=el("span","bin",binName(p.bin||"일반쓰레기")); b.style.setProperty("--c",c); ph.append(b);}
    const ol=el("ol"); (p.steps||[]).forEach(x=>ol.append(el("li",null,x)));
    if(parts.length>1) row.append(d,ph,ol); else {row.classList.add("solo");row.append(ol);} list.append(row);
  });
  o.append(list);
  if(v0.tip){const tp=el("p","tip");tp.append(el("b",null,t("tip")),document.createTextNode(v0.tip));o.append(tp)}
  if(o===out&&src!=="example") o.append(actions(r,v0,query));
  if(o===out) animateIn(o);
  return v0;
}
function animateIn(o){[...o.children].forEach((c,i)=>c.style.setProperty("--i",i));o.classList.remove("show");void o.offsetWidth;o.classList.add("show")}

/* ---------- 검색 ---------- */
let firstTouch=true;
q.addEventListener("focus",()=>{if(firstTouch){q.select();firstTouch=false}});
function ask(keepScroll){
  const item=q.value.trim();
  if(!item){q.focus();return}
  lastQuery=item;
  if(!keepScroll&&matchMedia("(pointer:coarse)").matches) q.blur();
  const r=miniAI(item), done=()=>{if(!keepScroll)show()};
  if(r&&r.egg){out.innerHTML="";const g=LANG!=="ko"&&(r.egg[LANG]||r.egg.en)?{...r.egg,...(r.egg[LANG]||r.egg.en)}:r.egg;const b=el("div","egg");b.append(el("span","egg-e a-"+(g.a||"holy"),g.e),el("p","item",g.t),el("p","lead",g.d));
    if(g.chips){const c=el("div","chips");g.chips.forEach((x,i)=>c.append(chip(x,i)));b.append(c)}out.append(b);animateIn(out);done();return}
  if(r&&r.notTrash){notTrash(r);done();return}
  if(r&&r.ambig){ambig(r);done();return}
  if(r&&r.conf!=="guess"){render(r,r.conf,item);saveRecent(!r.raw&&(r.src||r).item||item);done();return}
  if(r){render(r,"guess",item);done();return}
  unknown(item);
}
function ambig(r){
  out.innerHTML="";
  out.append(el("p","item",t("ambigTitle")(r.item)));
  out.append(el("p","lead",t("ambigLead")));
  const c=el("div","chips");[...new Set(r.options.map(nameOf))].forEach((x,i)=>c.append(chip(x,i)));out.append(c);animateIn(out);
}
function notTrash(r){
  out.innerHTML="";
  out.append(el("p","item",t("notTrashTitle")(r.item)));
  out.append(el("p","lead",r.pet?t("notTrashPet"):t("notTrashLead")));
  if(r.pet){const c=el("div","chips");t("petChips").forEach((x,i)=>c.append(chip(x,i)));out.append(c)}
  animateIn(out);
}
function show(){const b=out.getBoundingClientRect();if(b.top<0||b.top>innerHeight*.6)out.scrollIntoView({behavior:reduced()?"auto":"smooth",block:"start"})}
function unknown(item){
  out.innerHTML="";
  out.append(el("p","item",t("unknownTitle")(item)));
  out.append(el("p","lead",t("unknownLead")));
  const sg=sugg(item);
  if(sg.length){out.append(el("p","label",t("maybe")));const c=el("div","chips");sg.forEach((x,i)=>c.append(chip(x,i)));out.append(c)}
  out.append(el("p","warn",t("unknownWarn")));
  animateIn(out);show();
}
$("#f").addEventListener("submit",e=>{e.preventDefault();ask()});
$("#clearRecent").onclick=()=>{store.del("recent");drawRecent()};

/* ---------- 우리 동네 ---------- */
const GU=[["종로구","Jongno"],["중구","Jung"],["용산구","Yongsan"],["성동구","Seongdong"],["광진구","Gwangjin"],["동대문구","Dongdaemun"],["중랑구","Jungnang"],["성북구","Seongbuk"],["강북구","Gangbuk"],["도봉구","Dobong"],["노원구","Nowon"],["은평구","Eunpyeong"],["서대문구","Seodaemun"],["마포구","Mapo"],["양천구","Yangcheon"],["강서구","Gangseo"],["구로구","Guro"],["금천구","Geumcheon"],["영등포구","Yeongdeungpo"],["동작구","Dongjak"],["관악구","Gwanak"],["서초구","Seocho"],["강남구","Gangnam"],["송파구","Songpa"],["강동구","Gangdong"]];
const ROWS=[["general","--general"],["food","--food"],["recycle","--plastic"]];
const loadLocal=()=>store.get("local",{gu:"",days:{},time:{}});
function saveLocal(L){store.set("local",L);drawToday()}
function drawLocal(){
  const L=loadLocal(), sel=$("#gu"); sel.innerHTML="";
  const opt=(v,txt)=>{const o=el("option",null,txt);o.value=v;sel.append(o)};
  opt("",t("guNone"));GU.forEach(([k,r])=>opt(k,LANG==="ko"?k:`${k} · ${r}${LANG==="en"?"-gu":t("gu")}`));opt("out",t("guOut"));
  sel.value=L.gu||"";
  sel.onchange=()=>{const x=loadLocal();x.gu=sel.value;saveLocal(x);drawGuNote()};
  drawGuNote();
  const box=$("#sched");box.innerHTML="";
  ROWS.forEach(([k,c])=>{
    const r=el("div","srow");r.style.setProperty("--c",`var(${c})`);
    const h=el("div","srow-h");h.append(el("i"),document.createTextNode(t("rows")[k]));r.append(h);
    const ds=el("div","days");
    t("days").forEach((d,i)=>{const b=el("button",null,d);b.type="button";const on=(L.days[k]||[]).includes(i);b.setAttribute("aria-pressed",on);
      b.onclick=()=>{const x=loadLocal();x.days=x.days||{};const a=new Set(x.days[k]||[]);a.has(i)?a.delete(i):a.add(i);x.days[k]=[...a].sort();b.setAttribute("aria-pressed",a.has(i));saveLocal(x)};ds.append(b)});
    r.append(ds);
    const tm=el("input");tm.type="text";tm.maxLength=40;tm.placeholder=t("timePh");tm.value=(L.time||{})[k]||"";tm.setAttribute("aria-label",t("rows")[k]+" "+t("timePh"));
    tm.onchange=()=>{const x=loadLocal();x.time=x.time||{};x.time[k]=tm.value.trim();saveLocal(x)};
    r.append(tm);box.append(r);
  });
}
function drawGuNote(){
  const gu=loadLocal().gu, n=$("#guNote"), notes=gu&&GU_NOTES[gu];
  n.hidden=!notes; if(!notes) return;
  n.textContent=Object.entries(notes).map(([k,v])=>`📍 ${nameOf(k)}: ${v[LANG]||v.en}`).join("\n");
}
function drawToday(){
  const L=loadLocal(), box=$("#today"), d=(new Date().getDay()+6)%7, names=t("days");
  const on=i=>ROWS.filter(([k])=>(L.days&&L.days[k]||[]).includes(i));
  const any=ROWS.some(([k])=>(L.days&&L.days[k]||[]).length);
  box.hidden=!any||tabNow!=="search"; if(!any) return;
  box.innerHTML="";
  const today=on(d), lbl=rs=>rs.map(([k])=>t("rows")[k]).join(t("and"));
  const pill=rs=>{const w=el("span","td-bins");rs.forEach(([k,c])=>{const s=el("span",null,t("rows")[k]+((L.time||{})[k]?" · "+L.time[k]:""));s.style.setProperty("--c",`var(${c})`);w.append(s)});return w};
  const p=el("p"), wrap=el("div","td-main");
  if(today.length){p.textContent=t("todayIs")(names[d]);wrap.append(p,pill(today))}
  else{let n=1;while(n<7&&!on((d+n)%7).length)n++;p.textContent=t("todayNot")(names[d],names[(d+n)%7],lbl(on((d+n)%7)));wrap.append(p)}
  box.append(el("span","td-day",names[d]),wrap);
  box.onclick=()=>go("local");box.style.cursor="pointer";
}
$("#localReset").onclick=()=>{store.del("local");drawLocal();drawToday();toast(t("cleared"))};

/* ---------- 설정 ---------- */
function setSeg(id,v){$$(`#${id} button`).forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===v))}
function applyTheme(){const v=store.raw("theme")||"auto";if(v==="auto")delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=v;setSeg("segTheme",v);
  const c=v==="dark"?"#141a17":v==="light"?"#f3f5f1":null;$$('meta[name="theme-color"]').forEach(m=>{if(!m.dataset.orig)m.dataset.orig=m.content;m.content=c||m.dataset.orig})}
function applySize(){const v=store.raw("size")||"normal";if(v==="large")document.documentElement.dataset.size="large";else delete document.documentElement.dataset.size;setSeg("segSize",v)}
$$("#segTheme button").forEach(b=>b.onclick=()=>{store.put("theme",b.dataset.v);applyTheme()});
$$("#segSize button").forEach(b=>b.onclick=()=>{store.put("size",b.dataset.v);applySize();moveInd(false)});
$$("#segLang button").forEach(b=>b.onclick=()=>setLang(b.dataset.v));
$$("[data-lang-select]").forEach(s=>s.onchange=()=>setLang(s.value));
$$("[data-clear]").forEach(b=>b.onclick=()=>{
  if(b.dataset.arm!=="1"){b.dataset.arm="1";b.textContent=t("tapAgain");b.classList.add("armed");clearTimeout(b._t);b._t=setTimeout(()=>{b.dataset.arm="";b.textContent=t(b.dataset.i18n);b.classList.remove("armed")},3000);return}
  clearTimeout(b._t);b.dataset.arm="";b.classList.remove("armed");b.textContent=t(b.dataset.i18n);
  const k=b.dataset.clear;store.del(k);if(k==="recent")drawRecent();if(k==="favs")drawFavs();if(k==="local"){drawLocal();drawToday()}
  toast(t("cleared"));
});
$("#openIntro").onclick=()=>go("intro");
$("#toIntro").onclick=()=>go("intro");
$("#ver").textContent=t("ver")("{{BUILT}}");

/* ---------- 언어 바꾸기 ---------- */
function setLang(v){
  if(!LANGS.includes(v)||v===LANG)return;
  LANG=v;store.put("lang",v);
  swap(()=>{applyLang();if(lastQuery&&out.childElementCount){q.value=lastQuery;ask(true)}});
}
function applyLang(){
  document.documentElement.lang=LANG==="zh"?"zh-Hans":LANG;
  document.title=t("title");
  $$("[data-i18n]").forEach(e=>{const v=t(e.dataset.i18n);if(typeof v==="string")e.textContent=v});
  $$("[data-i18n-html]").forEach(e=>{e.innerHTML=t(e.dataset.i18nHtml)});
  $$("[data-i18n-ph]").forEach(e=>{e.placeholder=t(e.dataset.i18nPh)});
  $$("[data-i18n-aria]").forEach(e=>{e.setAttribute("aria-label",t(e.dataset.i18nAria))});
  $$("[data-lang-select]").forEach(s=>s.value=LANG);setSeg("segLang",LANG);
  $("#tabs").setAttribute("aria-label",t("tab_settings")==="설정"?"메뉴":"Menu");
  const chips=$("#chips");chips.innerHTML="";examples().forEach((x,i)=>chips.append(chip(x,i)));
  const lg=$("#legend");lg.innerHTML="";Object.entries(BINS).forEach(([n,v])=>{const li=el("li"),i=el("i");i.style.setProperty("--c",`var(${v})`);li.append(i,document.createTextNode(binShort(n)));lg.append(li)});
  render(miniAI(t("demoQuery")),"example","",$("#demo"));
  $("#ver").textContent=t("ver")("{{BUILT}}");
  drawRecent();drawFavs();drawLocal();drawToday();installText();moveInd(false);
}

/* ---------- 화면 전환: 소개 ↔ 앱, 탭 ---------- */
const TABS=["search","saved","local","settings"];
let tabNow="search",booted=false;
const standalone=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
function swap(fn){
  if(booted&&document.startViewTransition&&!reduced()&&document.visibilityState==="visible"){try{const vt=document.startViewTransition(fn);vt.ready.catch(()=>{});vt.finished.catch(()=>{});vt.updateCallbackDone.catch(()=>{});return}catch{}}
  fn();
}
function moveInd(anim=true){
  const nav=$("#tabs"),ind=nav.querySelector(".tabind"),b=nav.querySelector('[aria-current="page"]');if(!b||!nav.offsetParent&&getComputedStyle(nav).position!=="fixed")return;
  if(!anim)ind.style.transition="none";
  ind.style.width=b.offsetWidth+"px";ind.style.transform=`translateX(${b.offsetLeft}px)`;
  if(!anim){void ind.offsetWidth;ind.style.transition=""}
}
function view(name,tab){
  const app=name==="app";
  $("#intro").hidden=app;$("#app").hidden=!app;
  if(app){
    tabNow=tab||"search";
    $$(".tab").forEach(s=>s.hidden=s.dataset.tab!==tabNow);
    $$(".tabbtn").forEach(b=>b.dataset.go===tabNow?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current"));
    if(tabNow==="saved")drawFavs();
    drawToday();
    requestAnimationFrame(()=>moveInd(booted));
  }
  window.scrollTo(0,0);
  if(!document.startViewTransition||reduced()){const v=app?$(`.tab[data-tab="${tabNow}"]`):$("#intro");v.classList.remove("enter");void v.offsetWidth;v.classList.add("enter")}
}
function route(){
  const h=decodeURIComponent(location.hash.slice(1));
  if(h.startsWith("q=")){const v=h.slice(2);swap(()=>view("app","search"));q.value=v;ask();try{history.replaceState(null,"","#app")}catch{};requestAnimationFrame(()=>moveInd(false));return}
  let name,tab;
  if(h==="app"||h==="search"){name="app";tab="search"}
  else if(TABS.includes(h)){name="app";tab=h}
  else if(h==="intro"){name="intro"}
  else {name=standalone()?"app":"intro";tab="search"}
  swap(()=>view(name,tab));
  requestAnimationFrame(()=>moveInd(true));
}
function go(h){const target=h==="search"?"app":h;try{if(location.hash==="#"+target){route();return}location.hash=target}catch{view(h==="intro"?"intro":"app",TABS.includes(h)?h:"search")}}
$$(".tabbtn").forEach(b=>b.onclick=()=>{const k=b.dataset.go;go(k==="search"?"app":k)});
$$("[data-start]").forEach(b=>b.onclick=()=>{go("app");setTimeout(()=>q.focus({preventScroll:true}),80)});
window.addEventListener("hashchange",route);
window.addEventListener("resize",()=>moveInd(false));

/* ---------- 누를 때 살짝 진동 (안드로이드만 지원) ---------- */
document.addEventListener("pointerdown",e=>{if(navigator.vibrate&&matchMedia("(pointer:coarse)").matches&&e.target.closest("button,.chip"))try{navigator.vibrate(6)}catch{}},{passive:true});

/* ---------- 앱처럼 쓰기: 오프라인 저장, 새 버전 알림, 설치 안내 ---------- */
let wantReload=false;
if("serviceWorker" in navigator&&/^https?:$/.test(location.protocol)){
  window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").then(reg=>{
    const ready=w=>toast(t("updateReady"),t("updateBtn"),()=>{wantReload=true;w.postMessage("skip")},0);
    if(reg.waiting&&navigator.serviceWorker.controller)ready(reg.waiting);
    reg.addEventListener("updatefound",()=>{const w=reg.installing;w&&w.addEventListener("statechange",()=>{if(w.state==="installed"&&navigator.serviceWorker.controller)ready(w)})});
  }).catch(()=>{}));
  // '적용'을 눌렀을 때만 새로고침 (처음 설치할 때는 그대로)
  navigator.serviceWorker.addEventListener("controllerchange",()=>{if(!wantReload)return;wantReload=false;location.reload()});
}
let installMode="",deferred=null;
function installText(){const x=$("#installText");if(installMode)x.textContent=t(installMode)}
(()=>{
  const box=$("#install"),btn=$("#installBtn"),gets=$$("[data-install]");
  if(standalone())return;
  gets.forEach(g=>g.hidden=false);
  const ua=navigator.userAgent;
  const inApp=/KAKAOTALK|NAVER|Instagram|FBAN|FBAV|Line\//i.test(ua);
  const ios=/iphone|ipad|ipod/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
  const safari=/safari/i.test(ua)&&!/chrome|crios|fxios|edgios|android/i.test(ua);
  const modeNow=()=>inApp?"inAppHint":ios?"iosHint":safari?"macSafariHint":deferred?"androidHint":"chromeHint";
  const showBox=()=>{installMode=modeNow();installText();btn.hidden=!deferred;box.hidden=false};
  const closed=store.raw("installHint")==="closed";
  $("#installClose").onclick=()=>{box.hidden=true;store.put("installHint","closed")};
  const prompt=async()=>{const e=deferred;if(!e)return false;deferred=null;e.prompt();try{await e.userChoice}catch{}box.hidden=true;return true};
  btn.onclick=prompt;
  gets.forEach(g=>g.onclick=async()=>{if(await prompt())return;go("app");setTimeout(()=>{showBox();box.scrollIntoView({behavior:reduced()?"auto":"smooth",block:"center"})},80)});
  window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferred=e;if(!closed)showBox()});
  window.addEventListener("appinstalled",()=>{gets.forEach(g=>g.hidden=true);box.hidden=true});
  if(ios&&safari&&!closed)showBox();
})();

/* ---------- 시작 ---------- */
applyTheme();applySize();
document.documentElement.classList.add("boot");
applyLang();
route();
booted=true;
setTimeout(()=>document.documentElement.classList.remove("boot"),1100);
