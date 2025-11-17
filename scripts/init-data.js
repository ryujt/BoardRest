const fs = require('fs')
const path = require('path')

const DATA_DIR = path.join(__dirname, '..', 'data')

// 데이터 디렉토리 생성
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR)
}

function writeData(filename, items) {
  const data = items.map(item => JSON.stringify(item)).join('\n')
  fs.writeFileSync(path.join(DATA_DIR, filename), data)
}

// 샘플 카테고리
const categories = [
  {
    id: '1',
    name: '공지사항',
    description: '중요한 공지사항을 확인하세요',
    createdAt: '2024-01-01T00:00:00.000Z'
  },
  {
    id: '2',
    name: '자유게시판',
    description: '자유롭게 이야기를 나눠보세요',
    createdAt: '2024-01-01T00:00:00.000Z'
  },
  {
    id: '3',
    name: '질문과답변',
    description: '궁금한 점을 질문하고 답변받으세요',
    createdAt: '2024-01-01T00:00:00.000Z'
  },
  {
    id: '4',
    name: '기술',
    description: '최신 기술 동향과 정보를 공유하세요',
    createdAt: '2024-01-01T00:00:00.000Z'
  },
  {
    id: '5',
    name: '프로젝트',
    description: '진행 중인 프로젝트를 소개하세요',
    createdAt: '2024-01-01T00:00:00.000Z'
  }
]

// 샘플 사용자
const users = [
  {
    id: '1',
    username: 'admin',
    email: 'admin@example.com',
    name: '관리자',
    bio: '시스템 관리자입니다',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
    createdAt: '2024-01-01T00:00:00.000Z'
  },
  {
    id: '2',
    username: 'john_doe',
    email: 'john@example.com',
    name: 'John Doe',
    bio: '풀스택 개발자입니다',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john',
    createdAt: '2024-01-15T00:00:00.000Z'
  },
  {
    id: '3',
    username: 'jane_smith',
    email: 'jane@example.com',
    name: 'Jane Smith',
    bio: 'UI/UX 디자이너',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jane',
    createdAt: '2024-01-20T00:00:00.000Z'
  },
  {
    id: '4',
    username: 'dev_kim',
    email: 'kim@example.com',
    name: '김개발',
    bio: '백엔드 개발자입니다',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=kim',
    createdAt: '2024-02-01T00:00:00.000Z'
  },
  {
    id: '5',
    username: 'design_lee',
    email: 'lee@example.com',
    name: '이디자인',
    bio: '프론트엔드 개발자',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lee',
    createdAt: '2024-02-10T00:00:00.000Z'
  }
]

