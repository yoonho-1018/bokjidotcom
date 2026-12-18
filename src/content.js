export const content = {
  header: {
    logo: '복지콕',
    homeLabel: '복지콕 홈으로 이동',
    navigationLabel: '페이지 섹션',
    cta: '오픈 알림 받기',
    links: [
      { label: '문제', href: '#problem' },
      { label: '해결책', href: '#solution' },
      { label: '이용 방법', href: '#how' },
      { label: '자주 묻는 질문', href: '#faq' },
      { label: '약속', href: '#promise' },
    ],
  },
  hero: {
    eyebrow: '복지콕 맞춤 지원금 알림',
    title: '몰라서 못 받은 지원금, 이제 그만',
    description:
      '정부, 지자체, 학교, 재단에 흩어진 장학금과 지원금. 조건을 한 번만 등록하면 나에게 해당되는 것만 이유와 함께 알려 드려요.',
    cta: '오픈 알림 받기',
    note: '대학생·사회초년생을 위한 맞춤 지원금 알림',
  },
  problem: {
    eyebrow: '놓치기 쉬운 지원금',
    title: '이런 적 있지 않나요?',
    cards: [
      {
        number: '01',
        title: '어디서 찾아야 할지 모르겠어요',
        description:
          '정부 사이트, 시청 공지, 학교 게시판, 장학재단까지. 공고가 너무 여러 곳에 흩어져 있어요.',
      },
      {
        number: '02',
        title: '내가 해당되는지 헷갈려요',
        description:
          '소득 구간, 거주 기간, 가구 형태, 학점까지. 조건을 읽어도 내가 받을 수 있는지 판단하기 어려워요.',
      },
      {
        number: '03',
        title: '알았을 땐 이미 마감이에요',
        description:
          '친구가 받았다는 얘기를 듣고 찾아보면, 신청 기간이 벌써 지나 있어요.',
      },
    ],
  },
  solution: {
    eyebrow: '복지콕의 해결 방법',
    title: '복지콕이 대신 찾아 드릴게요',
    cards: [
      {
        number: '01',
        title: '조건은 한 번만',
        description:
          '나이, 지역, 학적, 가구 형태 같은 기본 조건을 한 번 등록하면 끝이에요.',
      },
      {
        number: '02',
        title: '흩어진 공고를 한곳에',
        description:
          '정부, 지자체, 학교, 재단의 공고를 모아서 보여 드려요.',
      },
      {
        number: '03',
        title: '왜 해당되는지 쉽게',
        description:
          '복잡한 자격 조건을 쉬운 말로 풀어서, 나에게 해당되는 이유를 알려 드려요.',
      },
      {
        number: '04',
        title: '마감 전에 콕',
        description: '신청 기간이 끝나기 전에 미리 알림을 보내 드려요.',
      },
    ],
  },
  how: {
    eyebrow: '간단한 세 단계',
    title: '이렇게 쓰면 돼요',
    steps: [
      {
        number: '01',
        title: '내 조건 등록',
        description: '몇 가지 질문에 답하면 내 프로필이 만들어져요.',
      },
      {
        number: '02',
        title: '맞춤 공고 확인',
        description: '나에게 해당되는 지원금만 골라서 보여 드려요.',
      },
      {
        number: '03',
        title: '알림 받고 신청',
        description:
          '새 공고와 마감 소식을 알림으로 받고, 신청 페이지로 바로 이동해요.',
      },
    ],
  },
  faq: {
    eyebrow: '궁금한 점을 확인해 보세요',
    title: '자주 묻는 질문',
    items: [
      {
        question: '복지콕은 어떤 서비스인가요?',
        answer:
          '정부, 지자체, 학교, 재단의 장학금과 지원금 공고를 모아, 등록한 조건에 맞는 공고와 해당되는 이유를 알려 드리는 서비스예요.',
      },
      {
        question: '어떤 정보를 등록해야 하나요?',
        answer:
          '나이, 지역, 학적, 가구 형태 같은 기본 조건을 등록하면 돼요. 처음에는 기본 조건만 받고, 추가 정보를 제공할지는 직접 선택할 수 있어요.',
      },
      {
        question: '복지콕이 알려주면 지원금을 받을 수 있나요?',
        answer:
          '복지콕의 안내는 참고용이에요. 실제 지원 대상 여부와 선정은 각 기관의 심사로 결정되니, 안내에 함께 제공되는 원문 공고를 확인해 주세요.',
      },
    ],
  },
  waitlist: {
    eyebrow: '복지콕 오픈 소식을 가장 먼저 받아보세요',
    title: '오픈 알림 받기',
    description:
      '이메일을 등록하면 복지콕이 출시될 때 알려 드릴게요.',
    emailLabel: '이메일 주소',
    placeholder: '이메일 주소를 입력해 주세요',
    submit: '등록하기',
    error: '올바른 이메일 주소를 입력해 주세요.',
    done: '대기자로 등록되었어요. 오픈 소식을 알려 드릴게요.',
    duplicate: '이미 등록된 이메일 주소예요.',
    storageError:
      '이 브라우저에 등록 정보를 저장하지 못했어요. 브라우저 저장 공간을 확인해 주세요.',
    count: '이 브라우저에서 등록된 대기자: {count}명',
  },
  promise: {
    eyebrow: '안심하고 확인할 수 있도록',
    title: '복지콕의 약속',
    cards: [
      {
        number: '01',
        title: '필요한 정보만 물어볼게요',
        description:
          '처음에는 기본 조건만 받고, 더 알려 주실지는 직접 고를 수 있어요.',
      },
      {
        number: '02',
        title: '원문 공고로 연결해요',
        description: '모든 안내에는 기관의 원문 공고 링크를 함께 드려요.',
      },
      {
        number: '03',
        title: '최종 판단은 기관이 해요',
        description:
          '복지콕의 안내는 참고용이에요. 실제 선정 여부는 각 기관의 심사로 정해져요.',
      },
    ],
  },
  footer: {
    tagline: '복지콕 · 몰라서 못 받는 지원금이 없도록',
    notice:
      '복지콕은 현재 출시 준비 중인 서비스예요. 이 페이지는 사전 수요 조사를 위한 프로토타입이에요.',
    copyright: '© 2026 복지콕',
  },
}
