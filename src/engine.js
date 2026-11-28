/* ================================================================
   꼬마 AI — 분리배출 판단기 (화면 없이도 돌아가는 부분)
   빌드할 때 data/items.json 이 DB 로 들어오고, 이 파일이 그 뒤에 붙어.
   테스트(tests/)도 이 파일을 그대로 불러서 써.
   ================================================================ */
const BINS={"플라스틱":"--plastic","비닐":"--vinyl","종이":"--paper","종이팩":"--pack","캔·고철":"--can","유리병":"--glass","음식물":"--food","일반쓰레기":"--general","대형·특수":"--special","싱크대":"--sink"};

// 재질 단어로 추측 (사전에 없을 때)
const GUESS=[
  [/배터리|건전지|형광등|충전|전자|전기|가전|폰|(?<!구두|치|농|화|폭|도약|제초)약|batter|charger|electr|phone|medicine|pill/i,"대형·특수",["따로 수거하는 품목일 수 있어","주민센터나 구청에 확인하기"],["It may need a special collection bin","Check with your community center or district office"]],
  [/유리|글라스|glass/i,"유리병",["병이면 비우고 헹궈서 유리병으로","컵·그릇이면 신문지에 싸서 일반쓰레기로"],["If it's a bottle, rinse and put with glass bottles","If it's a cup or dish, wrap in newspaper and use the general waste bag"]],
  [/캔|알루미늄|철|스텐|스테인리스|금속|쇠|구리|\bcan\b|\btin\b|alumin|metal|steel|iron|copper/i,"캔·고철",["비우고 헹구기","고철로 배출"],["Empty and rinse it","Put with cans & metal"]],
  [/비닐|봉지|봉투|랩|필름|포장지|\bbag\b|wrapper|film|packet|pouch/i,"비닐",["이물질 털고 비닐류로"],["Shake it clean and put with plastic film"]],
  [/(?<!백)팩$|carton/i,"종이팩",["헹궈서 펼쳐 말리기","종이팩 수거함에"],["Rinse, open flat and dry","Paper carton bin"]],
  [/종이|박스|상자|책|노트|신문|카드|paper|cardboard|\bbox\b|book|newspaper/i,"종이",["테이프·비닐 떼기","납작하게 묶어서 종이류로"],["Remove tape and plastic","Flatten, tie and put with paper"]],
  [/플라스틱|페트|용기|통|컵|뚜껑|트레이|plastic|\bpet\b|container|\bcup\b|\blid\b|tray|tub/i,"플라스틱",["내용물 비우고 헹구기","플라스틱으로"],["Empty and rinse it","Put with plastics"]],
  [/껍질|껍데기|뼈|씨|가시|shell|bone|\bpit\b|seed/i,"일반쓰레기",["딱딱하면 일반쓰레기","부드러운 과일 껍질이면 음식물"],["Hard parts go in the general waste bag","Soft fruit peels go in food waste"]],
  [/음식|반찬|과일|채소|야채|고기|생선|국물|소스|food|fruit|vegetable|meat|fish|sauce/i,"음식물",["물기 빼고 음식물로"],["Drain and put in food waste"]],
];