// 샘플 게시글
const posts = [
  {
    id: '1001',
    title: '새로운 REST API 서버가 오픈되었습니다!',
    content: '안녕하세요! BoardRest API 서버가 정식으로 오픈되었습니다. 많은 이용 부탁드립니다.',
    userId: '1',
    categoryId: '1',
    views: 1523,
    likes: 45,
    createdAt: '2024-03-01T09:00:00.000Z',
    updatedAt: '2024-03-01T09:00:00.000Z'
  },
  {
    id: '1002',
    title: 'React vs Vue: 어떤 프레임워크를 선택해야 할까요?',
    content: '프론트엔드 프레임워크를 선택하는데 고민이 많습니다. React와 Vue 중 어떤 것을 선택해야 할까요? 경험담을 공유해주세요.',
    userId: '2',
    categoryId: '3',
    views: 876,
    likes: 23,
    createdAt: '2024-03-02T10:30:00.000Z',
    updatedAt: '2024-03-02T10:30:00.000Z'
  },
  {
    id: '1003',
    title: 'TypeScript 완벽 가이드',
    content: 'TypeScript를 처음 시작하시는 분들을 위한 완벽 가이드입니다. 기본 타입부터 고급 기능까지 다룹니다.',
    userId: '4',
    categoryId: '4',
    views: 2341,
    likes: 112,
    createdAt: '2024-03-03T14:20:00.000Z',
    updatedAt: '2024-03-03T14:20:00.000Z'
  },
  {
    id: '1004',
    title: 'Node.js 성능 최적화 팁',
    content: 'Node.js 애플리케이션의 성능을 향상시키는 다양한 방법들을 소개합니다. 메모리 관리, 비동기 처리, 클러스터링 등을 다룹니다.',
    userId: '4',
    categoryId: '4',
    views: 1654,
    likes: 89,
    createdAt: '2024-03-04T11:15:00.000Z',
    updatedAt: '2024-03-04T11:15:00.000Z'
  },
  {
    id: '1005',
    title: '오늘 날씨가 정말 좋네요!',
    content: '봄이 오는 것 같아요. 다들 좋은 하루 보내세요!',
    userId: '3',
    categoryId: '2',
    views: 234,
    likes: 12,
    createdAt: '2024-03-05T08:00:00.000Z',
    updatedAt: '2024-03-05T08:00:00.000Z'
  },
  {
    id: '1006',
    title: 'REST API 디자인 베스트 프랙티스',
    content: 'RESTful API를 설계할 때 지켜야 할 베스트 프랙티스들을 정리했습니다. URL 설계, HTTP 메서드 사용, 상태 코드 등을 다룹니다.',
    userId: '2',
    categoryId: '4',
    views: 1892,
    likes: 95,
    createdAt: '2024-03-06T13:40:00.000Z',
    updatedAt: '2024-03-06T13:40:00.000Z'
  },
  {
    id: '1007',
    title: 'Git 브랜치 전략 소개',
    content: 'Git Flow, GitHub Flow, GitLab Flow 등 다양한 브랜치 전략을 비교 분석합니다.',
    userId: '5',
    categoryId: '4',
    views: 1234,
    likes: 67,
    createdAt: '2024-03-07T15:20:00.000Z',
    updatedAt: '2024-03-07T15:20:00.000Z'
  },
  {
    id: '1008',
    title: '초보 개발자를 위한 조언',
    content: '개발을 시작한지 5년이 된 개발자로서 초보 개발자분들에게 조언을 드리고자 합니다.',
    userId: '2',
    categoryId: '2',
    views: 3421,
    likes: 156,
    createdAt: '2024-03-08T09:30:00.000Z',
    updatedAt: '2024-03-08T09:30:00.000Z'
  },
  {
    id: '1009',
    title: 'Docker와 Kubernetes 입문',
    content: '컨테이너 기술과 오케스트레이션에 대해 알아봅니다. 실전 예제와 함께 설명합니다.',
    userId: '4',
    categoryId: '4',
    views: 2145,
    likes: 101,
    createdAt: '2024-03-09T16:00:00.000Z',
    updatedAt: '2024-03-09T16:00:00.000Z'
  },
  {
    id: '1010',
    title: '오픈소스 프로젝트 참여하기',
    content: '오픈소스 프로젝트에 처음 기여하는 방법을 단계별로 안내합니다.',
    userId: '5',
    categoryId: '5',
    views: 876,
    likes: 43,
    createdAt: '2024-03-10T10:10:00.000Z',
    updatedAt: '2024-03-10T10:10:00.000Z'
  },
  {
    id: '1011',
    title: 'MongoDB vs PostgreSQL 비교',
    content: 'NoSQL과 RDBMS 중 어떤 것을 선택해야 할까요? 각각의 장단점을 비교합니다.',
    userId: '4',
    categoryId: '3',
    views: 1567,
    likes: 78,
    createdAt: '2024-03-11T14:25:00.000Z',
    updatedAt: '2024-03-11T14:25:00.000Z'
  },
  {
    id: '1012',
    title: 'CSS Grid vs Flexbox',
    content: 'CSS 레이아웃 기술인 Grid와 Flexbox의 차이점과 사용 사례를 설명합니다.',
    userId: '3',
    categoryId: '4',
    views: 1342,
    likes: 65,
    createdAt: '2024-03-12T11:45:00.000Z',
    updatedAt: '2024-03-12T11:45:00.000Z'
  },
  {
    id: '1013',
    title: '주말에 코딩하기 좋은 프로젝트 추천',
    content: '주말에 혼자 또는 팀으로 해볼만한 재미있는 프로젝트 아이디어를 공유합니다.',
    userId: '2',
    categoryId: '2',
    views: 2134,
    likes: 87,
    createdAt: '2024-03-13T08:20:00.000Z',
    updatedAt: '2024-03-13T08:20:00.000Z'
  },
  {
    id: '1014',
    title: 'JavaScript ES2024 새로운 기능',
    content: 'JavaScript의 최신 버전에 추가된 새로운 기능들을 소개합니다.',
    userId: '5',
    categoryId: '4',
    views: 1876,
    likes: 92,
    createdAt: '2024-03-14T13:00:00.000Z',
    updatedAt: '2024-03-14T13:00:00.000Z'
  },
  {
    id: '1015',
    title: '원격근무 개발자의 하루',
    content: '재택근무하는 개발자의 일상과 생산성 유지 팁을 공유합니다.',
    userId: '3',
    categoryId: '2',
    views: 987,
    likes: 45,
    createdAt: '2024-03-15T09:40:00.000Z',
    updatedAt: '2024-03-15T09:40:00.000Z'
  }
]

