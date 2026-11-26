// 책 정보는 이 배열에서 관리합니다. 책을 추가할 때 같은 형식으로 한 항목을 더 작성하세요.
export const books = [
  { id: 'poem', title: '빨강의 자서전', author: '앤 카슨', genre: 'poetry', genreLabel: '시/산문', image: '/assets/books/red-poem.jpg', description: '사랑의 기억과 상실을 섬세한 언어로 풀어내는 독특한 시적 이야기입니다.' },
  { id: 'short', title: '짧은 이야기들', author: '앤 카슨', genre: 'fiction', genreLabel: '소설/문학', image: '/assets/books/short-stories.jpg', description: '짧은 문장 안에 담긴 감정과 생각을 천천히 음미해 보는 책입니다.' },
  { id: 'trend', title: '트렌드 코리아 2027', author: '김난도 외', genre: 'business', genreLabel: '경제/경영', image: '/assets/books/trend-korea.jpg', description: '다가오는 소비와 사회의 변화를 읽고 내일의 흐름을 살펴봅니다.' },
  { id: 'mind', title: '마음의 여백력', author: '조민아, 이정희 외', genre: 'essay', genreLabel: '에세이', image: '/assets/books/mind-journey.jpg', description: '복잡한 일상 속에서 나만의 속도를 찾고 마음을 돌보는 에세이입니다.' },
  { id: 'invest', title: '인생을 바꾸는 투자학개론', author: '현승호', genre: 'business', genreLabel: '경제/경영', image: '/assets/books/investing.jpg', description: '돈과 삶을 바라보는 관점을 바꾸고 작은 실천을 시작하도록 돕습니다.' },
  { id: 'haruki', title: '가호', author: '무라카미 하루키', genre: 'fiction', genreLabel: '소설', image: '/assets/books/haruki.jpg', description: '일상의 틈에서 만나는 낯선 감정과 기억을 따라가는 문학 작품입니다.' },
  { id: 'wisdom', title: '지혜의 기술', author: '발타자르 그라시안', genre: 'humanities', genreLabel: '사회/인문', image: '/assets/books/today-wisdom.jpg', description: '삶과 관계에서 더 나은 판단을 내리는 데 도움이 되는 지혜를 전합니다.' },
  { id: 'quiet', title: '조용한 하루의 기록', author: '북바이브 편집팀', genre: 'essay', genreLabel: '에세이', image: '/assets/books/mind-journey.jpg', description: '잠시 멈춰 오늘의 마음을 기록하고 일상의 작은 기쁨을 발견해 보세요.' },
  { id: 'reading', title: '문장을 읽는 시간', author: '북바이브 편집팀', genre: 'humanities', genreLabel: '사회/인문', image: '/assets/books/short-stories.jpg', description: '좋은 문장을 통해 생각의 폭을 넓히고 책 읽는 즐거움을 되찾습니다.' },
];

export const genres = [
  { key: 'all', label: '전체 보기' },
  { key: 'essay', label: '에세이' },
  { key: 'poetry', label: '시/산문' },
  { key: 'fiction', label: '소설/문학' },
  { key: 'business', label: '경제/경영' },
  { key: 'humanities', label: '사회/인문' },
];

export const tracks = [
  { title: '〈 Calm Evening · A Quiet Study 〉', image: '/assets/bgm/bgm-study.png', alt: '조명이 켜진 아늑한 서재', label: '잔잔한 서재 음악 선택', description: '고요한 서재에서 책장을 넘기는 듯한 차분한 분위기의 플레이리스트입니다.' },
  { title: '〈 Bill Evans Trio - “My Foolish Heart” 〉', image: '/assets/bgm/bgm-window.png', alt: '창가에 놓인 책과 따뜻한 카페 풍경', label: '창가의 북카페 음악 선택', description: '비 오는 날의 창가와 잘 어울리는 부드러운 재즈 피아노 선율입니다.\n편안하고 여유 있는 박자와 따뜻한 연주가 책장의 풍경과 마음속 쉼표를 만들어 줍니다.' },
  { title: '〈 Sunlit Cafe · Soft Jazz 〉', image: '/assets/bgm/bgm-cafe.png', alt: '햇살이 드는 북카페', label: '햇살 가득한 카페 음악 선택', description: '햇살 가득한 카페에서 여유를 즐기는 듯한 포근한 재즈 분위기를 담았습니다.' },
];

export const interests = ['에세이', '시/산문', '소설/문학', '경제/경영', '사회/인문'];
