/* ==========================================================================
   Bilingual support — English and Korean.

   HOW IT WORKS
   The HTML carries the English text and a data-i18n key on each element.
   Choosing Korean swaps every key's text in place; choosing English swaps it
   back. Nothing is duplicated into a second set of pages, so there is one
   copy of each page to edit and the two languages cannot drift apart.

   Attributes:
     data-i18n       replaces the element's text
     data-i18n-html  replaces its markup (for text containing a link or <br>)
     data-i18n-attr  "placeholder:key" — replaces an attribute instead

   The chosen language is remembered in this browser, so a guest is asked
   only once. Nothing is sent anywhere.

   TO EDIT THE WORDING: change the en and ko strings below. They are the only
   place the words live.
   ========================================================================== */
(function () {
  "use strict";

  var STORE_KEY = "ly-lang";
  var SUPPORTED = ["en", "ko"];

  var STRINGS = {

    /* ---- Navigation and footer, on every page ------------------------- */
    "nav.story":      { en: "Our Story",   ko: "우리 이야기" },
    "nav.schedule":   { en: "Schedule",    ko: "예식 순서" },
    "nav.venue":      { en: "Venue",       ko: "오시는 길" },
    "nav.honeymoon":  { en: "Honeymoon",   ko: "신혼여행" },
    "nav.faq":        { en: "FAQ",         ko: "자주 묻는 질문" },
    "nav.rsvp":       { en: "RSVP",        ko: "참석 여부" },
    "nav.menu":       { en: "Menu",        ko: "메뉴" },

    "footer.date":    { en: "April 15, 2027 · Sweeney Barn · Manassas, Virginia",
                        ko: "2027년 4월 15일 · Sweeney Barn · 버지니아주 매너서스" },
    "footer.thanks":  { en: "We cannot wait to see you.", ko: "그날 뵙기를 기다리겠습니다." },
    "footer.admin":   { en: "Admin", ko: "관리자" },
    "skip":           { en: "Skip to content", ko: "본문으로 건너뛰기" },

    /* ---- Language chooser --------------------------------------------- */
    "lang.switch":    { en: "한국어", ko: "English" },

    /* ---- Landing page --------------------------------------------------
       {n} is replaced with the number of days.                            */
    "hero.days":      { en: "{n} DAYS TO THE EVENT", ko: "결혼식까지 {n}일" },
    "hero.day":       { en: "1 DAY TO THE EVENT",    ko: "결혼식까지 하루" },
    "hero.today":     { en: "Today is the day",      ko: "드디어 오늘입니다" },
    "hero.married":   { en: "Married",               ko: "결혼했습니다" },
    "hero.script":    { en: "We’re Getting Married!", ko: "저희 결혼합니다" },
    "hero.line":      { en: "April 15, 2027, 4:30 PM", ko: "2027년 4월 15일 오후 4시 30분" },
    "hero.venue":     { en: "Sweeney Barn", ko: "Sweeney Barn" },
    "hero.rsvp":      { en: "RSVP", ko: "참석 여부 전하기" },

    /* ---- Our Story ----------------------------------------------------- */
    "story.eyebrow":  { en: "How we got here", ko: "지난 이야기" },
    "story.title":    { en: "Our Story…", ko: "우리 이야기" },
    "story.join":     { en: "found his", ko: "그의 태양," },
    "story.caption":  { en: "Yes — that is where the web address comes from.",
                        ko: "네, 사이트 주소는 여기에서 왔습니다." },
    "story.m1":       { en: "Our first trip together", ko: "함께 떠난 첫 여행" },
    "story.m2":       { en: "Our first music festival together", ko: "함께 간 첫 뮤직 페스티벌" },
    "story.m3":       { en: "Our first Korea trip together", ko: "함께 떠난 첫 한국 여행" },
    "story.m4":       { en: "He asked, she said yes", ko: "프러포즈, 그리고 승낙" },
    "story.m5":       { en: "We get married", ko: "결혼합니다" },

    /* ---- Schedule ------------------------------------------------------ */
    "sched.eyebrow":  { en: "Thursday, April 15, 2027", ko: "2027년 4월 15일 목요일" },
    "sched.title":    { en: "The Day", ko: "예식 당일" },
    "sched.lede":     { en: "One venue, one evening — no shuttling between locations. Everything below happens at Sweeney Barn.",
                        ko: "한 장소에서 보내는 하루 저녁, 이동은 없습니다. 아래 모든 순서는 Sweeney Barn에서 진행됩니다." },

    "sched.t1":       { en: "4:00 <span class=\"ampm\">pm</span>", ko: "오후 4:00" },
    "sched.h1":       { en: "Guests arrive", ko: "하객 입장" },
    "sched.d1":       { en: "Park on site, grab a drink, and find a seat. Please aim to be seated by 4:20.",
                        ko: "현장에 주차하시고 음료를 드시며 자리를 찾아 주세요. 4시 20분까지 착석 부탁드립니다." },
    "sched.t2":       { en: "4:30 <span class=\"ampm\">pm</span>", ko: "오후 4:30" },
    "sched.h2":       { en: "Ceremony", ko: "예식" },
    "sched.d2":       { en: "In the garden if the weather cooperates, inside the barn if it does not. Short and sincere.",
                        ko: "날씨가 좋으면 정원에서, 그렇지 않으면 실내에서 진행합니다. 짧지만 진심을 담아." },
    "sched.t3":       { en: "5:00 <span class=\"ampm\">pm</span>", ko: "오후 5:00" },
    "sched.h3":       { en: "Cocktail hour", ko: "칵테일 아워" },
    "sched.d3":       { en: "On the upper deck and grounds while we steal away for photographs.",
                        ko: "저희가 사진을 찍는 동안 2층 데크와 야외에서 편히 즐겨 주세요." },
    "sched.t4":       { en: "6:15 <span class=\"ampm\">pm</span>", ko: "오후 6:15" },
    "sched.h4":       { en: "Dinner &amp; toasts", ko: "만찬과 축사" },
    "sched.d4":       { en: "Seated dinner in the barn. With about 60 of us, every table is a good table.",
                        ko: "실내에서 착석 만찬. 60명 남짓이라 어느 자리든 좋은 자리입니다." },
    "sched.t5":       { en: "8:00 <span class=\"ampm\">pm</span>", ko: "오후 8:00" },
    "sched.h5":       { en: "Dancing", ko: "댄스" },
    "sched.d5":       { en: "Cake, first dances, and then the floor is yours.",
                        ko: "케이크와 첫 춤, 그다음은 여러분의 무대입니다." },
    "sched.t6":       { en: "10:30 <span class=\"ampm\">pm</span>", ko: "오후 10:30" },
    "sched.h6":       { en: "Last song &amp; send-off", ko: "마지막 곡과 배웅" },
    "sched.d6":       { en: "We will say goodbye properly, we promise.",
                        ko: "제대로 인사드리고 보내 드리겠습니다." },

    "sched.note.h":   { en: "A note on the Thursday", ko: "목요일 예식에 대하여" },
    "sched.note.b":   { en: "We know a weekday wedding asks something extra of you — a day off, an early finish, a scramble with childcare. It means a great deal that you are making it work.",
                        ko: "평일 예식이 여러분께 수고를 끼친다는 것을 잘 알고 있습니다. 휴가를 내시고, 일찍 나오시고, 아이 맡길 곳을 마련하셔야 하니까요. 그럼에도 시간을 내 주시는 마음이 정말 감사합니다." },

    /* ---- Venue ---------------------------------------------------------- */
    "venue.eyebrow":  { en: "Where", ko: "장소" },
    "venue.title":    { en: "Sweeney Barn", ko: "Sweeney Barn" },
    "venue.gmaps":    { en: "Google Maps →", ko: "구글 지도 →" },
    "venue.amaps":    { en: "Apple Maps →", ko: "애플 지도 →" },
    "venue.dt1":      { en: "The space", ko: "공간" },
    "venue.dd1":      { en: "A dairy barn built in 1939, restored as an event space on five acres, with a garden for outdoor ceremonies and an upper-level deck. Climate controlled, so April weather is not a problem.",
                        ko: "1939년에 지어진 낙농 헛간을 약 2만 제곱미터 부지의 행사장으로 복원한 곳으로, 야외 예식을 위한 정원과 2층 데크가 있습니다. 냉난방이 완비되어 4월 날씨는 걱정하지 않으셔도 됩니다." },
    "venue.dt2":      { en: "Parking", ko: "주차" },
    "venue.dd2":      { en: "Free on-site parking. Rideshare drops at the main entrance.",
                        ko: "현장 무료 주차가 가능합니다. 차량 호출 시에는 정문 앞에서 내려 주세요." },
    "venue.dt3":      { en: "Accessibility", ko: "편의 안내" },
    "venue.dd3":      { en: "The venue is accessible, and the ceremony garden is reached over level ground. Tell us on your RSVP if there is anything we can arrange to make the evening easier for you.",
                        ko: "행사장은 휠체어로 이동이 가능하며, 예식 정원까지도 평지로 연결됩니다. 더 편하게 모실 수 있는 부분이 있다면 참석 여부를 알려 주실 때 함께 적어 주세요." },
    "venue.dt4":      { en: "Dress code", ko: "복장" },
    "venue.dd4":      { en: "Cocktail attire. Part of the evening is on grass and gravel — block heels or flats will serve you better than stilettos, and April evenings in Virginia get cool once the sun drops, so bring a layer.",
                        ko: "세미 정장 차림이면 좋습니다. 저녁 일부는 잔디와 자갈 위에서 진행되니 가는 굽보다는 낮은 굽이나 플랫이 편하시고, 4월 버지니아의 저녁은 해가 지면 쌀쌀하니 겉옷을 하나 챙겨 주세요." },

    /* ---- Honeymoon ------------------------------------------------------ */
    "hm.eyebrow":     { en: "Instead of gifts", ko: "선물 대신" },
    "hm.title":       { en: "Our Honeymoon Fund", ko: "신혼여행 기금" },
    "hm.lede":        { en: "We are not registered anywhere, and we do not need anything for the house. Your presence at a Thursday wedding in Virginia is already a generous thing.",
                        ko: "따로 선물 목록은 만들지 않았고, 살림에 더 필요한 것도 없습니다. 목요일에 버지니아까지 와 주시는 것만으로도 이미 충분히 큰 마음입니다." },
    "hm.p1":          { en: "If you would like to give something anyway, we are putting it all towards the honeymoon we have been talking about for years. Nothing would make us happier than sending you a photograph from somewhere neither of us has been.",
                        ko: "그래도 무언가 전하고 싶으시다면, 저희가 몇 해째 이야기해 온 신혼여행에 보태겠습니다. 둘 다 가 본 적 없는 곳에서 찍은 사진을 보내 드리는 것보다 더 기쁜 일은 없을 것 같습니다." },
    "hm.dream":       { en: "Where we are dreaming of going: to be revealed.",
                        ko: "어디로 갈지는 아직 비밀입니다." },
    "hm.venmo":       { en: "Give via Venmo", ko: "Venmo로 보내기" },
    "hm.soon":        { en: "We are still setting this up — a link will appear here before the invitations go out.",
                        ko: "아직 준비 중입니다. 청첩장을 보내 드리기 전에 이곳에 링크가 올라옵니다." },
    "hm.close":       { en: "Please do not feel any obligation. Come, eat too much, and dance with us — that is the whole of what we are asking for.",
                        ko: "부담은 전혀 갖지 말아 주세요. 오셔서 많이 드시고 저희와 함께 춤춰 주시면, 그것이 저희가 바라는 전부입니다." },

    /* ---- FAQ ------------------------------------------------------------ */
    "faq.eyebrow":    { en: "Good questions", ko: "궁금하신 점" },
    "faq.title":      { en: "FAQ", ko: "자주 묻는 질문" },

    "faq.q1":  { en: "What time should I arrive?", ko: "몇 시까지 가면 되나요?" },
    "faq.a1":  { en: "Doors open at 4:00 pm and the ceremony begins at 4:30 pm. Arriving by 4:15 gives you time to park and settle without rushing.",
                 ko: "오후 4시에 입장이 시작되고 예식은 4시 30분에 시작합니다. 4시 15분까지 오시면 주차하고 자리를 잡기에 넉넉합니다." },
    "faq.q2":  { en: "What is the dress code?", ko: "복장은 어떻게 하면 될까요?" },
    "faq.a2":  { en: "Cocktail attire. Suits or a jacket, dresses or separates — dressy but not black tie. Some of the evening is outdoors on grass, so heels that sink are worth avoiding, and April evenings here cool off quickly.",
                 ko: "세미 정장 차림이면 좋습니다. 정장이나 재킷, 원피스나 셋업 모두 괜찮고, 턱시도처럼 격식을 차리실 필요는 없습니다. 저녁 일부는 잔디 위에서 진행되니 굽이 가는 구두는 피하시고, 이곳 4월 저녁은 금방 쌀쌀해집니다." },
    "faq.q3":  { en: "Is the ceremony indoors or outdoors?", ko: "예식은 실내인가요, 야외인가요?" },
    "faq.a3":  { en: "We are planning an outdoor ceremony in the garden. If April decides otherwise, everything moves inside the barn, which is climate controlled. Either way you will be comfortable.",
                 ko: "정원에서 야외 예식으로 준비하고 있습니다. 4월 날씨가 도와주지 않으면 냉난방이 되는 실내로 모두 옮겨 진행합니다. 어느 쪽이든 편안하게 계실 수 있습니다." },
    "faq.q4":  { en: "Can I bring a plus one?", ko: "동반 1인을 데려가도 되나요?" },
    "faq.a4":  { en: "Our guest list is around 60 people, so we can only accommodate the names listed on your invitation. If your invitation includes a guest, the RSVP form will let you add them.",
                 ko: "하객이 60명 남짓이라 청첩장에 적힌 분들만 모실 수 있습니다. 동반인이 포함된 청첩장을 받으셨다면 참석 여부 양식에서 함께 적어 주시면 됩니다." },
    "faq.q5":  { en: "Are children invited?", ko: "아이도 데려가도 되나요?" },
    "faq.a5":  { en: "No.", ko: "아니요." },
    "faq.q6":  { en: "Is there parking?", ko: "주차가 되나요?" },
    "faq.a6":  { en: "Yes — free parking on site, right at the venue. Rideshare works well in Manassas if you would rather not drive home.",
                 ko: "네, 행사장 바로 앞에 무료 주차가 가능합니다. 운전이 부담스러우시면 매너서스에서는 차량 호출도 잘 됩니다." },
    "faq.q7":  { en: "I have a dietary restriction or allergy.", ko: "식단 제한이나 알레르기가 있습니다." },
    "faq.a7":  { en: "There is a field for it on the RSVP form. Tell us anything at all and we will pass it to the caterer.",
                 ko: "참석 여부 양식에 적는 칸이 있습니다. 무엇이든 적어 주시면 케이터링 측에 그대로 전달하겠습니다." },
    "faq.q8":  { en: "I am coming from out of town — where should I stay?", ko: "멀리서 가는데 숙소는 어디가 좋을까요?" },
    "faq.a8":  { en: "Manassas is about 35 miles southwest of Washington, D.C. Dulles (IAD) is the closest airport at roughly 25 minutes; Reagan National (DCA) is about 40. There are several hotels within ten minutes of the barn — the Residence Inn and Courtyard at Manassas Battlefield Park, and the Hampton Inn. We have not set up a room block, so book whatever suits you, and tell us if you would like a hand.",
                 ko: "매너서스는 워싱턴 D.C.에서 남서쪽으로 약 56km 떨어져 있습니다. 가장 가까운 공항은 덜레스(IAD)로 차로 약 25분, 레이건 내셔널(DCA)은 약 40분 거리입니다. 행사장에서 10분 거리에 Residence Inn, Courtyard at Manassas Battlefield Park, Hampton Inn 등이 있습니다. 따로 단체 예약은 잡지 않았으니 편한 곳으로 예약하시고, 도움이 필요하시면 말씀해 주세요." },
    "faq.q9":  { en: "It is a Thursday — is anything happening the rest of the week?", ko: "목요일인데, 그 주에 다른 일정도 있나요?" },
    "faq.a9":  { en: "Nothing formal yet. If enough of you are in town we will organise something casual the night before, and details will show up on this page.",
                 ko: "아직 정해진 일정은 없습니다. 오시는 분들이 많으면 전날 저녁에 가볍게 자리를 마련할 예정이고, 정해지면 이 페이지에 올리겠습니다." },
    "faq.q10": { en: "Can I take photos during the ceremony?", ko: "예식 중에 사진을 찍어도 되나요?" },
    "faq.a10": { en: "We would love for you to be present with us instead — please keep phones away during the ceremony itself. After that, take everything you like, and we will share our photographer's gallery here afterwards.",
                 ko: "예식 중에는 휴대폰을 넣어 두시고 저희와 함께 그 순간에 있어 주시면 좋겠습니다. 예식이 끝난 뒤에는 마음껏 찍어 주세요. 작가님 사진은 나중에 이 페이지에 공유하겠습니다." },
    "faq.q11": { en: "Who do I contact with anything else?", ko: "그 밖에 궁금한 점은 어디로 연락하면 되나요?" },
    "faq.a11": { en: "Email us at", ko: "이메일로 연락 주세요:" },
    "faq.a11b":{ en: "For venue-specific questions, Sweeney Barn is at (703) 282-3033.",
                 ko: "행사장 관련 문의는 Sweeney Barn (703) 282-3033으로 연락하시면 됩니다." },

    /* ---- RSVP page ------------------------------------------------------ */
    "rsvp.eyebrow":   { en: "Thursday, April 15, 2027 · Sweeney Barn",
                        ko: "2027년 4월 15일 목요일 · Sweeney Barn" },
    "rsvp.title":     { en: "RSVP", ko: "참석 여부" },
    "rsvp.lede.1":    { en: "Kindly respond by", ko: "회신 부탁드리는 날짜:" },
    "rsvp.lede.2":    { en: ". One form per invitation — if you are replying for two, the whole party goes on this one.",
                        ko: ". 청첩장 한 장당 한 번만 작성해 주세요. 두 분 이상이시면 한 양식에 함께 적어 주시면 됩니다." },

    "rsvp.name":      { en: "Your full name", ko: "성함" },
    "rsvp.name.hint": { en: "If you are replying for two people, both names here.",
                        ko: "두 분이 함께 오시면 두 분 성함을 모두 적어 주세요." },
    "rsvp.email":     { en: "Email address", ko: "이메일 주소" },
    "rsvp.email.hint":{ en: "So we can reach you if anything changes.",
                        ko: "변경 사항이 있을 때 연락드리기 위해서입니다." },
    "rsvp.attending": { en: "Will you be joining us?", ko: "참석하실 수 있으신가요?" },
    "rsvp.yes":       { en: "Joyfully accepts — we would not miss it",
                        ko: "기쁘게 참석합니다" },
    "rsvp.no":        { en: "Regretfully declines — we cannot make it",
                        ko: "아쉽지만 참석이 어렵습니다" },
    "rsvp.party":     { en: "How many of you are coming?", ko: "몇 분이 오시나요?" },
    "rsvp.party.hint":{ en: "Including yourself, and only those named on your invitation.",
                        ko: "본인을 포함하여, 청첩장에 적힌 분들만 적어 주세요." },
    "rsvp.names":     { en: "And who is coming with you?", ko: "함께 오시는 분은 누구신가요?" },
    "rsvp.names.hint":{ en: "Everyone except yourself, since you are named above. One per line, or separated by commas — it helps us get the place cards right.",
                        ko: "위에 성함을 적으셨으니 본인을 제외한 분들만 적어 주세요. 한 줄에 한 분씩 또는 쉼표로 구분해 주시면 자리 안내에 도움이 됩니다." },
    "rsvp.dietary":   { en: "Any dietary restrictions or allergies?", ko: "식단 제한이나 알레르기가 있으신가요?" },
    "rsvp.submit":    { en: "Send our reply", ko: "회신 보내기" },
    "rsvp.sending":   { en: "Sending…", ko: "보내는 중…" },
    "rsvp.again":     { en: "You can send again if you need to change something.",
                        ko: "내용을 바꾸셔야 하면 다시 보내 주셔도 됩니다." },

    "rsvp.err.name":  { en: "Please tell us who is replying.", ko: "성함을 적어 주세요." },
    "rsvp.err.email": { en: "We need an email address in case anything changes.",
                        ko: "연락드릴 이메일 주소가 필요합니다." },
    "rsvp.err.email2":{ en: "That does not look like an email address.",
                        ko: "이메일 주소 형식이 아닌 것 같습니다." },
    "rsvp.err.att":   { en: "Please let us know either way.", ko: "참석 여부를 선택해 주세요." },
    "rsvp.err.party": { en: "How many of you should we seat?", ko: "몇 분의 자리를 준비하면 될까요?" },
    "rsvp.err.party2":{ en: "That is more than we can seat on one reply — please email us.",
                        ko: "한 번에 받을 수 있는 인원을 넘었습니다. 이메일로 연락해 주세요." },
    "rsvp.err.names": { en: "Please list everyone coming with you, so we can name their seats.",
                        ko: "자리 안내를 위해 함께 오시는 분들의 성함을 적어 주세요." },
    "rsvp.err.send":  { en: "That did not go through — please check your connection and try again, or email us and we will add you by hand.",
                        ko: "전송되지 않았습니다. 연결 상태를 확인하고 다시 시도해 주시거나, 이메일로 알려 주시면 저희가 직접 등록하겠습니다." },

    "rsvp.done.yes.h":{ en: "Wonderful", ko: "감사합니다" },
    "rsvp.done.yes.b":{ en: "Your reply is in. We cannot wait to see you on April 15th.",
                        ko: "회신이 접수되었습니다. 4월 15일에 뵙기를 기다리겠습니다." },
    "rsvp.done.no.h": { en: "Thank you for letting us know", ko: "알려 주셔서 감사합니다" },
    "rsvp.done.no.b": { en: "We are sorry to miss you, and glad you told us. We will raise a glass to you anyway.",
                        ko: "함께하지 못해 아쉽지만 알려 주셔서 감사합니다. 그날 멀리서나마 잔을 들겠습니다." },
    "rsvp.done.back": { en: "Back to the website", ko: "사이트로 돌아가기" },
    "rsvp.done.more": { en: "Send another reply", ko: "다른 회신 보내기" },

    "rsvp.notready.h":{ en: "Nearly ready", ko: "곧 열립니다" },
    "rsvp.notready.b":{ en: "Our RSVP form is being set up and will be here within a day or two — please do check back. If you would rather reply now, just email us at",
                        ko: "참석 여부 양식을 준비하고 있습니다. 하루 이틀 안에 이곳에 올라오니 다시 확인해 주세요. 먼저 알려 주시려면 아래 이메일로 연락 주세요:" },
    "rsvp.notready.c":{ en: "with your name, whether you can make it, and how many of you there will be.",
                        ko: "— 성함, 참석 여부, 인원 수를 적어 주시면 됩니다." }
  };

  /* =====================================================================
     ENGINE
     ===================================================================== */
  function stored() {
    try { return localStorage.getItem(STORE_KEY); } catch (e) { return null; }
  }

  function remember(lang) {
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) { /* private mode */ }
  }

  function t(key, vars) {
    var entry = STRINGS[key];
    if (!entry) return "";
    var out = entry[I18N.lang] !== undefined ? entry[I18N.lang] : entry.en;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        out = out.replace(new RegExp("\\{" + k + "\\}", "g"), vars[k]);
      });
    }
    return out;
  }

  /* Korean needs a face that actually has Hangul; the Latin ones do not.
     Loaded only when Korean is chosen, so English visitors never fetch it. */
  function loadKoreanFont() {
    if (document.getElementById("ko-font")) return;
    var link = document.createElement("link");
    link.id = "ko-font";
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Nanum+Myeongjo:wght@400;700&family=Noto+Sans+KR:wght@300;400;500&display=swap";
    document.head.appendChild(link);
  }

  function apply() {
    var lang = I18N.lang;
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.classList.toggle("lang-ko", lang === "ko");
    if (lang === "ko") loadKoreanFont();

    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function (el) {
      var s = t(el.getAttribute("data-i18n"));
      if (s) el.textContent = s;
    });

    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-html]"), function (el) {
      var s = t(el.getAttribute("data-i18n-html"));
      if (s) el.innerHTML = s;
    });

    // "placeholder:some.key" — swaps an attribute rather than the text.
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-attr]"), function (el) {
      el.getAttribute("data-i18n-attr").split(",").forEach(function (pair) {
        var bits = pair.split(":");
        if (bits.length !== 2) return;
        var s = t(bits[1].trim());
        if (s) el.setAttribute(bits[0].trim(), s);
      });
    });

    document.dispatchEvent(new CustomEvent("languagechange", { detail: { lang: lang } }));
  }

  function set(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = "en";
    I18N.lang = lang;
    remember(lang);
    apply();
  }

  /* =====================================================================
     THE CHOOSER
     Built here rather than written into eight pages, so there is one copy.
     It only appears when no language has been chosen in this browser.
     ===================================================================== */
  function buildGate() {
    var gate = document.createElement("div");
    gate.className = "gate";
    gate.id = "langGate";
    gate.setAttribute("role", "dialog");
    gate.setAttribute("aria-modal", "true");
    gate.setAttribute("aria-label", "Choose a language / 언어 선택");

    gate.innerHTML =
      '<div class="gate__inner">' +
        '<p class="gate__mark">L <span class="amp">&amp;</span> Y</p>' +
        '<p class="gate__names">Leo &amp; Yoonsun</p>' +
        '<p class="gate__date">April 15, 2027</p>' +
        '<p class="gate__prompt">Please choose a language<br><span>언어를 선택해 주세요</span></p>' +
        '<div class="gate__actions">' +
          '<button class="btn btn--square" type="button" data-lang="en">English</button>' +
          '<button class="btn btn--square gate__ko" type="button" data-lang="ko">한국어</button>' +
        '</div>' +
      '</div>';

    gate.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-lang]");
      if (!btn) return;
      set(btn.getAttribute("data-lang"));
      gate.classList.add("is-going");
      // let the fade finish before the gate leaves the document
      setTimeout(function () { gate.remove(); document.body.classList.remove("gated"); }, 420);
    });

    document.body.appendChild(gate);
    document.body.classList.add("gated");
    // focus the first choice so the keyboard works straight away
    var first = gate.querySelector("button");
    if (first) first.focus();
  }

  /* The header's own switch, for changing one's mind later. */
  function wireSwitch() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-lang-toggle]"), function (btn) {
      btn.addEventListener("click", function () {
        set(I18N.lang === "ko" ? "en" : "ko");
      });
    });
  }

  var I18N = window.I18N = { lang: stored() || "en", t: t, set: set, apply: apply, STRINGS: STRINGS };

  function start() {
    apply();
    wireSwitch();
    if (!stored()) buildGate();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