// 샘플 댓글
const comments = [
  {
    id: '2001',
    postId: '1001',
    userId: '2',
    content: '축하합니다! 잘 사용하겠습니다.',
    createdAt: '2024-03-01T10:00:00.000Z'
  },
  {
    id: '2002',
    postId: '1001',
    userId: '3',
    content: '드디어 오픈했군요. 기대됩니다!',
    createdAt: '2024-03-01T11:30:00.000Z'
  },
  {
    id: '2003',
    postId: '1002',
    userId: '4',
    content: 'React를 추천드립니다. 커뮤니티가 더 크고 자료도 많습니다.',
    createdAt: '2024-03-02T11:00:00.000Z'
  },
  {
    id: '2004',
    postId: '1002',
    userId: '5',
    content: 'Vue가 더 배우기 쉽습니다. 초보자라면 Vue를 추천해요.',
    createdAt: '2024-03-02T12:15:00.000Z'
  },
  {
    id: '2005',
    postId: '1003',
    userId: '2',
    content: '정말 유용한 가이드네요. 감사합니다!',
    createdAt: '2024-03-03T15:00:00.000Z'
  },
  {
    id: '2006',
    postId: '1003',
    userId: '3',
    content: 'TypeScript 처음 배우는데 도움이 많이 됐어요.',
    createdAt: '2024-03-03T16:20:00.000Z'
  },
  {
    id: '2007',
    postId: '1004',
    userId: '5',
    content: '성능 최적화 팁 잘 봤습니다. 실무에 바로 적용해보겠습니다.',
    createdAt: '2024-03-04T12:00:00.000Z'
  },
  {
    id: '2008',
    postId: '1005',
    userId: '1',
    content: '좋은 하루 되세요!',
    createdAt: '2024-03-05T09:00:00.000Z'
  },
  {
    id: '2009',
    postId: '1006',
    userId: '4',
    content: 'REST API 디자인할 때 참고하면 좋을 것 같습니다.',
    createdAt: '2024-03-06T14:00:00.000Z'
  },
  {
    id: '2010',
    postId: '1007',
    userId: '2',
    content: 'Git Flow를 주로 사용하고 있는데, GitHub Flow도 한번 시도해봐야겠네요.',
    createdAt: '2024-03-07T16:00:00.000Z'
  },
  {
    id: '2011',
    postId: '1008',
    userId: '3',
    content: '초보 개발자입니다. 큰 도움이 되었습니다!',
    createdAt: '2024-03-08T10:00:00.000Z'
  },
  {
    id: '2012',
    postId: '1008',
    userId: '5',
    content: '공감되는 내용이 많네요. 저도 초보 때 이런 조언을 들었으면 좋았을텐데...',
    createdAt: '2024-03-08T11:30:00.000Z'
  },
  {
    id: '2013',
    postId: '1009',
    userId: '2',
    content: 'Docker는 사용해봤는데 Kubernetes는 아직 어렵네요.',
    createdAt: '2024-03-09T17:00:00.000Z'
  },
  {
    id: '2014',
    postId: '1010',
    userId: '4',
    content: '오픈소스 기여를 시작하고 싶었는데 좋은 정보 감사합니다.',
    createdAt: '2024-03-10T11:00:00.000Z'
  },
  {
    id: '2015',
    postId: '1011',
    userId: '3',
    content: 'PostgreSQL 사용자인데 MongoDB도 공부해봐야겠어요.',
    createdAt: '2024-03-11T15:00:00.000Z'
  },
  {
    id: '2016',
    postId: '1012',
    userId: '5',
    content: 'Grid와 Flexbox를 같이 사용하면 정말 강력하죠!',
    createdAt: '2024-03-12T12:30:00.000Z'
  },
  {
    id: '2017',
    postId: '1013',
    userId: '1',
    content: '좋은 프로젝트 아이디어네요. 한번 도전해보고 싶습니다.',
    createdAt: '2024-03-13T09:00:00.000Z'
  },
  {
    id: '2018',
    postId: '1014',
    userId: '4',
    content: 'ES2024 기능들이 정말 유용해 보입니다!',
    createdAt: '2024-03-14T14:00:00.000Z'
  },
  {
    id: '2019',
    postId: '1015',
    userId: '2',
    content: '저도 재택근무 중인데 공감되는 내용이 많네요.',
    createdAt: '2024-03-15T10:30:00.000Z'
  },
  {
    id: '2020',
    postId: '1015',
    userId: '5',
    content: '생산성 팁 잘 봤습니다. 바로 적용해볼게요!',
    createdAt: '2024-03-15T11:00:00.000Z'
  }
]

// 데이터 저장
writeData('categories.jsonl', categories)
writeData('users.jsonl', users)
writeData('posts.jsonl', posts)
writeData('comments.jsonl', comments)

console.log('✅ 샘플 데이터가 성공적으로 생성되었습니다!')
console.log(`📁 데이터 위치: ${DATA_DIR}`)
console.log(`📊 생성된 데이터:`)
console.log(`   - 카테고리: ${categories.length}개`)
console.log(`   - 사용자: ${users.length}개`)
console.log(`   - 게시글: ${posts.length}개`)
console.log(`   - 댓글: ${comments.length}개`)
