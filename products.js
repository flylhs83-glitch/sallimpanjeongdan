/* ──────────────────────────────────────────────────────────────
   살림판정단 상품 데이터 (이 파일 하나만 수정하면 페이지에 반영됩니다)

   새 상품은 배열 맨 위에 객체 하나(=한 줄)만 추가하세요.
   화면은 ep 번호가 큰 순서 = 최신순으로 자동 정렬합니다.

   항목 설명
     ep      : 회차 번호 (숫자). 가장 큰 번호에 NEW 표시
     name    : 상품명
     verdict : "good" = 사도 됨 / "bad" = 말아야 함
     price   : 가격 표기 (예: "3만 원대")
     tags    : 카드에 붙는 짧은 특징 목록 (배열)
     note    : 한두 줄 설명 (없으면 생략)
     link    : 최저가·제휴 링크 (없으면 구매 버튼 숨김)
     blog    : 블로그 후기 링크 (없으면 버튼 숨김)
     video   : 유튜브·릴스 링크 (선택)
     date    : 판정일 YYYY-MM-DD
   ────────────────────────────────────────────────────────────── */
window.SALIM_PRODUCTS = [
  { ep: 12, name: "엔젤쿡 다용도 양면 스텐도마 (S 39×26cm)", verdict: "good", price: "1만 9,900원", tags: ["한 면 SUS304·한 면 바이오 플라스틱", "S 1.2kg·식세기 불가", "사진은 두 장·판매는 한 장"], note: "한 면은 SUS304 스테인리스, 반대 면은 바이오 플라스틱인 양면 도마입니다. 고기·생선은 스텐 면, 채소·과일은 플라스틱 면으로 나눠 쓸 수 있어요. S 39×26×1.3cm 1.2kg 19,900원(정가 49,000원, 59% 할인), L 46×31cm 23,900원, 로켓배송 무료배송에 리뷰 8,682건·평점 4.5·한 달 4,000명 이상 구매. 다만 스텐 면은 칼이 미끄러지고 쇳소리가 나며 플라스틱 면에는 칼집이 남고, 식기세척기는 안 되고 거치대도 없습니다. 사진엔 S·L 두 장이 나오지만 판매는 한 장입니다. 가격만 보면 원리버 18,200원, 후기 수로는 이쪽입니다.", link: "https://link.coupang.com/a/jmFWhrcjIa", video: "https://youtube.com/shorts/vSo3ucvMda8", date: "2026-12-10" },
  { ep: 11, name: "실리쿡 하프트레이 5개 (대 295×166×150mm)", verdict: "good", price: "1만 2,370원", tags: ["5개·1개당 2,474원", "높이 150mm 세워 수납", "뚜껑 없음·사이즈 1종"], note: "지퍼백·소분 봉투를 세워 꽂아 두는 냉동실 하프트레이. 12,370원(정가 24,500원, 49% 할인·와우쿠폰 3,300원)·로켓배송 무료배송, 리뷰 13,531건·한 달 600명 이상 구매. 다만 뚜껑이 없어 냄새가 섞이고 위에 무거운 걸 쌓기 어렵고, 사이즈는 대형 하나뿐에 식기세척기는 안 됩니다. 같은 5개가 코멧 11,210원이라 가격만 보면 그쪽, 지퍼백 세워 쓰는 용도라면 이쪽입니다.", link: "https://link.coupang.com/a/jk0WXq4JnU", video: "https://youtube.com/shorts/lUqaSSawG90", date: "2026-12-09" },
  { ep: 10, name: "락앤락 뉴 서포트 키친툴 세트 7종", verdict: "good", price: "2만 0,580원", tags: ["7종+회전 스탠드", "실리콘 재질", "최저가는 아님"], note: "국자·뒤집개·요리스푼·거품기·건지개 2종에 회전 스탠드까지 7종. 20,580원(정가 34,500원, 40% 할인)·무료배송, 리뷰 6,026건·평점 4.5·견고함 '아주 견고해요' 51%. 실리콘이라 코팅 냄비에 써도 긁히지 않습니다. 다만 같은 7종이 코멧 13,070원·lilive 14,830원에도 있어 이 제품이 7,510원 더 비쌉니다. 가격만 보면 그쪽, 브랜드와 후기를 보면 이쪽입니다.", link: "https://link.coupang.com/a/jjmcXw8ytM", video: "https://youtube.com/shorts/oY_qKc1udRo", date: "2026-12-08" },
  { ep: 9, name: "엠비코 라탄 가로세로 오픈 빨래바구니 60L (화이트)", verdict: "good", price: "1만 6,900원", tags: ["60L 세로형", "플립 뚜껑+통풍", "사진은 2개·판매는 1개"], note: "세탁기 옆 좁은 틈에 세워 두는 60L 세로형 바구니. 한 손으로 젖혀지는 뚜껑에 통풍 구멍, 겉면은 라탄 무늬 사출. 16,900원(정가 22,900원)·로켓배송 무료배송, 리뷰 1,666건·최고 평가 91%. 사진에 두 개가 나와도 판매는 1개이고, 바퀴는 없습니다.", link: "https://link.coupang.com/a/jhHJ3nKzkG", video: "https://youtube.com/shorts/rM--Zyih4Qk", date: "2026-12-07" },
  { ep: 8, name: "슈피겐 초슬림 에어스킨 맥핏 클리어화이트 (갤럭시Z 폴드8)", verdict: "good", price: "3만 3,900원", tags: ["Qi2 20W 인증 맥세이프", "폴리카보네이트 클리어", "힌지 커버 없음"], note: "접었을 때 두께를 거의 안 먹는 클리어 맥세이프 케이스. Qi2 20W 인증에 4점 이상 리뷰 95%(12,043건·평점 4.79). 다만 전면 측면 검은 양면테이프와 삼성 정품보다 약한 자력은 감안하세요. 33,900원에 배송비 3,000원 별도(5만 원 이상 무료).", link: "https://naver.me/xsZ2r0KU", video: "https://youtube.com/shorts/U71iV_LIo5A", date: "2026-12-06" },
  { ep: 7, name: "도루코 슬릭 모션 핸들팩(2up)", verdict: "good", price: "9,900원(와우회원가)", tags: ["핸들 1개+면도날 2개", "모델 SXF2002", "얇은 특수 코팅 날"], note: "면도기 핸들 1개에 전용 면도날 2개 구성(모델 SXF2002)입니다. 얇은 두께에 강력한 코팅을 입힌 특수 날로 자극을 줄인 슬릭 모션 모델. 쿠팡 9,900원은 와우회원 할인가이고 정가는 24,900원, 로켓배송·무료배송·내일 도착입니다. 마켓컬리 20,805원보다 저렴하지만 리필 날값은 따로 드니 함께 보세요.", link: "https://link.coupang.com/a/jf8MHC5KPQ", blog: "", video: "https://youtube.com/shorts/FRGHCx-dcrQ", date: "2026-12-05" },
  { ep: 6, name: "수납이야기 BT 밀폐 양념통 6P", verdict: "good", price: "2만 4,400원", tags: ["뚜껑 스푼 일체형", "실리콘 패킹 밀폐", "6개+스푼 6개+거치대"], note: "뚜껑에 전용 스푼이 붙어 있어 숟가락을 따로 찾지 않습니다. 실리콘 패킹에 원터치 잠금, 뚜껑 위는 평평한 수납면. 리뷰 2,476건·만족 리뷰 71%, 한 달 300명 이상 구매. 구성품 19개, 정가 26,500원에서 24,400원 무료배송.", link: "https://link.coupang.com/a/jcNujDuLS0", video: "https://www.youtube.com/shorts/CqSwEyi-YMg", date: "2026-12-04" },
  { ep: 5, name: "디어커스 화장실 물기제거 길이조절 피니셔 스퀴지", verdict: "good", price: "1만 7,900원", tags: ["길이 81~124cm", "이중 실리콘 날", "180도 회전 헤드"], note: "서서 밀어 바닥 물기를 빼는 길이조절 스퀴지. 헤드 37cm에 실리콘 날 두 겹, 헤드를 떼면 핸디형으로도 씁니다. 쿠팡 17,900원·로켓배송 무료배송, 리뷰 1,425건·한 달 5,000명 이상 구매. 팔에 힘이 더 든다는 후기와 철제 봉 녹 우려는 감안하세요.", link: "https://link.coupang.com/a/jf8GHks4rs", blog: "https://blog.naver.com/flylhs0420/224502935783", video: "https://www.youtube.com/shorts/0BVyPiEbVGM", date: "2026-12-03" },
  { ep: 4, name: "L2 퀵그립 밀대 이지 프로 원터치 탭", verdict: "good", price: "2만 4,900원", tags: ["손 안 대고 장착", "원터치 탭", "청소포 호환"], note: "청소포를 발로 톡 눌러 끼우고 손잡이만 당기면 툭 떨어집니다. 리뷰 2,816건·평점 4.75. 봉 길이 조절이 연결식인 점은 감안하세요.", link: "https://naver.me/5dh8VIMw", blog: "https://blog.naver.com/flylhs0420/224501525437", video: "https://www.youtube.com/shorts/agBWqYCaNMI", date: "2026-12-02" },
  { ep: 3, name: "1+1 실바트 까리노 인덕션 사각팬 18cm", verdict: "good", price: "4만 9,900원", tags: ["계란말이 사각팬", "1+1 구성", "인덕션 사용가능"], note: "계란말이가 부서지는 건 팬이 둥글어서입니다. 18cm 사각팬 두 개 1+1, 인덕션 사용가능, 국산. 쿠팡 49,900원(쿠폰 적용 시 44,910원, 1개당 2만 2,455원)·무료배송·내일 도착. 코팅 내구성은 후기가 갈립니다.", link: "https://link.coupang.com/a/jf8DutK5QG", blog: "https://blog.naver.com/flylhs0420/224500029910", video: "https://www.youtube.com/shorts/aeed1qRt1FM", date: "2026-12-01" },
  { ep: 2, name: "듀플렉스 무드등 통세척 가습기 3.5L DP-G50UH", verdict: "good", price: "2만 원대", tags: ["3.5L 대용량", "통세척", "무드등"], note: "하루 한 번 채우면 하루 종일 가는 3.5L. 다이얼 조절에 360도 노즐. 다만 '무음은 아니다'는 후기가 있습니다.", link: "https://naver.me/xXniE1Nv", blog: "https://blog.naver.com/flylhs0420/224498657830", video: "https://www.youtube.com/shorts/9sU4-yNsAW4", date: "2026-11-30" },
  { ep: 1, name: "핏에이블 롱패드 문틀철봉", verdict: "good", price: "3만 원대", tags: ["문 닫고 사용 가능"], note: "문틀에 걸어 쓰는 롱패드 철봉. 좁은 집에서도 문을 닫고 쓸 수 있는지가 이 제품의 관건이었습니다.", link: "https://naver.me/xwoAtHRm", blog: "https://blog.naver.com/flylhs0420/224497286316", video: "", date: "2026-11-29" },
];
