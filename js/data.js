/* ============================================================
   포트폴리오 내용 데이터
   - 이름, 이메일, 전화번호, 프로필 사진은 임시값입니다. 아래 profile 항목을 교체하세요.
   - 경력 내용은 노션 「포트폴리오」 원본을 기준으로 정리했습니다.
   ============================================================ */
window.PORTFOLIO = {
  profile: {
    name: "홍길동",                      // 임시값: 실제 이름으로 교체
    role: "퍼포먼스 마케터",
    email: "example@email.com",          // 임시값: 실제 이메일로 교체
    phone: "010-0000-0000",              // 임시값: 실제 전화번호로 교체
    photo: "images/profile-placeholder.svg" // 임시값: 실제 사진 파일 경로로 교체
  },

  headline: "바이럴로 정성적 과정을, 퍼포먼스 마케팅으로 정량적 결과를 만들었습니다.",

  summary: [
    "에이전시 경험으로 실행력을, 인하우스 경험으로 통찰력을 배웠습니다.",
    "바이럴로 정성적 과정을, 퍼포먼스 마케팅으로 정량적 결과를 만들었습니다.",
    "플레이어로서 실력을, 매니저로서 책임감을 길렀습니다."
  ],

  metrics: [
    { value: "504%",    label: "평균 ROAS",        note: "퍼포먼스 팀 창설 후 23개월 · 하루플란트치과의원" },
    { value: "1,090%",  label: "최고 ROAS",        note: "하루플란트치과의원" },
    { value: "+324.2%", label: "월평균 DB 증가",   note: "285건 → 1,209건 · 라이브치과병원" },
    { value: "+1,086.4%", label: "블로그 월 조회수 증가", note: "250건 → 2,966건 · 오월의나무" }
  ],

  careers: [
    {
      id: "haruplant", name: "하루플란트치과의원", star: true,
      type: "인하우스", positions: ["퍼포먼스 마케터"],
      months: 28, period: "2023.08 ~ 2025.11",
      media: ["Meta", "당근", "TikTok", "Google", "Toss", "KAKAO", "NAVER"],
      tasks: ["매체 운영", "고객DB 확보", "미디어 믹스", "광고 제작", "팀 워크시트 관리"],
      tools: ["포토샵", "프리미어", "구글 워크스페이스", "엑셀", "워드", "파워포인트", "Visual Studio Code", "Filezilla", "GA"],
      extra: ["TM 매니징", "대행사 핸들링", "FTP 웹 수정", "가비아 서버관리", "GTM 설치", "GA 설치"],
      intro: "서울 강남구 소재 700평 규모 대형 치과로 임플란트 주력. 라미네이트, 일반진료, 치아교정도 진행. 23년 5월 분당에서 강남 이전 후 월 매출 25억~35억.",
      highlights: [
        "퍼포먼스 팀 창설 후 23개월 평균 ROAS 504%, 최고 ROAS 1,090%",
        "DB 단가 55,000~65,000원 유지 (임플란트)"
      ],
      details: [
        { title: "매체 운영", items: [
          "온라인 광고 매체 서치, 광고 소재 제작, 매체 세팅, 데이터 분석",
          "메이저 광고 매체(메타, 틱톡, 구글, 당근, 카카오, 네이버 등) 세팅부터 운영까지 A to Z",
          "매체 세팅 이후 직접 이미지·영상 소재를 제작해 광고 라이브",
          "매월 결산 후 데이터 분석에 따른 미디어 믹스 제공"
        ]},
        { title: "팀 업무용 워크시트", items: [
          "팀 업무용 워크시트 제작, 세팅 및 교육 (실무자용 데일리시트, 보고용 대시보드, 데이터 시각화 자료)",
          "대시보드: 웹 시트라 출력이 필요 없고, 피보고자가 상시 열람 가능. 결산 데이터 요약",
          "데일리시트: 매체별 소진금액부터 구매단가, ROAS까지 모두 추적 가능",
          "한 페이지 결산 자료: 한 페이지로 운영 매체 데이터를 모두 파악",
          "매체별 DB 수량 및 결과 비율 정리"
        ]},
        { title: "매니지먼트", items: [
          "TM(텔레마케터) 관리, 대행사 핸들링, HTML 페이지 및 FTP 서버 관리",
          "TM 콜 통계 시트 제작, 상담사 간 의견 조율, 스케줄에 따른 DB 분배 조율",
          "병원 홈페이지 및 랜딩페이지 코드 관리, 서버·도메인 연장, Google Apps Script 작성",
          "대행사 핸들링 및 커뮤니케이션"
        ]}
      ],
      worksLabel: "워크시트 · 랜딩페이지"
    },
    {
      id: "live", name: "라이브치과병원", star: true,
      type: "인하우스", positions: ["퍼포먼스 마케터", "바이럴 마케터"],
      months: 13, period: "2022.05 ~ 2023.05",
      media: ["Meta", "당근", "TikTok", "Google", "KAKAO", "NAVER"],
      tasks: ["매체 운영", "고객DB 확보", "미디어 믹스", "광고 제작", "SNS 채널 관리", "블로그 포스팅"],
      tools: ["포토샵", "프리미어", "구글 워크스페이스", "엑셀", "워드", "파워포인트", "Visual Studio Code", "Filezilla", "GA"],
      extra: ["TM 매니징", "대행사 핸들링", "FTP 웹 수정", "GTM 설치", "GA 설치", "영상촬영", "영상편집"],
      intro: "서울 강남구 소재 병원급 치과로 강남점·인천점 2곳 운영. 치과 외 구강 용품 커머스 사업도 진행.",
      highlights: [
        "담당 전 6개월 월평균 DB 285건 → 담당 후 6개월 월평균 1,209건 (월평균 DB 324.2% 증가)"
      ],
      details: [
        { title: "매체 운영", items: [
          "온라인 광고 매체 서치, 광고 소재 제작, 매체 세팅, 데이터 분석",
          "메이저 광고 매체(메타, 틱톡, 구글, 당근, 카카오, 네이버 등) 세팅부터 운영까지 A to Z",
          "매체 세팅 이후 직접 이미지·영상 소재를 제작해 광고 라이브",
          "매월 결산 후 데이터 분석에 따른 미디어 믹스 제공"
        ]},
        { title: "팀 업무용 워크시트", items: [
          "실무자용 데일리시트와 피보고자용 대시보드 등 데이터 시각화 및 분석"
        ]},
        { title: "SNS 채널과 콘텐츠", items: [
          "본원 SNS 채널 관리 및 콘텐츠 제작",
          "병원 소식, 이벤트, 기타 콘텐츠 기획 및 제작, 채널 관리"
        ]},
        { title: "영상 촬영과 편집", items: [
          "유튜브 영상 촬영 및 편집",
          "신입 치과위생사 채용공고 활용 영상 콘텐츠: 롱폼 1건, 숏폼 2건 촬영·편집"
        ]}
      ],
      worksLabel: "영상 3건"
    },
    {
      id: "jangdeok", name: "장덕한방병원", star: false,
      type: "인하우스", positions: ["퍼포먼스 마케터", "바이럴 마케터"],
      months: 9, period: "2021.09 ~ 2022.05",
      media: ["Meta", "Google", "NAVER"],
      tasks: ["SNS 채널 관리", "블로그 포스팅", "매체 운영"],
      tools: ["포토샵", "엑셀", "워드", "파워포인트", "GA"],
      extra: ["대행사 핸들링"],
      intro: "서울 서초구 소재 대형 한의원. 관절 분야 주력. 다양한 진료과를 창설한 양한방 협진 한의원.",
      highlights: [
        "바이럴 마케터로 입사해 병원 블로그 키워드 상위노출 작업 및 운영",
        "근무 말미 퍼포먼스 마케터로 전향"
      ],
      details: [
        { title: "블로그와 채널 운영", items: [
          "블로그 운영, 상위노출 형식 포스팅, 원고 작성, 채널 관리",
          "상위노출 대행사 및 블로그 원고 아르바이트 인원 핸들링",
          "자필후기 및 온라인 VOC 관리"
        ]}
      ],
      worksLabel: ""
    },
    {
      id: "omoon", name: "오월의나무", star: true,
      type: "에이전시", positions: ["바이럴 마케터"],
      months: 9, period: "2020.09 ~ 2021.05",
      media: ["NAVER"],
      tasks: ["블로그 포스팅", "SNS 채널 관리"],
      tools: ["포토샵", "엑셀", "워드", "파워포인트"],
      extra: ["대행사 핸들링"],
      intro: "서울 강남구 소재 광고 대행사로 병의원 위주 클라이언트 상대. 네이버 상위노출, SNS 운영 대행 등 바이럴 채널 관련 대행 업무 주력.",
      highlights: [
        "C 피부과 인스타그램 콘텐츠 기획 및 제작: 팔로워 20.3% 증가 (2020.11 ~ 2021.05)",
        "B 내과 네이버 블로그 육성: 월 조회수 250건 → 2,966건, 1,086.4% 증가 (2020.08 ~ 2021.04)"
      ],
      details: [
        { title: "운영 대행", items: [
          "업체 블로그와 SNS 운영 대행, 상위노출 형식 포스팅, 원고 작성, 채널 관리",
          "업체 5~6곳 멀티 커뮤니케이션"
        ]}
      ],
      worksLabel: ""
    },
    {
      id: "wikipark", name: "위키파크", star: false,
      type: "인하우스", positions: ["바이럴 마케터"],
      months: 4, period: "2020.02 ~ 2020.05",
      media: ["NAVER"],
      tasks: ["블로그 포스팅", "SNS 채널 관리"],
      tools: ["포토샵", "엑셀", "워드", "파워포인트"],
      extra: [],
      intro: "영유아용 보드게임·교구 커머스 사업체로 「공간27」이라는 쇼핑몰 운영.",
      highlights: [
        "자사 블로그 이웃수 24% 증가",
        "인스타그램 팔로워 10% 증가"
      ],
      details: [
        { title: "채널 운영", items: [
          "자체 블로그 및 SNS 채널 관리",
          "제품 체험단 관리 및 이벤트 진행"
        ]}
      ],
      worksLabel: ""
    },
    {
      id: "bbs", name: "대구불교방송 BBS", star: false,
      type: "인하우스", positions: ["FD 보조"],
      months: 5, period: "2019.06 ~ 2019.11",
      media: [],
      tasks: ["현장 FD", "사무보조"],
      tools: ["포토샵", "엑셀", "워드", "파워포인트"],
      extra: [],
      intro: "불교방송 BBS의 대구 본부. 방송통신사업 및 불교 오프라인 행사 진행.",
      highlights: [],
      details: [
        { title: "주요 업무", items: [
          "현장 FD 및 사무보조 진행",
          "행사 참여 인력 컨택 및 지역 행사 포스터 제작"
        ]}
      ],
      worksLabel: ""
    }
  ],

  works: {
    worksheets: [
      { src: "images/worksheet-1-kpi-dashboard.webp",        title: "KPI 대시보드",     caption: "월별 광고비·DB·예약률 표와 ROAS, DB, 예약률 그래프" },
      { src: "images/worksheet-2-channel-performance.webp",  title: "채널별 광고 성과", caption: "메타, 당근, 틱톡, 토스, 네이버 SA 등 채널별 광고비·DB·DB단가·매출액·ROAS" },
      { src: "images/worksheet-3-monthly-report.webp",       title: "월 KPI 결산 보고서", caption: "한 페이지로 모든 운영 매체를 파악하는 결산 자료" },
      { src: "images/worksheet-4-daily-db-sheet.webp",       title: "데일리 DB 콜 시트", caption: "채널별 DB·연결·예약·내원과 예약률, 내원율 추적" }
    ],
    worksheetNote: "실제 수치는 비공개를 위해 흐리게 처리했습니다. 하루플란트치과의원 재직 시 제작한 팀 업무용 시트입니다.",
    landing: {
      title: "라미네이트 기획 랜딩페이지",
      desc: "광고용 모바일 랜딩페이지와 소재 제작 레퍼런스입니다. 아래 버튼으로 원본 페이지를 열 수 있습니다.",
      url: "https://www.mediacounterads.com/ads/Laminate/T_1180.html"
    },
    videos: [
      { id: "OTpdI8W_uoQ", kind: "long",  title: "치과 실습생들의 솔직한 인터뷰! (롱폼)", url: "https://youtu.be/OTpdI8W_uoQ" },
      { id: "7IRi5R4Ofy4", kind: "short", title: "치과 실습생 속마음 들킴 (숏폼)",       url: "https://youtube.com/shorts/7IRi5R4Ofy4" },
      { id: "0P_4oyS0WuI", kind: "short", title: "진심 튀어나온 실습생 (숏폼)",           url: "https://youtube.com/shorts/0P_4oyS0WuI" }
    ],
    videoNote: "라이브치과병원 공식 채널에 게시된 영상입니다. 실습생의 자발적 참여로 촬영되었습니다.",
    blog: {
      title: "입사 초 네이버 블로그 작성글",
      desc: "링크 준비 중입니다.",
      url: ""   // 주소가 생기면 여기에 입력하세요. 입력하면 버튼이 자동으로 표시됩니다.
    }
  }
};