// "치킨뼈 어디에 버려?" 같은 말꼬리는 떼고 비교 (단, "고양이"의 '이'처럼 이름 끝 글자는 안 건드림)
const norm=s=>s.toLowerCase().replace(/[\s·.,!?~'"()\-？！、。，・「」]/g,"").replace(/(?:は|って|を)?(?:何ゴミ|なにゴミ|どこに捨て(?:る|ます|たら)?|どう捨て(?:る|ます|たら)?|の?捨て方|の?分別(?:方法)?|捨てたい|ってどうする|どうする)(?:の|か|です|ですか)?$/,"").replace(/(?:应该|要)?(?:怎么扔|怎么丢|怎么处理|怎么分类|扔哪里|扔到哪里|丢哪里|是什么垃圾|属于什么垃圾|算什么垃圾|属于哪类垃圾)(?:呢|啊|吗)?$/,"").replace(/^(?:怎么扔|怎么处理|请问)/,"").replace(/껍데기|껍대기/g,"껍질").replace(/반려견|애견/g,"강아지").replace(/반려묘/g,"고양이").replace(/메론/g,"멜론").replace(/쥬스/g,"주스").replace(/^썬/,"선").replace(/브러쉬/g,"브러시").replace(/쪽집게/g,"족집게").replace(/스테인레스|스테인리스|스뎅/g,"스텐").replace(/씨앗/g,"씨").replace(/막대기/g,"막대").replace(/(?:(?:을|를|은|는)?(?:어디에?|어떻게|어디로))?(?:버려요?|버리나요|버리지|버릴까|버리는법|버리는방법|분리수거|분리배출|버리기)$/,"").replace(/(?:을|를|은|는)?(?:어디에?|어떻게|어디로)$/,"");
const grams=s=>{const g=[];if(s.length<2)return[s];for(let i=0;i<s.length-1;i++)g.push(s.slice(i,i+2));return g};
function dice(a,b){const A=grams(a),B=grams(b).slice(),total=A.length+B.length;let m=0;A.forEach(x=>{const k=B.indexOf(x);if(k>=0){m++;B.splice(k,1)}});return 2*m/total}
function sim(q,a){
  let s=dice(q,a);
  // 한국어는 끝 글자가 정체: 끝 글자가 아예 안 겹치면 비슷해 보여도 다른 물건 ("아이스컵" ≠ 아이스팩, "구두약" ≠ 구두)
  if(q.length>=3&&!/[a-z]/.test(q)&&!a.includes(q[q.length-1]))s=Math.min(s,.5);
  if(a.length>=2&&q.includes(a)) s=Math.max(s,q.endsWith(a)||/[a-z]/.test(a)?.62+.38*a.length/q.length:.3+.3*a.length/q.length);
  if(q.length>=2&&a.includes(q)) s=Math.max(s,a.endsWith(q)||/[a-z]/.test(q)?.55+.35*q.length/a.length:.3+.3*q.length/a.length);
  // 앞부분만 겹치는 건 글자가 많이 겹쳐도 다른 물건 ("도시락" ≠ 도시락 김, "구두약" ≠ 구두)
  if(!/[a-z]/.test(q+a)&&q!==a&&((a.startsWith(q)&&!a.endsWith(q))||(q.startsWith(a)&&!q.endsWith(a))))s=Math.min(s,.3+.3*Math.min(q.length,a.length)/Math.max(q.length,a.length));
  return s;
}
// 오타 잡기: 한글을 자음·모음으로 쪼개서 한 번 더 비교 (칫숄 → 칫솔)
const CHO="ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ",JUNG="ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ",JONG=" ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ";
const jamo=s=>[...s].map(c=>{const k=c.charCodeAt(0)-0xAC00;if(k<0||k>11171)return c;return CHO[Math.floor(k/588)]+JUNG[Math.floor(k%588/28)]+(k%28?JONG[k%28]:"")}).join("");
// "다 쓴 건전지", "고장난 이어폰" 같은 앞말은 떼고 찾기
// "고양이 사료 캔"처럼 끝에 담는 그릇 이름이 붙으면 그걸 보고 판단
const CONT={"can":["캔·고철",["비우고 헹구기","찌그러뜨려서 캔류로"],["Empty and rinse it","Crush it and put with cans"]],"bag":["비닐",["털고 헹궈서 비닐류로"],["Shake out, rinse and put with plastic film"]],"box":["종이",["테이프 떼고 펼쳐서 종이류로"],["Remove tape, flatten and put with paper"]],"carton":["종이팩",["헹궈서 펼쳐 말리기","종이팩 수거함에"],["Rinse, open flat and dry","Paper carton bin"]],"캔":["캔·고철",["비우고 헹구기","찌그러뜨려서 캔류로"]],"봉지":["비닐",["털고 헹궈서 비닐류로"]],"봉투":["비닐",["비닐이면 비닐류, 종이면 종이류로"]],"상자":["종이",["테이프 떼고 펼쳐서 종이류로"]],"박스":["종이",["테이프 떼고 펼쳐서 종이류로"]],"팩":["종이팩",["헹궈서 펼쳐 말리기","종이팩 수거함에"]]};
const FLAVOR_HEAD=new Set(["소스","아이스크림","시럽","라면"]);
const FORM=/^(가루|조각|조각들|공병|빈병|대가리|머리|부스러기|덩어리|쪼가리|파편|잔해|찌꺼기|잔여물|폐기|쓰레기)$/;
const MATERIAL=/^(스티로폼|플라스틱|유리|종이|비닐|알루미늄|스텐|철)$/;
// 자음·모음 기준 편집거리 (max를 넘으면 바로 포기)
function lev(a,b,max){if(Math.abs(a.length-b.length)>max)return max+1;let prev=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const cur=[i];let lo=i;for(let j=1;j<=b.length;j++){cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));lo=Math.min(lo,cur[j])}if(lo>max)return max+1;prev=cur}return prev[b.length]}
// 버리는 물건이 아닌 말
const NOT_TRASH=new Set(["동전","지폐","돈","현금","money","coin","coins","cash","human","person","people","me","you","mom","mother","dad","father","parents","friend","teacher","dog","cat","pet","hamster","fish","school","love","money","life","stress","사람","나","너","저","우리","엄마","아빠","부모님","할머니","할아버지","형","누나","오빠","언니","동생","친구","선생님","쌤","남친","여친","남자친구","여자친구","강아지","개","고양이","반려동물","햄스터","물고기","금붕어","토끼","학교","학원","집","숙제","시험","공부","사랑","돈","지구","하늘","시간","인생","미래","꿈","행복","스트레스","기분","월요일"]);
// 숨은 재미 (이스터에그)
const EGG=(()=>{
  const holy={e:"✝️",a:"holy",t:"사탄은 어느 수거함에도 안 들어가…",d:"십자가로 퇴치 완료! 이제 진짜 버릴 물건을 알려줘.",en:{t:"Satan doesn't fit in any bin…",d:"Banished with a cross! Now tell me what you really want to throw away."},ja:{t:"サタンはどのごみ箱にも入らない…",d:"十字架で退散！じゃあ本当に捨てたい物を教えて。"},zh:{t:"撒旦哪个垃圾桶都装不下……",d:"用十字架赶走了！现在告诉我你真正要扔的东西吧。"}};
  const ex={e:"💔",a:"shake",t:"전 애인은 분리수거가 안 돼",d:"추억은 마음속 종량제 봉투에, 받은 선물은 재질별로 분리배출! 선물 이름을 쳐 봐.",en:{t:"Exes can't be recycled",d:"Memories go in your heart's general waste bag. Gifts get sorted by material! Type the gift's name."},ja:{t:"元恋人は分別できない",d:"思い出は心の指定袋へ、もらったプレゼントは素材ごとに分別！プレゼントの名前を入れてみて。"},zh:{t:"前任不能分类回收",d:"回忆放进心里的垃圾袋，收到的礼物按材质分类！输入礼物的名字试试。"}};
  const mon={e:"🫠",a:"melt",t:"월요일은 수거 거부 품목이야",d:"대형폐기물 스티커를 붙여도 안 가져가… 금요일까지만 버텨 보자.",en:{t:"Mondays are not accepted for collection",d:"Not even with a bulky waste sticker… Hang in there till Friday."},ja:{t:"月曜日は回収できない品目です",d:"粗大ごみシールを貼っても持って行ってくれない…金曜日までがんばろう。"},zh:{t:"星期一不在回收范围内",d:"贴了大件垃圾贴纸也没人收……坚持到星期五吧。"}};
  const earth={e:"🌏",a:"spin",t:"지구는 버리는 게 아니라 지키는 거야",d:"분리수거 하나만 제대로 해도 지구가 조금 덜 아파. 버릴 물건을 알려줘!",en:{t:"Earth isn't for throwing away, it's for protecting",d:"Sorting just one thing right makes the planet hurt a little less. What are you throwing away?"},ja:{t:"地球は捨てるものじゃなくて守るもの",d:"ひとつ正しく分別するだけで地球が少し楽になるよ。捨てたい物を教えて！"},zh:{t:"地球不是用来扔的，是用来守护的",d:"正确分类一件东西，地球就少疼一点。告诉我你要扔什么！"}};
  const hw={e:"📚",a:"drop",t:"숙제는 아직 버리면 안 돼…",d:"다 끝내고 나면 그때 종이류로 버리는 법 알려줄게. 화이팅!",en:{t:"You can't throw away homework yet…",d:"Finish it first, then I'll show you how to recycle it as paper. You got this!"},ja:{t:"宿題はまだ捨てちゃダメ…",d:"終わったら紙類としての捨て方を教えるね。がんばれ！"},zh:{t:"作业还不能扔……",d:"写完以后再告诉你怎么按纸类扔。加油！"}};
  const trash={e:"🗑️",a:"bounce",t:"그래서… 어떤 쓰레기?",d:"이름만 알려주면 바로 찾아 줄게.",chips:["컵라면 용기","치킨 뼈","택배 상자"],en:{t:"So… what kind of trash?",d:"Just tell me what it is and I'll find it.",chips:["cup noodle","chicken bones","delivery box"]},ja:{t:"で…どんなゴミ？",d:"名前を教えてくれたらすぐ探すよ。",chips:["カップ麺","鶏の骨","段ボール箱"]},zh:{t:"所以……是什么垃圾？",d:"告诉我名字，马上帮你找。",chips:["杯面","鸡骨头","快递纸箱"]}};
  return {
    "사탄":holy,
    "악마":{...holy,t:"악마는 분리수거 대상이 아니야",d:"십자가로 쫓아냈어. 버릴 물건 이름을 써 줘.",en:{t:"Devils can't be recycled",d:"Chased away with a cross. Type what you want to throw away."}},
    "satan":holy,"devil":{...holy,en:{t:"Devils can't be recycled",d:"Chased away with a cross. Type what you want to throw away."}},
    "월요일":mon,"monday":mon,"mondays":mon,
    "지구":earth,"earth":earth,"planet":earth,
    "ex":ex,"exboyfriend":ex,"exgirlfriend":ex,"myex":ex,
    "전남친":ex,"전여친":ex,"전남자친구":ex,"전여자친구":ex,"전애인":ex,
    "숙제":hw,"homework":hw,"assignment":hw,
    "과제":{...hw,t:"과제는 아직 버리면 안 돼…",d:"제출하고 나면 그때 종이류로 버리는 법 알려줄게. 화이팅!"},
    "サタン":holy,"悪魔":holy,"撒旦":holy,"恶魔":holy,"魔鬼":holy,
    "月曜日":mon,"月曜":mon,"星期一":mon,"周一":mon,"礼拜一":mon,
    "地球":earth,
    "元カレ":ex,"元カノ":ex,"元恋人":ex,"前男友":ex,"前女友":ex,"前任":ex,
    "宿題":hw,"作业":hw,"功课":hw,
    "ゴミ":trash,"ごみ":trash,"垃圾":trash,
    "쓰레기":trash,"trash":trash,"garbage":trash,"rubbish":trash,"waste":trash,
  };
})();
const PET=/^(강아지|개|고양이|반려동물|햄스터|물고기|금붕어|토끼|dog|cat|pet|hamster|fish)$/;
// 뜻이 여러 개인 말은 단정하지 말고 되묻기
const AMBIG={
  "유리":["유리병","유리컵","깨진 유리","거울","글라스락"],
  "껍질":["과일 껍질","채소 껍질","계란 껍데기","조개 껍데기","양파 껍질","견과류 껍질"],
  "용기":["배달 음식 용기","컵라면 용기","플라스틱 용기","글라스락","스티로폼","알루미늄 용기"],
  "컵":["플라스틱 컵","종이컵","유리컵","머그컵","텀블러"],
  "배터리":["건전지","보조배터리","휴대폰","노트북","단추전지"],
  "페트병":["투명 페트병","유색페트병","막걸리병"],
  "종이":["A4","택배 상자","종이컵","영수증","코팅지","책"],
  "우유병":["우유팩","바나나우유","유리병"],
  "병":["유리병","투명 페트병","소주병","약통","향수병"],
  "가전":["드라이기","전자레인지","냉장고","휴대폰","선풍기"],
  "전자제품":["충전기","드라이기","전자레인지","냉장고","휴대폰"],
  "전기제품":["충전기","드라이기","전자레인지","냉장고","휴대폰"],
  "가스":["부탄가스","에어로졸 스프레이","캠핑가스","소화기"],
  "통":["플라스틱 통","약통","샴푸통","분유캔","휴지통"],
  "뚜껑":["페트병 뚜껑","컵 뚜껑","금속 뚜껑","플라스틱 뚜껑"],
  "전구":["백열전구","LED 전구","형광등"],
  "그릇":["도자기 그릇","플라스틱 그릇","스텐 그릇","유리 그릇","멜라민 그릇"],
  "식기":["도자기 그릇","플라스틱 그릇","스텐 그릇","유리 그릇","멜라민 그릇"],"접시":["도자기 그릇","플라스틱 그릇","스텐 그릇","유리 그릇","멜라민 그릇"],"밥공기":["도자기 그릇","플라스틱 그릇","스텐 그릇","유리 그릇","멜라민 그릇"],"대접":["도자기 그릇","플라스틱 그릇","스텐 그릇","유리 그릇","멜라민 그릇"],"공기":["도자기 그릇","플라스틱 그릇","스텐 그릇","유리 그릇","멜라민 그릇"],
  "냄비뚜껑":["유리 냄비 뚜껑","스텐 냄비 뚜껑"],"뚜껑유리":["유리 냄비 뚜껑"],
  "데오드란트":["데오드란트 스프레이","스틱 데오드란트"],
  "파일":["클리어파일","종이 파일","바인더"],
  "도시락통":["플라스틱 도시락통","스텐 도시락","보온도시락"],
  "계란트레이":["종이 계란판","플라스틱 계란판"],
  "양파":["양파 껍질","상한 양파"],"마늘":["마늘 껍질","상한 마늘"],"대파":["파 뿌리","상한 파"],"파":["파 뿌리","상한 파"],
  "밀키트":["밀키트 용기","밀키트 비닐","남은 음식"],
  "연필깎이":["수동 연필깎이","전동 연필깎이"],
  "토너":["화장품 토너","프린터 토너"],
  "시럽":["시럽 약","커피 시럽","초코 시럽"],
  "소스":["소스 통","소스 유리병","남은 소스"],
  "아이스크림":["아이스크림 통","아이스크림 포장","아이스크림 막대","남은 아이스크림"],
  "쟁반":["플라스틱 쟁반","스텐 쟁반","나무 쟁반","멜라민 쟁반"],
  "젓가락":["쇠젓가락","나무젓가락","플라스틱 젓가락"],
  "라면":["라면 봉지","컵라면 용기","라면 국물","남은 라면"],"신라면":["라면 봉지","컵라면 용기","라면 국물","남은 라면"],"진라면":["라면 봉지","컵라면 용기","라면 국물","남은 라면"],"짜파게티":["라면 봉지","컵라면 용기","라면 국물","남은 라면"],"너구리":["라면 봉지","컵라면 용기","라면 국물","남은 라면"],"안성탕면":["라면 봉지","컵라면 용기","라면 국물","남은 라면"],"불닭볶음면":["라면 봉지","컵라면 용기","라면 국물","남은 라면"],"불닭":["라면 봉지","컵라면 용기","라면 국물","남은 라면"],"삼양라면":["라면 봉지","컵라면 용기","라면 국물","남은 라면"],"열라면":["라면 봉지","컵라면 용기","라면 국물","남은 라면"],
  "김":["남은 김","김 트레이","김 봉지"],
  "김밥":["남은 김밥","김밥 은박지","삼각김밥 포장"],
  "샌드위치":["남은 샌드위치","샌드위치 포장"],
  "일회용컵":["플라스틱 컵","종이컵"],
  "봉투":["종이 봉투","비닐봉지","약 봉투"],
  "드라이버":["공구 드라이버","헤어드라이기"],
  "씨":["복숭아 씨","과일 씨","호두 껍질"],
  "팩":["우유팩","아이스팩","마스크팩","두유팩"],
  "카드":["신용카드","포토카드","생일카드"],
  "toner":["skin toner","printer toner"],"plate":["ceramic plate","plastic dish","stainless bowl","glass dish","melamine dish"],"bowl":["ceramic plate","plastic dish","stainless bowl","glass dish","melamine dish"],"dish":["ceramic plate","plastic dish","stainless bowl","glass dish","melamine dish"],"dishes":["ceramic plate","plastic dish","stainless bowl","glass dish","melamine dish"],
  "ガラス":["ガラスびん","ガラスのコップ","割れたガラス","鏡"],"コップ":["プラカップ","紙コップ","ガラスのコップ","マグカップ","タンブラー"],"カップ":["プラカップ","紙コップ","マグカップ","カップ麺"],
  "電池":["乾電池","モバイルバッテリー"],"皿":["陶器の皿","プラスチックの皿","ステンレスの皿","ガラスのお皿","メラミンの皿"],"お皿":["陶器の皿","プラスチックの皿","ステンレスの皿","ガラスのお皿","メラミンの皿"],"食器":["陶器の皿","プラスチックの皿","ステンレスの皿","ガラスのお皿","メラミンの皿"],"お椀":["陶器の皿","プラスチックの皿","ステンレスの皿","ガラスのお皿","メラミンの皿"],
  "ふた":["キャップ","カップのふた","ガラスのふた","プラスチックのふた"],"袋":["ビニール袋","紙袋","お菓子の袋"],
  "スプレー":["スプレー缶","スプレーボトル"],"ラーメン":["ラーメンの袋","カップラーメン","ラーメンのスープ","食べ残し"],"びん":["ガラスびん","割れたびん","ペットボトル"],
  "玻璃":["玻璃瓶","玻璃杯","碎玻璃","镜子"],"杯子":["塑料杯","纸杯","玻璃杯","马克杯","保温杯"],"电池":["干电池","充电宝"],"盘子":["瓷盘","塑料盘","不锈钢碗","玻璃盘","密胺盘"],"碗":["瓷盘","塑料盘","不锈钢碗","玻璃盘","密胺盘"],"餐具":["瓷盘","塑料盘","不锈钢碗","玻璃盘","密胺盘"],
  "盖子":["瓶盖","杯盖","玻璃锅盖"],"袋子":["塑料袋","纸袋","零食袋"],"喷雾":["喷雾罐","喷壶"],"方便面":["方便面袋","杯面","泡面汤","剩饭"],"泡面":["方便面袋","杯面","泡面汤","剩饭"],"瓶子":["玻璃瓶","塑料瓶","碎玻璃瓶"],
  "glass":["glass bottle","drinking glass","broken glass","mirror"],
  "cup":["plastic cup","paper cup","drinking glass","mug"],
  "battery":["batteries","power bank","phone","laptop"],
  "bottle":["pet bottle","glass bottle","pill bottle","perfume bottle"],
  "container":["delivery container","cup noodle","plastic container","styrofoam"],
  "spray":["aerosol spray","spray bottle"],
  "bag":["plastic bag","paper bag","backpack"],
  "light":["incandescent bulb","fluorescent light","led light"],
  "bulb":["incandescent bulb","fluorescent light","led light"],
  "lightbulb":["incandescent bulb","fluorescent light","led light"],
  "peel":["fruit peel","onion skin","eggshell"],
  "shell":["eggshell","clam shells","nut shells"],
  "lid":["plastic cap","cup lid","cup noodle"],
  "스프레이":["에어로졸 스프레이","분무기","세정제 스프레이"],
  "화분":["플라스틱 화분","도자기 화분","화분 흙","식물"],
};
const INDEX=DB.map(d=>({d,keys:d.n.map(n=>{const k=norm(n);return {k,j:jamo(k),w:n.split(/\s+/).map(norm)}})}));
const ASCII=/^[\x00-\x7f]*$/;
const hasSeq=(big,small)=>small.length>0&&big.some((_,i)=>small.every((x,j)=>big[i+j]===x));
function simEn(q,k,qw,w){
  let s=dice(q,k);
  if(hasSeq(qw,w)) s=Math.max(s,.62+.38*k.length/q.length);
  if(qw.length&&hasSeq(w,qw)) s=Math.max(s,.62+.38*q.length/k.length);
  return s;
}
function rank(raw){
  const q=norm(raw), qj=jamo(q), list=[];
  const tol=q.length<=4?1:2, ascii=ASCII.test(q), qw=raw.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  for(const e of INDEX){let best=0,key="";for(const {k,j,w} of e.keys){
    // 영어는 낱말 단위로만 포함 관계를 봐 ("spoon" 안의 "poo"가 걸리지 않게)
    let s=ascii&&ASCII.test(k)?simEn(q,k,qw,w):sim(q,k);
    // 두 글자 이하는 딱 맞거나 낱말 단위로 맞을 때만 인정 ("다리"가 "다리미"로 가지 않게)
    if(q.length<=2&&s<.95&&!w.includes(q)&&!(k.startsWith(q)&&/^(통|병|용기|팩|곽|봉지|봉투|캔|박스|상자|컵|껍질|뚜껑|케이스|심|병뚜껑)$/.test(k.slice(q.length))))s=Math.min(s,.5);
    if(s<.72&&q.length>=2&&q[0]===k[0]&&Math.abs(q.length-k.length)<=1&&(q.length>2||jamo(q[1])[0]===jamo(k[1]||"")[0])&&lev(qj,j,tol)<=tol)s=.72;if(s>best){best=s;key=k}}list.push({d:e.d,s:best,key})}
  return list.sort((a,b)=>b.s-a.s);
}
// 앞에 붙는 꾸밈말 ("먹다 남은", "고장난" …) — 여러 개 붙어도 다 떼기
const MODS=/^(다\s*쓴|다\s*먹은|다\s*마신|먹다\s*남은|먹고\s*남은|마시다\s*남은|먹던|마시던|쓰던|입던|안\s*쓰는|안\s*입는|못\s*입는|작아진|고장\s*난|망가진|부러진|찢어진|낡은|오래된|더러운|상한|썩은|쉰|식은|불은|퉁퉁\s*불은|곰팡이\s*핀|유통기한\s*지난|우리\s*집|헌\s+|빈\s+)\s*/;
const TAIL=/\s*(남은\s*거|남은\s*것|버리는\s*법|버리는\s*방법)$/;
const LEFT=/남은|먹다|마시다|상한|썩은|쉰|식은|불은|곰팡이|유통기한|leftover|left over|half[- ]?eaten|spoiled|rotten|expired|食べ残し|残った|残り|腐った|期限切れ|吃剩|剩下|剩的|坏了|过期|变质/i;
// "빈", "다 쓴" 이 붙으면 내용물(남은 약·음료 등) 안내는 빼기
const EMPTY=/(^|\s)(빈|다\s*쓴|다\s*먹은|다\s*마신|비운|깨끗한|empty|used\s+up)(\s|$)|^(空の|空き|使用済みの?|使い終わった|空的|用过的|用完的)/i;
// "깨진 맥주병"처럼 깨졌다고 하면 유리병류로 내면 안 돼 → 깨진 유리병 안내로
const BROKEN=/^(깨진|깨졌|금\s*간|금이\s*간|부서진|박살\s*난|broken|cracked|割れた|ひびの入った|碎|打碎|破碎|摔碎)/i;
function emptied(d,conf,orig){
  if(BROKEN.test(orig)&&d.parts.some(p=>p.bin==="유리병")){const b=DB.find(x=>x.item==="깨진 유리병");if(b)return {...b,conf:"high"}}
  if(!EMPTY.test(orig))return {...d,conf};
  const keep=d.parts.filter(p=>!/남은|내용물|고인|국물|음료|^술$|^약$|알약|물약/.test(p.name||"")&&p.bin!=="싱크대"&&p.bin!=="음식물");
  return keep.length&&keep.length<d.parts.length?{...d,item:keep.length===1&&keep[0].name?keep[0].name:"빈 "+d.item,parts:keep,conf,src:d,focus:"empty"}:{...d,conf};
}
// 영어: "empty", "old", "how do I throw away …?" 같은 말도 떼기
const MODS_EN=/^(empty|used\s+up|used|old|dead|half[- ]?eaten|leftover|left\s*over|spoiled|rotten|expired|my|a|an|the|some|how\s+(do|can|should)\s+i\s+(throw\s+away|dispose\s+of|recycle|get\s+rid\s+of)|how\s+to\s+(throw\s+away|dispose\s+of|recycle)|where\s+(do|should|can)\s+i\s+(throw|put)(\s+away)?|where\s+does|where\s+do)\s+/i;
const TAIL_EN=/\s*(\?|go|goes|disposal|recycling|how\s+to\s+(throw\s+away|dispose|recycle)|in\s+korea)$/i;
const MODS_CJ=/^(空の|空き|使用済みの?|使い終わった|食べ残しの|残った|古い|壊れた|空的|用过的|用完的|吃剩的|剩下的|旧的|坏掉的|坏的|破的)\s*/;
function stripMods(t){let p;do{p=t;t=t.replace(MODS,"").replace(TAIL,"").replace(MODS_CJ,"").replace(MODS_EN,"").replace(TAIL_EN,"").trim()}while(t!==p);return t}
// 남은 음식 얘기면 음식물·싱크대 쪽 답에 가산점
function pick(q,leftover){const l=rank(q);if(leftover)l.forEach(x=>{if(x.d.parts.some(p=>p.bin==="음식물"||p.bin==="싱크대"))x.s=Math.min(1,x.s+.12)});l.sort((a,b)=>b.s-a.s);return l[0]}
function miniAI(text){
  const orig=text.trim(), leftover=LEFT.test(orig);
  const raw0=stripMods(orig)||orig, raw=raw0.replace(/([^\s]{2,})[の的]([^\s]{1,})/g,"$1 $2");
  if(!norm(raw)) return null;
  if(EGG[norm(raw)]) return {egg:EGG[norm(raw)]};
  if(NOT_TRASH.has(norm(raw))) return {notTrash:true,item:raw,pet:PET.test(norm(raw))};
  if(AMBIG[norm(raw)]){
    if(norm(orig)!==norm(raw)){const g=pick(orig,leftover);if(g&&g.s>=.95)return emptied(g.d,"high",orig)}
    // "먹다 남은 라면"처럼 남은 음식이라고 했으면 되묻지 말고 음식물 쪽으로
    const f=leftover&&pick(raw,true);
    if(!(f&&f.s>=.8&&f.d.parts.some(p=>p.bin==="음식물"||p.bin==="싱크대"))) return {ambig:true,item:raw,options:AMBIG[norm(raw)]};
  }
  const words=raw.split(/\s+/), last=words.length>1?words[words.length-1]:null;
  if(raw0!==raw){const f0=pick(raw0,leftover);if(f0&&f0.s>=.95)return emptied(f0.d,"high",orig)}
  const full=pick(raw,leftover);
  if(full&&full.s>=.95) return emptied(full.d,"high",orig);
  // 1) 물건의 일부를 물으면 그 부분만: "케이크 플라스틱 칼", "참치캔 뚜껑"
  for(let i=words.length-1;i>=1;i--){
    const head=words.slice(0,i).join(" "), tail=norm(words.slice(i).join(""));
    const t=pick(head,leftover);
    if(t&&t.s>=.7&&!t.key.includes(tail)&&!MATERIAL.test(t.key)){
      const names=i=>[t.d.parts[i].name,...["en","ja","zh"].map(L=>t.d[L]&&t.d[L].parts[i]&&t.d[L].parts[i].name)].filter(Boolean).map(norm).flatMap(n=>n.split(/[・/]/));
      const part=t.d.parts.find((p,i)=>names(i).some(n=>n&&(n===tail||(tail.length>=2&&n.includes(tail))||(n.length>=2&&tail.includes(n)))));
      if(part) return {item:`${t.d.item} · ${part.name}`,parts:[part],tip:"",conf:t.s>=.8?"high":"mid",src:t.d,focus:"part"};
    }
  }
  // 끝말이 되물어야 하는 말이면 앞말(맛·재료)은 무시하고 되묻기: "토마토 소스", "딸기 아이스크림"
  if(last&&!leftover&&!/^(남은|먹던|먹다|불은|식은)/.test(raw)&&FLAVOR_HEAD.has(norm(last))&&AMBIG[norm(last)]&&!ASCII.test(raw)&&(!full||full.s<.95)) return {ambig:true,item:raw,options:AMBIG[norm(last)]};
  // 2) 전체 문장으로 찾기, 3) 뒷부분 핵심어가 딱 맞으면 그걸로 ("유통기한 지난 약" → 약)
  let top=full;
  // "커피 가루", "향수 공병", "거울 조각"처럼 끝말이 모양·상태만 말하면 앞말이 정체
  if(words.length>1&&FORM.test(norm(last))&&(!full||full.s<.95)){const t=pick(words.slice(0,-1).join(" "),leftover);if(t&&t.s>=.8)top=t}
  const nq=norm(raw);
  if(words.length===1&&!ASCII.test(raw)&&nq.length>=3&&(!full||full.s<.95)){
    for(let i=1;i<=nq.length-2;i++){const t=pick(nq.slice(i),leftover);
      if(t&&t.s>=.95){const r=(nq.length-i)/nq.length;if(r>=.5||!full||full.s<.8){top={...t,s:r>=.5?.85:.78,key:nq.slice(i)};break}}}
  }
  for(let k=1;k<words.length;k++){const t=pick(words.slice(k).join(" "),leftover);if(t&&t.s>=.95&&(!top||(t.s>top.s+.05&&(!ASCII.test(raw)||top.s<.8))))top=t}
  const MIN=ASCII.test(raw)?.7:.56;
  if(top&&top.s>=MIN&&top.s<.8&&!(leftover&&top.d.parts.some(p=>p.bin==="음식물"||p.bin==="싱크대"))){
    const near=rank(raw).filter(x=>x.d!==top.d&&x.s>=top.s-.03&&x.s>=MIN);
    const binsOf=x=>[...new Set(x.d.parts.map(p=>p.bin))].sort().join();
    if(near.length&&near.some(x=>binsOf(x)!==binsOf(top))) return {ambig:true,item:raw,options:[top,...near].slice(0,4).map(x=>x.d.item)};
  }
  if(top&&top.s>=MIN){
    const conf=top.s>=.8?"high":"mid";
    if(last&&!top.key.includes(norm(last))&&!MATERIAL.test(top.key)&&CONT[last]&&top.s<.95)
      return {item:raw,parts:[{name:"",bin:CONT[last][0],steps:CONT[last][1],enSteps:CONT[last][2]}],tip:"",conf:"mid",raw:true,note:`끝에 붙은 '${last}'을 보고 판단했어.`,noteEn:`Judged by the last word "${last}".`};
    return emptied(top.d,conf,orig);
  }
  // 4) 끝말이 담는 그릇이면 그걸로 ("강아지 간식 봉지" → 비닐)
  if(last&&CONT[last]) return {item:raw,parts:[{name:"",bin:CONT[last][0],steps:CONT[last][1],enSteps:CONT[last][2]}],tip:"",conf:"mid",raw:true,note:`끝에 붙은 '${last}'을 보고 판단했어.`,noteEn:`Judged by the last word "${last}".`};
  for(const [re,bin,steps,enSteps] of GUESS) if(re.test(raw)) return {item:raw,parts:[{name:"",bin,steps,enSteps}],tip:"",conf:"guess",raw:true};
  return null;
}
function suggest(text){return rank(text.trim()).filter(x=>x.s>=.4).slice(0,3).map(x=>x.d.item)}
