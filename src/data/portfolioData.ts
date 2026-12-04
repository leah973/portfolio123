export type Language = 'vi' | 'en';
export type FilterCategory = 'all' | 'social' | 'campaign' | 'event';
export type WorkflowTabKey = 'social' | 'pr' | 'campaign';
export type ToneKey = 'student' | 'corporate' | 'genz';
export type CaseStudyKey =
  | 'ftu-business'
  | 'loreal-brandstorm'
  | 'digital-mkt-project'
  | 'ftu-ieib';

export interface ProjectItem {
  id: CaseStudyKey;
  period: string;
  accentHex: string;
  categories: Array<'social' | 'campaign' | 'event'>;
  categoryLabel: string;
  role: string;
  title: string;
  summary: string;
  tags: string[];
  deliverables: string[];
}

export interface SimulatorOutput {
  hook: string;
  body: string;
  cta: string;
  visualCue: string;
}

export interface WorkflowTabContent {
  channel: string;
  title: string;
  desc: string;
  checklist: string[];
  tones: Record<ToneKey, SimulatorOutput>;
}

export interface CaseStudyDetail {
  kicker: string;
  title: string;
  sub: string;
  context: string;
  actions: string[];
  deliverables: string[];
  skills: string[];
}

export interface SkillLinkItem {
  name: string;
  category: string;
  relatedCases: CaseStudyKey[];
  note: string;
}

export interface PortfolioLocaleContent {
  skip: string;
  nav: {
    about: string;
    works: string;
    simulator: string;
    background: string;
    contact: string;
  };
  toolbar: {
    searchPlaceholder: string;
    searchButton: string;
    exportPdf: string;
    langSwitchLabel: string;
  };
  hero: {
    eyebrow: string;
    name: string;
    subHeadline: string;
    ctaWorks: string;
    ctaEmail: string;
    locationOnly: string;
    quote: string;
    dossierTabs: {
      overview: string;
      courses: string;
      channels: string;
    };
    dossierOverview: Array<{ label: string; value: string }>;
    dossierCourses: string[];
    dossierChannels: Array<{ name: string; focus: string }>;
    metrics: Array<{ value: string; label: string; detail: string }>;
  };
  about: {
    kicker: string;
    title: string;
    desc: string;
    pillars: Array<{
      num: string;
      title: string;
      text: string;
      highlight: string;
    }>;
  };
  works: {
    kicker: string;
    title: string;
    searchPlaceholder: string;
    emptyState: string;
    clearFilters: string;
    filters: Array<{ key: FilterCategory; label: string }>;
    viewDetail: string;
    items: ProjectItem[];
  };
  simulator: {
    kicker: string;
    title: string;
    desc: string;
    formatLabel: string;
    toneLabel: string;
    copyPreview: string;
    tabs: Array<{ key: WorkflowTabKey; label: string }>;
    tones: Array<{ key: ToneKey; label: string }>;
    labels: {
      hook: string;
      body: string;
      cta: string;
      visual: string;
      checklist: string;
    };
    tabContent: Record<WorkflowTabKey, WorkflowTabContent>;
  };
  bg: {
    kicker: string;
    title: string;
    tabs: {
      timeline: string;
      skills: string;
    };
    eduTitle: string;
    education: Array<{
      period: string;
      institution: string;
      sub: string;
      detail: string;
    }>;
    expTitle: string;
    experiences: Array<{
      period: string;
      title: string;
      detail: string;
    }>;
    skillMapTitle: string;
    skillMapDesc: string;
    skillLinks: SkillLinkItem[];
    toolsHead: string;
    toolChips: string[];
    langHead: string;
    languages: Array<{
      name: string;
      level: string;
      desc: string;
    }>;
  };
  contact: {
    kicker: string;
    title: string;
    desc: string;
    emailLabel: string;
    email: string;
    copyEmail: string;
    phoneLabel: string;
    phoneHiddenNote: string;
    locLabel: string;
    locVal: string;
    composerTitle: string;
    roleSelectLabel: string;
    modeSelectLabel: string;
    roles: string[];
    modes: string[];
    notePlaceholder: string;
    openMail: string;
    copyInvite: string;
    subjectPrefix: string;
    greetingTemplate: string;
  };
  command: {
    placeholder: string;
    empty: string;
    sectionsGroup: string;
    projectsGroup: string;
    actionsGroup: string;
    hint: string;
    close: string;
  };
  footer: {
    copyright: string;
    top: string;
  };
  modal: {
    closeAria: string;
    prevProject: string;
    nextProject: string;
    copySummary: string;
    tabs: {
      context: string;
      execution: string;
      skills: string;
    };
    contextHeading: string;
    actionHeading: string;
    deliverablesHeading: string;
    skillsHeading: string;
  };
  cases: Record<CaseStudyKey, CaseStudyDetail>;
}

export const PORTFOLIO_CONTENT: Record<Language, PortfolioLocaleContent> = {
  vi: {
    skip: 'Chuyển đến nội dung chính',
    nav: {
      about: 'Thế mạnh',
      works: 'Dự án',
      simulator: 'Content Studio',
      background: 'Hồ sơ',
      contact: 'Liên hệ',
    },
    toolbar: {
      searchPlaceholder: 'Tìm nhanh dự án, kỹ năng...',
      searchButton: 'Tìm kiếm nhanh',
      exportPdf: 'Xuất PDF',
      langSwitchLabel: 'Chuyển ngôn ngữ',
    },
    hero: {
      eyebrow: 'Content Marketing Intern · Hà Nội',
      name: 'Hà Phạm Hồng Ngọc',
      subHeadline: 'Xây dựng nội dung từ insight người đọc đến cấu trúc chuyển đổi',
      ctaWorks: 'Khám phá 4 dự án',
      ctaEmail: 'Sao chép Email',
      locationOnly: 'Hà Nội, Việt Nam',
      quote:
        '“Đọc kỹ hành vi người đọc trước khi chọn góc tiếp cận; giữ câu chữ mạch lạc và đồng bộ với hình ảnh.”',
      dossierTabs: {
        overview: 'Tổng quan',
        courses: 'Học phần FTU',
        channels: 'Kênh & Công cụ',
      },
      dossierOverview: [
        { label: 'Vị trí mục tiêu', value: 'Content Marketing Intern' },
        { label: 'Chuyên ngành', value: 'Digital Marketing — FTU' },
        { label: 'Hình thức', value: 'Onsite Hà Nội / Hybrid' },
        { label: 'Ngôn ngữ', value: 'Việt · Anh (IELTS 7.0) · Hàn' },
      ],
      dossierCourses: [
        'Quản trị Marketing (Marketing Management)',
        'Hành vi Khách hàng (Consumer Behavior)',
        'Quản trị Dịch vụ (Service Management)',
        'Thống kê & Phân tích dữ liệu',
      ],
      dossierChannels: [
        { name: 'Facebook & Instagram', focus: 'Storytelling, bài PR sự kiện, chuỗi chào tân K65' },
        { name: 'TikTok Short-form', focus: 'Kịch bản ngắn, hook bắt nhịp Gen Z' },
        { name: 'Canva & Google Suite', focus: 'Thiết kế ấn phẩm social, Content Plan, Docs & Sheets' },
      ],
      metrics: [
        { value: '8.5/10', label: 'GPA Tích lũy', detail: 'Digital Marketing · FTU' },
        { value: 'IELTS 7.0', label: 'Tiếng Anh', detail: 'Đọc tài liệu & viết copy' },
        { value: '04', label: 'Dự án & Vai trò', detail: 'FTU · L’Oréal Brandstorm' },
        { value: 'Sơ cấp', label: 'Tiếng Hàn', detail: 'Giao tiếp & xu hướng văn hóa' },
      ],
    },
    about: {
      kicker: '01. Thế mạnh cốt lõi',
      title: 'Ba trụ cột trong cách triển khai nội dung',
      desc: 'Kết hợp nền tảng Digital Marketing bài bản tại Đại học Ngoại thương với kinh nghiệm truyền thông thực tế tại các đơn vị sinh viên.',
      pillars: [
        {
          num: '01',
          title: 'Phân tích Insight & Hành vi',
          text: 'Vận dụng kiến thức Hành vi Khách hàng và Thống kê & Phân tích dữ liệu để chọn góc tiếp cận sát tâm lý người đọc.',
          highlight: 'Hành vi Khách hàng · Phân tích dữ liệu',
        },
        {
          num: '02',
          title: 'Đồng bộ Copy & Visual',
          text: 'Phối hợp nhịp nhàng với đội thiết kế hoặc tự dựng ấn phẩm bằng Canva để câu chữ và hình ảnh truyền tải cùng một thông điệp.',
          highlight: 'Canva Design · Art Direction Brief',
        },
        {
          num: '03',
          title: 'Ngoại ngữ & Xu hướng trẻ',
          text: 'Với IELTS 7.0 và tiếng Hàn sơ cấp, mình chủ động nghiên cứu tài liệu quốc tế, viết tiếng Anh tự nhiên và bắt nhịp xu hướng Gen Z.',
          highlight: 'IELTS 7.0 · Nghiên cứu thị trường',
        },
      ],
    },
    works: {
      kicker: '02. Dự án & Kinh nghiệm',
      title: 'Sản phẩm truyền thông & Hoạt động thực tế',
      searchPlaceholder: 'Lọc theo từ khóa (VD: Canva, K65, Brandstorm, PR)...',
      emptyState: 'Không tìm thấy dự án phù hợp với từ khóa hiện tại.',
      clearFilters: 'Đặt lại bộ lọc',
      filters: [
        { key: 'all', label: 'Tất cả' },
        { key: 'social', label: 'Social & Fanpage' },
        { key: 'campaign', label: 'Chiến dịch & Cuộc thi' },
        { key: 'event', label: 'Sự kiện & PR' },
      ],
      viewDetail: 'Xem chi tiết dự án',
      items: [
        {
          id: 'ftu-business',
          period: '2026 – 2027',
          accentHex: '#3b82f6',
          categories: ['social', 'event'],
          categoryLabel: 'Fanpage & Branding',
          role: 'Cộng tác viên Truyền thông · Trường Kinh doanh (FTU)',
          title: 'Tuyến bài Fanpage & Chào tân sinh viên K65',
          summary:
            'Lên content angle, biên tập bài quảng bá sự kiện học thuật – hướng nghiệp, viết series chào đón K65 và phối hợp đồng bộ copy – visual.',
          tags: ['Content Angle', 'Facebook Copy', 'K65 Welcome'],
          deliverables: ['Chuỗi bài chào tân K65', 'Bài truyền thông sự kiện hướng nghiệp', 'Brief đồng bộ Copy–Visual'],
        },
        {
          id: 'loreal-brandstorm',
          period: '2026',
          accentHex: '#0ea5e9',
          categories: ['campaign'],
          categoryLabel: 'Cuộc thi chuyên môn',
          role: "Thành viên đội FITYMI · L'Oréal Brandstorm 2026",
          title: 'Nghiên cứu thị trường & Chiến dịch Gen Z',
          summary:
            'Phân tích thị trường, khai thác insight khách hàng trẻ và đề xuất ý tưởng truyền thông tiếp cận nhóm khách hàng mục tiêu.',
          tags: ['Market Research', 'Youth Insight', 'Campaign Concept'],
          deliverables: ['Báo cáo insight khách hàng trẻ', 'Đề xuất concept chiến dịch', 'Slide thuyết trình đội FITYMI'],
        },
        {
          id: 'digital-mkt-project',
          period: '2026',
          accentHex: '#6366f1',
          categories: ['social', 'campaign'],
          categoryLabel: 'Dự án học phần',
          role: 'Content & Visual Creator · Chương trình Marketing số',
          title: 'Dự án Truyền thông Chương trình Marketing số',
          summary:
            'Trực tiếp xây dựng concept nội dung tổng thể và tự thiết kế hệ thống ấn phẩm truyền thông trên các nền tảng mạng xã hội.',
          tags: ['Social Concept', 'Canva Design', 'Multi-platform'],
          deliverables: ['Concept nội dung đa nền tảng', 'Bộ ấn phẩm Canva Social', 'Nghiên cứu từ khóa cơ bản'],
        },
        {
          id: 'ftu-ieib',
          period: '2025 – 2026',
          accentHex: '#14b8a6',
          categories: ['event'],
          categoryLabel: 'PR & Sự kiện',
          role: 'Cộng tác viên · Viện Kinh tế & Kinh doanh Quốc tế (FTU)',
          title: 'Biên tập PR Hội thảo & Điều phối sự kiện',
          summary:
            'Soạn thông cáo, bài giới thiệu và tổng kết hội thảo chuyên môn; đồng thời điều phối hậu cần và đón tiếp diễn giả doanh nghiệp.',
          tags: ['Press Release', 'Event Recap', 'Event Operations'],
          deliverables: ['Thông cáo & bài giới thiệu hội thảo', 'Bài tổng kết chuyên môn', 'Điều phối đón tiếp diễn giả'],
        },
      ],
    },
    simulator: {
      kicker: '03. Content Studio tương tác',
      title: 'Thử nghiệm cấu trúc bài viết theo định dạng & giọng văn',
      desc: 'Chọn định dạng và tông giọng để xem cách mình chuyển hóa cùng một mục tiêu thành Hook, Body, CTA và chỉ dẫn hình ảnh.',
      formatLabel: 'Định dạng nội dung',
      toneLabel: 'Tông giọng (Tone of Voice)',
      copyPreview: 'Sao chép cấu trúc này',
      tabs: [
        { key: 'social', label: 'Social Storytelling' },
        { key: 'pr', label: 'PR & Recap Hội thảo' },
        { key: 'campaign', label: 'Concept Chiến dịch' },
      ],
      tones: [
        { key: 'student', label: 'Gần gũi · Sinh viên' },
        { key: 'corporate', label: 'Chuyên nghiệp · PR' },
        { key: 'genz', label: 'Nhanh · Gen Z' },
      ],
      labels: {
        hook: '01 · Hook mở đầu',
        body: '02 · Khai triển nội dung',
        cta: '03 · Kêu gọi hành động',
        visual: '04 · Đồng bộ Visual (Canva / Design)',
        checklist: 'Nguyên tắc kiểm tra trước khi đăng',
      },
      tabContent: {
        social: {
          channel: 'Facebook · Instagram',
          title: 'Social Storytelling & Gắn kết cộng đồng',
          desc: 'Áp dụng cho chuỗi bài Chào tân sinh viên K65 và truyền thông sự kiện học thuật tại FTU.',
          checklist: [
            'Xác định tâm lý người đọc (tò mò, háo hức, băn khoăn) trước khi viết dòng đầu tiên.',
            'Headline trên ảnh bổ trợ cho caption, tránh lặp lại nguyên văn.',
            'Chia đoạn ngắn thoáng mắt để tối ưu tỷ lệ đọc hết trên thiết bị di động.',
          ],
          tones: {
            student: {
              hook: 'Những ngày đầu bước chân vào giảng đường, điều gì khiến K65 tò mò nhất về Trường Kinh doanh?',
              body: 'Chia sẻ góc nhìn thực tế từ các anh chị khóa trên: từ lớp học chuyên ngành đến cơ hội tham gia CLB và kết nối doanh nghiệp ngay từ năm nhất.',
              cta: 'Lưu ngay bài viết và bình luận câu hỏi đầu tiên của bạn để đội ngũ hỗ trợ giải đáp.',
              visualCue: 'Carousel 4 slide trên Canva, ảnh tiêu đề ngắn 5–7 chữ, giữ khoảng thở cho khung chữ.',
            },
            corporate: {
              hook: 'Hành trang nghề nghiệp trong kỷ nguyên số bắt đầu từ những nền tảng học thuật vững chắc.',
              body: 'Tổng hợp các cột mốc đào tạo, chương trình cố vấn và chuỗi hội thảo hướng nghiệp dành riêng cho sinh viên Trường Kinh doanh FTU.',
              cta: 'Đăng ký tham dự buổi định hướng chính thức qua đường dẫn đính kèm bên dưới.',
              visualCue: 'Layout tối giản 1 ảnh chủ đạo kết hợp typography rõ ràng và logo đơn vị.',
            },
            genz: {
              hook: 'POV: Bạn vừa đặt chân vào K65 và nhận ra lịch sự kiện thú vị hơn mình tưởng.',
              body: '3 lý do không nên bỏ lỡ tuần lễ định hướng: gặp gỡ diễn giả thực chiến, mở rộng vòng kết nối và nhận bộ tài liệu khởi đầu.',
              cta: 'Tag ngay người bạn cùng lớp để giữ chỗ tham dự trước 20h tối nay.',
              visualCue: 'Frame vuông tỷ lệ 1:1 hoặc dọc 4:5, nhịp cắt cảnh nhanh và màu nhấn nổi bật.',
            },
          },
        },
        pr: {
          channel: 'Thông cáo · Bài tổng kết',
          title: 'Bài PR Hội thảo & Kết nối Doanh nghiệp',
          desc: 'Kinh nghiệm biên tập thực tế tại Viện Kinh tế và Kinh doanh Quốc tế (FTU).',
          checklist: [
            'Kiểm tra chính xác 100% họ tên, chức danh diễn giả và tên doanh nghiệp đối tác.',
            'Chắt lọc kiến thức chuyên môn thành 3–4 gạch đầu dòng dễ áp dụng cho sinh viên.',
            'Kết hợp ảnh tư liệu chân thực tại hội trường để tăng độ tin cậy.',
          ],
          tones: {
            student: {
              hook: 'Hơn 2 giờ lắng nghe chia sẻ thực tế từ doanh nghiệp đã giúp sinh viên giải đáp câu hỏi lớn về lộ trình nghề nghiệp.',
              body: 'Tóm tắt 3 bài học đáng nhớ nhất từ hội thảo: cách chuẩn bị CV từ năm 2, kỹ năng thích nghi và tư duy phân tích dữ liệu.',
              cta: 'Xem lại album ảnh sự kiện và theo dõi fanpage Viện để không lỡ buổi talkshow tiếp theo.',
              visualCue: 'Ảnh toàn cảnh hội trường kết hợp trích dẫn câu nói đắt giá của diễn giả.',
            },
            corporate: {
              hook: 'Hội thảo chuyên môn do Viện Kinh tế và Kinh doanh Quốc tế (FTU) tổ chức đã khép lại với nhiều góc nhìn chiến lược.',
              body: 'Trình bày chuẩn 5W1H: mục tiêu kết nối học thuật – thực tiễn, các tham luận trọng tâm và định hướng hợp tác doanh nghiệp năm 2026.',
              cta: 'Trân trọng cảm ơn quý diễn giả và doanh nghiệp đối tác đã đồng hành cùng chương trình.',
              visualCue: 'Bộ ảnh chụp khoảnh khắc diễn giả phát biểu và trao quà lưu niệm trang trọng.',
            },
            genz: {
              hook: 'Đi một buổi hội thảo, mang về hẳn 3 góc nhìn thực chiến mà sách giáo trình chưa kịp kể.',
              body: 'Ghi chú nhanh từ phiên hỏi đáp cùng khách mời doanh nghiệp: nhà tuyển dụng thực sự tìm kiếm điều gì ở một thực tập sinh năm 2?',
              cta: 'Lưu lại bộ ghi chú này cho kỳ ứng tuyển sắp tới của bạn.',
              visualCue: 'Slide tóm tắt kiểu "Key Takeaways" gọn gàng, font đậm dễ đọc lướt.',
            },
          },
        },
        campaign: {
          channel: "L'Oréal Brandstorm · Marketing số",
          title: 'Ý tưởng Chiến dịch & Nội dung Đa nền tảng',
          desc: 'Đi từ nghiên cứu thị trường đến đề xuất thông điệp tiếp cận khách hàng trẻ.',
          checklist: [
            'Mọi ý tưởng đều gắn với một insight hoặc rào cản hành vi có thể kiểm chứng.',
            'Giữ thông điệp xuyên suốt từ bài Facebook dài đến kịch bản video ngắn TikTok.',
            'Theo dõi từ khóa tìm kiếm và tương tác bài đăng để điều chỉnh tuyến bài.',
          ],
          tones: {
            student: {
              hook: 'Người trẻ không thiếu lựa chọn, họ chỉ cần một lý do đủ thật để tin và thử trải nghiệm mới.',
              body: 'Từ dữ liệu khảo sát nhóm khách hàng trẻ, đề xuất chiến dịch xoay quanh câu chuyện trải nghiệm cá nhân hóa và cộng đồng đồng hành.',
              cta: 'Khám phá lộ trình triển khai 3 giai đoạn từ nhận biết đến tương tác tự nhiên.',
              visualCue: 'Mockup bộ ấn phẩm đồng bộ giữa feed Instagram và slide thuyết trình.',
            },
            corporate: {
              hook: 'Tái định vị điểm chạm truyền thông nhằm gia tăng mức độ gắn kết với phân khúc khách hàng trẻ.',
              body: 'Cấu trúc hóa 3 trụ cột nội dung (Giáo dục – Trải nghiệm – Cộng đồng) dựa trên phân tích hành vi và dữ liệu thị trường.',
              cta: 'Xem chi tiết bộ tiêu chí đo lường hiệu quả nội dung qua từng giai đoạn.',
              visualCue: 'Sơ đồ phễu nội dung và bảng phân bổ kênh rõ ràng, trực quan.',
            },
            genz: {
              hook: 'Đừng nói về tính năng nếu bạn chưa chạm được vào thói quen hằng ngày của Gen Z.',
              body: 'Chuyển hóa insight thành chuỗi nội dung ngắn 30 giây: mở đầu bằng tình huống quen thuộc, lồng ghép giải pháp tự nhiên.',
              cta: 'Thử thách 7 ngày chia sẻ trải nghiệm thật cùng hashtag chiến dịch.',
              visualCue: 'Ấn phẩm Canva thiết kế theo lưới nhịp nhanh, tiêu đề tương phản cao.',
            },
          },
        },
      },
    },
    bg: {
      kicker: '04. Hồ sơ năng lực',
      title: 'Học vấn, Kinh nghiệm & Bản đồ kỹ năng',
      tabs: {
        timeline: 'Hành trình & Kinh nghiệm',
        skills: 'Bản đồ Kỹ năng × Dự án',
      },
      eduTitle: 'Học vấn',
      education: [
        {
          period: '2025 – Hiện tại',
          institution: 'Trường Đại học Ngoại thương (FTU)',
          sub: 'Digital Marketing (Chương trình Marketing số) · GPA: 8.5/10',
          detail:
            'Môn học liên quan: Quản trị Marketing, Quản trị Dịch vụ, Hành vi Khách hàng, Thống kê & Phân tích dữ liệu.',
        },
        {
          period: '2022 – 2025',
          institution: 'Trường THPT Chuyên Trần Phú',
          sub: 'Lớp Chuyên Hóa',
          detail:
            'Rèn luyện tư duy logic, phân tích hệ thống và khả năng chịu áp lực học tập cường độ cao.',
        },
      ],
      expTitle: 'Hoạt động truyền thông',
      experiences: [
        {
          period: '2026 – 2027',
          title: 'Cộng tác viên Truyền thông — Trường Kinh doanh (FTU)',
          detail:
            'Lên content angle, viết bài quảng bá sự kiện học thuật/hướng nghiệp, biên tập nội dung chào tân sinh viên K65 và phối hợp đồng bộ copy – visual.',
        },
        {
          period: '2025 – 2026',
          title: 'Cộng tác viên — Viện Kinh tế và Kinh doanh Quốc tế (FTU)',
          detail:
            'Soạn thảo thông cáo, bài giới thiệu hội thảo, bài tổng kết chuyên môn; điều phối hậu cần, đón tiếp diễn giả và hỗ trợ sự kiện kết nối doanh nghiệp.',
        },
      ],
      skillMapTitle: 'Nhấp vào từng kỹ năng để xem dự án đã áp dụng',
      skillMapDesc:
        'Mỗi năng lực dưới đây được kiểm chứng qua các sản phẩm thực tế trong phần Dự án.',
      skillLinks: [
        {
          name: 'Content Angle & Copywriting',
          category: 'Content Marketing',
          relatedCases: ['ftu-business', 'digital-mkt-project'],
          note: 'Xây dựng góc tiếp cận và biên tập bài viết đa định dạng trên Facebook/Instagram.',
        },
        {
          name: 'Canva & Copy–Visual Alignment',
          category: 'Thiết kế & Trình bày',
          relatedCases: ['digital-mkt-project', 'ftu-business'],
          note: 'Tự thiết kế ấn phẩm social và phối hợp chặt chẽ với đội thiết kế để đồng bộ thông điệp.',
        },
        {
          name: 'Market Research & Youth Insight',
          category: 'Chiến lược & Phân tích',
          relatedCases: ['loreal-brandstorm'],
          note: 'Tổng hợp dữ liệu thị trường và khai thác insight khách hàng trẻ tại L’Oréal Brandstorm.',
        },
        {
          name: 'PR Writing & Event Operations',
          category: 'Truyền thông sự kiện',
          relatedCases: ['ftu-ieib'],
          note: 'Soạn thông cáo, bài tổng kết hội thảo chuyên môn và điều phối đón tiếp diễn giả.',
        },
      ],
      toolsHead: 'Công cụ & Phân tích',
      toolChips: [
        'Canva (Social Post & Slide)',
        'Google Docs',
        'Google Sheets',
        'Nghiên cứu từ khóa (cơ bản)',
        'Phân tích hiệu quả bài đăng (cơ bản)',
      ],
      langHead: 'Ngoại ngữ',
      languages: [
        {
          name: 'Tiếng Anh',
          level: 'IELTS 7.0',
          desc: 'Đọc hiểu tài liệu marketing quốc tế, dịch thuật và viết nội dung tiếng Anh tự nhiên.',
        },
        {
          name: 'Tiếng Hàn',
          level: 'Sơ cấp',
          desc: 'Giao tiếp cơ bản và nắm bắt nhanh xu hướng văn hóa, truyền thông Hàn Quốc.',
        },
      ],
    },
    contact: {
      kicker: '05. Liên hệ ứng tuyển',
      title: 'Trao đổi cơ hội Content Marketing Intern',
      desc: 'Sẵn sàng phỏng vấn và nhận việc thực tập Content Marketing Intern tại Hà Nội hoặc hình thức làm việc linh hoạt.',
      emailLabel: 'Email liên hệ',
      email: 'lhale973@gmail.com',
      copyEmail: 'Sao chép Email',
      phoneLabel: 'Số điện thoại',
      phoneHiddenNote: 'Đã ẩn để bảo mật thông tin cá nhân — vui lòng liên hệ qua Email',
      locLabel: 'Địa điểm',
      locVal: 'Hà Nội, Việt Nam',
      composerTitle: 'Tạo nhanh thư mời trao đổi / phỏng vấn',
      roleSelectLabel: 'Vị trí quan tâm',
      modeSelectLabel: 'Hình thức làm việc',
      roles: ['Content Marketing Intern', 'Social Media Collaborator', 'PR & Event Content Support'],
      modes: ['Onsite tại Hà Nội', 'Hybrid linh hoạt', 'Remote'],
      notePlaceholder: 'Thêm ghi chú về thời gian phỏng vấn hoặc yêu cầu bài test (tùy chọn)...',
      openMail: 'Mở ứng dụng Email',
      copyInvite: 'Sao chép nội dung thư',
      subjectPrefix: 'Trao đổi cơ hội thực tập',
      greetingTemplate: 'Chào Hồng Ngọc, mình muốn trao đổi về vị trí {role} ({mode}).',
    },
    command: {
      placeholder: 'Nhập tên dự án, kỹ năng hoặc thao tác (VD: Canva, Brandstorm, Email)...',
      empty: 'Không có kết quả khớp với từ khóa của bạn.',
      sectionsGroup: 'Điều hướng nhanh',
      projectsGroup: 'Dự án tiêu biểu',
      actionsGroup: 'Thao tác tức thì',
      hint: 'Nhấn Esc để đóng',
      close: 'Đóng',
    },
    footer: {
      copyright: '© 2026 Hà Phạm Hồng Ngọc · Content Marketing Intern Portfolio',
      top: 'Về đầu trang ↑',
    },
    modal: {
      closeAria: 'Đóng chi tiết dự án',
      prevProject: 'Dự án trước',
      nextProject: 'Dự án tiếp',
      copySummary: 'Sao chép tóm tắt',
      tabs: {
        context: 'Bối cảnh',
        execution: 'Triển khai & Sản phẩm',
        skills: 'Kỹ năng',
      },
      contextHeading: 'Bối cảnh & Mục tiêu',
      actionHeading: 'Vai trò & Công việc thực hiện',
      deliverablesHeading: 'Đầu ra cụ thể',
      skillsHeading: 'Kỹ năng áp dụng',
    },
    cases: {
      'ftu-business': {
        kicker: '2026 – 2027 · Fanpage & Branding',
        title: 'Cộng tác viên Truyền thông — Trường Kinh doanh (FTU)',
        sub: 'Quảng bá sự kiện học thuật, hướng nghiệp & Chuỗi bài chào tân sinh viên K65',
        context:
          'Fanpage chính thức của Trường Kinh doanh (Đại học Ngoại thương) là kênh kết nối thông tin học thuật, cơ hội nghề nghiệp và đời sống sinh viên. Yêu cầu đặt ra là giữ được sự chỉn chu của đơn vị đào tạo nhưng vẫn gần gũi với sinh viên.',
        actions: [
          'Đề xuất content angle và trực tiếp viết bài truyền thông cho các sự kiện học thuật, hướng nghiệp.',
          'Biên tập tuyến nội dung chào đón tân sinh viên (K65), chú trọng giọng văn thân thiện, đúng nhận diện và khuyến khích tương tác tự nhiên.',
          'Làm việc song song với đội ngũ thiết kế để thống nhất thông điệp giữa câu chữ (copy) và hình ảnh (visual).',
        ],
        deliverables: [
          'Series bài chào đón tân sinh viên K65',
          'Tuyến bài quảng bá sự kiện học thuật & hướng nghiệp',
          'Tài liệu brief nội dung phối hợp cùng đội ngũ thiết kế',
        ],
        skills: ['Content Angle', 'Facebook Copywriting', 'Tone of Voice', 'Copy–Visual Alignment'],
      },
      'loreal-brandstorm': {
        kicker: '2026 · Cuộc thi chuyên môn',
        title: "L'Oréal Brandstorm 2026 — Đội FITYMI",
        sub: 'Nghiên cứu thị trường & Xây dựng ý tưởng chiến dịch tiếp cận khách hàng trẻ',
        context:
          "L'Oréal Brandstorm là sân chơi sáng tạo marketing đòi hỏi tư duy giải quyết vấn đề kinh doanh thực tế gắn với thị hiếu khách hàng trẻ.",
        actions: [
          'Tham gia nghiên cứu thị trường, tổng hợp dữ liệu ngành hàng và hành vi người tiêu dùng trẻ.',
          'Đóng góp xây dựng ý tưởng chiến dịch truyền thông và đề xuất giải pháp tiếp cận phù hợp với tệp khách hàng mục tiêu.',
          'Rèn luyện tư duy làm việc nhóm, bảo vệ ý tưởng bằng lập luận có cơ sở dữ liệu.',
        ],
        deliverables: [
          'Phân tích bối cảnh thị trường & chân dung khách hàng trẻ',
          'Đề xuất ý tưởng truyền thông tiếp cận Gen Z',
          'Bài trình bày chiến dịch cùng đội FITYMI',
        ],
        skills: ['Market Research', 'Youth Insight', 'Campaign Ideation', 'Team Presentation'],
      },
      'digital-mkt-project': {
        kicker: '2026 · Dự án chuyên ngành',
        title: 'Dự án Truyền thông Chương trình Marketing số',
        sub: 'Lên concept nội dung & Thiết kế ấn phẩm mạng xã hội',
        context:
          'Dự án thực hành thuộc chuyên ngành Digital Marketing tại FTU, yêu cầu biến kiến thức lý thuyết thành bộ sản phẩm truyền thông hoàn chỉnh trên mạng xã hội.',
        actions: [
          'Trực tiếp xây dựng concept nội dung chủ đạo, đảm bảo tính nhất quán cho chuỗi bài đăng.',
          'Tự thiết kế các ấn phẩm truyền thông trên Canva phù hợp chuẩn kích thước và thẩm mỹ mạng xã hội.',
          'Kết hợp tư duy từ khóa và cấu trúc bài viết để tối ưu khả năng tiếp cận người đọc.',
        ],
        deliverables: [
          'Concept nội dung xuyên suốt chiến dịch học phần',
          'Hệ thống ấn phẩm truyền thông thiết kế trên Canva',
          'Danh sách từ khóa & khung lịch đăng bài mạng xã hội',
        ],
        skills: ['Content Concept', 'Canva Design', 'Social Media Publishing', 'Keyword Thinking'],
      },
      'ftu-ieib': {
        kicker: '2025 – 2026 · PR & Sự kiện',
        title: 'Cộng tác viên — Viện Kinh tế và Kinh doanh Quốc tế (FTU)',
        sub: 'Biên tập thông cáo, bài tổng kết hội thảo & Điều phối kết nối doanh nghiệp',
        context:
          'Các hội thảo chuyên môn và chương trình kết nối doanh nghiệp – sinh viên đòi hỏi sự chuẩn mực trong thông tin truyền thông và chỉn chu ở khâu vận hành thực tế.',
        actions: [
          'Hỗ trợ soạn thảo thông cáo, bài viết giới thiệu hội thảo và tuyến bài tổng kết sự kiện chuyên môn của Viện.',
          'Tham gia điều phối hậu cần, đón tiếp diễn giả khách mời và hỗ trợ vận hành các hoạt động kết nối doanh nghiệp – sinh viên.',
        ],
        deliverables: [
          'Thông cáo báo chí & bài giới thiệu hội thảo chuyên môn',
          'Chuỗi bài tổng kết sự kiện sau hội thảo',
          'Điều phối đón tiếp diễn giả & vận hành hậu cần sự kiện',
        ],
        skills: ['PR Writing', 'Event Recap', 'Logistics Coordination', 'Speaker Hospitality'],
      },
    },
  },
  en: {
    skip: 'Skip to main content',
    nav: {
      about: 'Strengths',
      works: 'Projects',
      simulator: 'Content Studio',
      background: 'Credentials',
      contact: 'Contact',
    },
    toolbar: {
      searchPlaceholder: 'Quick search projects, skills...',
      searchButton: 'Quick Search',
      exportPdf: 'Export PDF',
      langSwitchLabel: 'Switch language',
    },
    hero: {
      eyebrow: 'Content Marketing Intern · Hanoi',
      name: 'Ha Pham Hong Ngoc',
      subHeadline: 'Turning reader insights into structured, high-clarity content',
      ctaWorks: 'Explore 4 projects',
      ctaEmail: 'Copy Email',
      locationOnly: 'Hanoi, Vietnam',
      quote:
        '“Study reader behavior before picking an angle; keep copy clear and aligned with the visual.”',
      dossierTabs: {
        overview: 'Overview',
        courses: 'FTU Coursework',
        channels: 'Channels & Tools',
      },
      dossierOverview: [
        { label: 'Target Role', value: 'Content Marketing Intern' },
        { label: 'Major', value: 'Digital Marketing — FTU' },
        { label: 'Availability', value: 'Hanoi Onsite / Hybrid' },
        { label: 'Languages', value: 'Vietnamese · English (IELTS 7.0) · Korean' },
      ],
      dossierCourses: [
        'Marketing Management',
        'Consumer Behavior',
        'Service Management',
        'Statistics & Data Analysis',
      ],
      dossierChannels: [
        { name: 'Facebook & Instagram', focus: 'Storytelling, seminar PR, K65 freshmen series' },
        { name: 'TikTok Short-form', focus: 'Short-form scripts & Gen Z opening hooks' },
        { name: 'Canva & Google Suite', focus: 'Social graphics, Content Plans, Docs & Sheets' },
      ],
      metrics: [
        { value: '8.5/10', label: 'Cumulative GPA', detail: 'Digital Marketing · FTU' },
        { value: 'IELTS 7.0', label: 'English', detail: 'Research & natural copy' },
        { value: '04', label: 'Projects & Roles', detail: 'FTU · L’Oréal Brandstorm' },
        { value: 'Elementary', label: 'Korean', detail: 'Basics & media trend awareness' },
      ],
    },
    about: {
      kicker: '01. Core Strengths',
      title: 'Three pillars behind my content execution',
      desc: 'Combining formal Digital Marketing training at Foreign Trade University with hands-on campus communications.',
      pillars: [
        {
          num: '01',
          title: 'Insight & Behavior Analysis',
          text: 'Applying coursework in Consumer Behavior and Statistics & Data Analysis to choose angles tailored to reader needs.',
          highlight: 'Consumer Behavior · Data Analysis',
        },
        {
          num: '02',
          title: 'Copy & Visual Alignment',
          text: 'Collaborating smoothly with designers or building assets directly in Canva so words and visuals tell one unified story.',
          highlight: 'Canva Design · Art Direction Brief',
        },
        {
          num: '03',
          title: 'Languages & Trend Fluency',
          text: 'With IELTS 7.0 and elementary Korean, I study international marketing references, write natural English copy, and track Gen Z trends.',
          highlight: 'IELTS 7.0 · Market Research',
        },
      ],
    },
    works: {
      kicker: '02. Projects & Experience',
      title: 'Communications work & campus activities',
      searchPlaceholder: 'Filter by keyword (e.g. Canva, K65, Brandstorm, PR)...',
      emptyState: 'No projects match the current filter or keyword.',
      clearFilters: 'Reset filters',
      filters: [
        { key: 'all', label: 'All' },
        { key: 'social', label: 'Social & Fanpage' },
        { key: 'campaign', label: 'Campaigns & Contests' },
        { key: 'event', label: 'Events & PR' },
      ],
      viewDetail: 'Inspect project',
      items: [
        {
          id: 'ftu-business',
          period: '2026 – 2027',
          accentHex: '#3b82f6',
          categories: ['social', 'event'],
          categoryLabel: 'Fanpage & Branding',
          role: 'Communications Collaborator · FTU School of Business',
          title: 'Fanpage Editorial Series & K65 Freshmen Welcome',
          summary:
            'Developed content angles, edited promotional posts for academic and career events, wrote the K65 welcome series, and synced copy with visuals.',
          tags: ['Content Angle', 'Facebook Copy', 'K65 Welcome'],
          deliverables: ['K65 Freshmen Welcome series', 'Career & academic event posts', 'Copy–Visual alignment briefs'],
        },
        {
          id: 'loreal-brandstorm',
          period: '2026',
          accentHex: '#0ea5e9',
          categories: ['campaign'],
          categoryLabel: 'Marketing Contest',
          role: "Team Member (FITYMI) · L'Oréal Brandstorm 2026",
          title: 'Market Research & Gen Z Campaign Concept',
          summary:
            'Analyzed market context, uncovered youth consumer insights, and proposed communication ideas to reach young audiences.',
          tags: ['Market Research', 'Youth Insight', 'Campaign Concept'],
          deliverables: ['Youth consumer insight deck', 'Campaign communication concept', 'Team FITYMI pitch slides'],
        },
        {
          id: 'digital-mkt-project',
          period: '2026',
          accentHex: '#6366f1',
          categories: ['social', 'campaign'],
          categoryLabel: 'Academic Project',
          role: 'Content & Visual Creator · Digital Marketing Program',
          title: 'Digital Marketing Program Communications Project',
          summary:
            'Built the overall content concept and designed a cohesive set of social media graphics across platforms.',
          tags: ['Social Concept', 'Canva Design', 'Multi-platform'],
          deliverables: ['Multi-platform content concept', 'Canva social media asset suite', 'Basic keyword planning'],
        },
        {
          id: 'ftu-ieib',
          period: '2025 – 2026',
          accentHex: '#14b8a6',
          categories: ['event'],
          categoryLabel: 'PR & Events',
          role: 'Collaborator · Institute of Economics & International Business (FTU)',
          title: 'Seminar PR Writing & Event Coordination',
          summary:
            'Drafted seminar announcements, press notes, and event recaps while supporting logistics and speaker reception for corporate programs.',
          tags: ['Press Release', 'Event Recap', 'Event Operations'],
          deliverables: ['Seminar press notes & previews', 'Post-event recap articles', 'Speaker reception & logistics'],
        },
      ],
    },
    simulator: {
      kicker: '03. Interactive Content Studio',
      title: 'Test content structure across formats & tones',
      desc: 'Select a content format and tone of voice to inspect how a single goal translates into Hook, Body, CTA, and visual direction.',
      formatLabel: 'Content Format',
      toneLabel: 'Tone of Voice',
      copyPreview: 'Copy this structure',
      tabs: [
        { key: 'social', label: 'Social Storytelling' },
        { key: 'pr', label: 'Seminar PR & Recap' },
        { key: 'campaign', label: 'Campaign Concept' },
      ],
      tones: [
        { key: 'student', label: 'Relatable · Student' },
        { key: 'corporate', label: 'Formal · Corporate PR' },
        { key: 'genz', label: 'Snappy · Gen Z' },
      ],
      labels: {
        hook: '01 · Opening Hook',
        body: '02 · Core Narrative',
        cta: '03 · Call to Action',
        visual: '04 · Visual Alignment (Canva / Design)',
        checklist: 'Pre-publish quality checks',
      },
      tabContent: {
        social: {
          channel: 'Facebook · Instagram',
          title: 'Social Storytelling & Community Engagement',
          desc: 'Applied in the K65 Freshmen Welcome series and academic/career promotions at FTU.',
          checklist: [
            'Pinpoint reader emotions (curiosity, hesitation, excitement) before writing line one.',
            'Pair graphic headlines with captions so visuals add context instead of repeating text.',
            'Break paragraphs for fast mobile scanning without losing narrative flow.',
          ],
          tones: {
            student: {
              hook: 'Stepping onto campus for the first time, what makes K65 freshmen most curious about the School of Business?',
              body: 'Sharing candid tips from upperclassmen: from major classes to club culture and early corporate networking opportunities.',
              cta: 'Save this guide and drop your first question below so our team can help.',
              visualCue: '4-slide Canva carousel with concise 5–7 word headlines and clean breathing room.',
            },
            corporate: {
              hook: 'Building a digital-era career starts with a strong academic foundation and early industry exposure.',
              body: 'Highlighting structured curriculum milestones, faculty mentorship, and career readiness seminars for FTU business students.',
              cta: 'Register for the official orientation briefing via the link below.',
              visualCue: 'Minimalist hero graphic with crisp hierarchy and institutional branding.',
            },
            genz: {
              hook: 'POV: You just joined K65 and realized orientation week is way more practical than expected.',
              body: '3 reasons not to skip this week: meet industry speakers, build your core circle, and grab the starter toolkit.',
              cta: 'Tag your classmate below to lock in your seats before 8 PM.',
              visualCue: 'Square 1:1 or 4:5 portrait frame with high-contrast focal typography.',
            },
          },
        },
        pr: {
          channel: 'Press Release · Event Recap',
          title: 'Seminar PR & Corporate Connection Writing',
          desc: 'Grounded in hands-on editorial support at FTU Institute of Economics & International Business.',
          checklist: [
            'Verify 100% accuracy on speaker names, titles, and corporate partner designations.',
            'Distill specialized talks into 3–4 practical takeaways for students.',
            'Pair structured recaps with authentic event photography.',
          ],
          tones: {
            student: {
              hook: 'Two hours with industry leaders answered the biggest career roadmap questions students had been holding onto.',
              body: 'Top 3 lessons from the seminar: building a standout CV early, adapting to change, and reading market data.',
              cta: 'Browse the full event album and follow the Institute page for the next session.',
              visualCue: 'Wide hall photo paired with a clean pull-quote graphic from the keynote speaker.',
            },
            corporate: {
              hook: 'The specialized seminar hosted by FTU Institute of Economics & International Business concluded with strategic insights.',
              body: 'Structured 5W1H coverage detailing academic-industry collaboration goals, panel discussions, and 2026 partnership milestones.',
              cta: 'Our sincere thanks to the guest speakers and corporate partners for supporting the program.',
              visualCue: 'Editorial photo set featuring keynote moments and official partner appreciation.',
            },
            genz: {
              hook: 'Attended one seminar and walked out with 3 real-world insights textbooks do not cover yet.',
              body: 'Quick notes from the Q&A with hiring managers: what companies genuinely look for in second-year interns.',
              cta: 'Bookmark this cheat sheet before your next internship application.',
              visualCue: 'Clean "Key Takeaways" summary cards designed for quick swipe reading.',
            },
          },
        },
        campaign: {
          channel: "L'Oréal Brandstorm · Digital MKT",
          title: 'Campaign Ideation & Multi-platform Rollout',
          desc: 'Connecting market research with Gen Z insights and cohesive social execution.',
          checklist: [
            'Anchor every campaign concept to a verifiable behavioral barrier or driver.',
            'Keep one unified message adaptable across long-form Facebook posts and short TikTok scripts.',
            'Track search keywords and engagement signals to refine subsequent posts.',
          ],
          tones: {
            student: {
              hook: 'Young consumers do not lack options—they look for an authentic reason to trust and try something new.',
              body: 'Drawing from youth survey insights, the campaign centers on personalized experiences and peer-driven discovery.',
              cta: 'Explore the 3-phase rollout from awareness to organic community engagement.',
              visualCue: 'Cohesive mockup connecting Instagram feed visuals with pitch deck slides.',
            },
            corporate: {
              hook: 'Repositioning digital touchpoints to strengthen brand affinity among young urban consumers.',
              body: 'Structured around three pillars—Education, Experience, Community—backed by market and behavioral data.',
              cta: 'Review the phased KPI framework for reach, engagement, and conversion.',
              visualCue: 'Clean funnel diagram and channel allocation matrix for executive review.',
            },
            genz: {
              hook: 'Skip listing features if your message does not fit into Gen Z daily routines.',
              body: 'Turning insight into 30-second vertical scripts: open with a relatable moment, introduce the solution naturally.',
              cta: 'Join the 7-day real experience challenge with the campaign hashtag.',
              visualCue: 'Fast-paced Canva templates using crisp grid alignment and bold contrast.',
            },
          },
        },
      },
    },
    bg: {
      kicker: '04. Credentials',
      title: 'Education, Experience & Skill Map',
      tabs: {
        timeline: 'Education & Experience',
        skills: 'Skill × Project Matrix',
      },
      eduTitle: 'Education',
      education: [
        {
          period: '2025 – Present',
          institution: 'Foreign Trade University (FTU)',
          sub: 'Digital Marketing · Cumulative GPA: 8.5/10',
          detail:
            'Relevant coursework: Marketing Management, Service Management, Consumer Behavior, Statistics & Data Analysis.',
        },
        {
          period: '2022 – 2025',
          institution: 'Tran Phu High School for the Gifted',
          sub: 'Chemistry Specialized Class',
          detail:
            'Built structured analytical thinking and discipline under intensive academic standards.',
        },
      ],
      expTitle: 'Communications Experience',
      experiences: [
        {
          period: '2026 – 2027',
          title: 'Communications Collaborator — School of Business (FTU)',
          detail:
            'Crafted content angles, wrote academic/career event copy, edited K65 welcome posts, and coordinated copy-visual alignment.',
        },
        {
          period: '2025 – 2026',
          title: 'Collaborator — Institute of Economics & International Business (FTU)',
          detail:
            'Prepared press notes, seminar previews, and event recap series; coordinated logistics, speaker reception, and corporate connection events.',
        },
      ],
      skillMapTitle: 'Select any skill to inspect matching projects',
      skillMapDesc:
        'Each competency below links directly to applied deliverables in the Projects showcase.',
      skillLinks: [
        {
          name: 'Content Angle & Copywriting',
          category: 'Content Marketing',
          relatedCases: ['ftu-business', 'digital-mkt-project'],
          note: 'Developing tailored angles and multi-format editorial copy for Facebook & Instagram.',
        },
        {
          name: 'Canva & Copy–Visual Alignment',
          category: 'Visual Execution',
          relatedCases: ['digital-mkt-project', 'ftu-business'],
          note: 'Designing social assets directly in Canva and partnering with designers to unify messaging.',
        },
        {
          name: 'Market Research & Youth Insight',
          category: 'Strategy & Analysis',
          relatedCases: ['loreal-brandstorm'],
          note: "Synthesizing market data and youth consumer insights for L'Oréal Brandstorm.",
        },
        {
          name: 'PR Writing & Event Operations',
          category: 'Event Communications',
          relatedCases: ['ftu-ieib'],
          note: 'Drafting press notes, seminar recaps, and coordinating speaker hospitality.',
        },
      ],
      toolsHead: 'Toolkit & Analytics',
      toolChips: [
        'Canva (Social Post & Slide)',
        'Google Docs',
        'Google Sheets',
        'Keyword Research (basic)',
        'Post Performance Analysis (basic)',
      ],
      langHead: 'Languages',
      languages: [
        {
          name: 'English',
          level: 'IELTS 7.0',
          desc: 'Read international marketing materials, translate, and write natural English copy.',
        },
        {
          name: 'Korean',
          level: 'Elementary',
          desc: 'Basic conversation and active awareness of Korean cultural and media trends.',
        },
      ],
    },
    contact: {
      kicker: '05. Recruitment Contact',
      title: 'Available for Content Marketing Intern roles',
      desc: 'Ready for interviews and Content Marketing Intern opportunities in Hanoi or hybrid setups.',
      emailLabel: 'Contact Email',
      email: 'lhale973@gmail.com',
      copyEmail: 'Copy Email',
      phoneLabel: 'Phone',
      phoneHiddenNote: 'Hidden for personal privacy — available upon request via Email',
      locLabel: 'Location',
      locVal: 'Hanoi, Vietnam',
      composerTitle: 'Quick Interview & Collaboration Brief',
      roleSelectLabel: 'Target Role',
      modeSelectLabel: 'Work Setup',
      roles: ['Content Marketing Intern', 'Social Media Collaborator', 'PR & Event Content Support'],
      modes: ['Onsite in Hanoi', 'Hybrid', 'Remote'],
      notePlaceholder: 'Add optional interview timing or assignment details...',
      openMail: 'Open Email App',
      copyInvite: 'Copy Invite Draft',
      subjectPrefix: 'Internship Opportunity',
      greetingTemplate: 'Hi Hong Ngoc, I would love to discuss the {role} role ({mode}).',
    },
    command: {
      placeholder: 'Search projects, skills, or quick actions (e.g. Canva, Brandstorm, Email)...',
      empty: 'No matching results found.',
      sectionsGroup: 'Navigate',
      projectsGroup: 'Projects',
      actionsGroup: 'Quick Actions',
      hint: 'Press Esc to close',
      close: 'Close',
    },
    footer: {
      copyright: '© 2026 Ha Pham Hong Ngoc · Content Marketing Intern Portfolio',
      top: 'Back to top ↑',
    },
    modal: {
      closeAria: 'Close project details',
      prevProject: 'Previous',
      nextProject: 'Next',
      copySummary: 'Copy summary',
      tabs: {
        context: 'Context',
        execution: 'Execution & Output',
        skills: 'Skills',
      },
      contextHeading: 'Context & Objective',
      actionHeading: 'Role & Key Contributions',
      deliverablesHeading: 'Key Deliverables',
      skillsHeading: 'Skills Applied',
    },
    cases: {
      'ftu-business': {
        kicker: '2026 – 2027 · Fanpage & Branding',
        title: 'Communications Collaborator — FTU School of Business',
        sub: 'Academic & career event promotion + K65 Freshmen Welcome series',
        context:
          'The official fanpage of the School of Business at Foreign Trade University connects students with academic initiatives, career opportunities, and campus life—requiring a balance between institutional credibility and relatable student energy.',
        actions: [
          'Generated content angles and wrote promotional copy for academic and career-oriented events.',
          'Edited the K65 freshmen welcome content series with a warm, on-brand tone designed to encourage community engagement.',
          'Collaborated closely with designers to align written copy and visual storytelling.',
        ],
        deliverables: [
          'K65 Freshmen Welcome editorial series',
          'Academic & career event promotional posts',
          'Copy–Visual alignment briefs for design team',
        ],
        skills: ['Content Angle', 'Facebook Copywriting', 'Tone of Voice', 'Copy–Visual Alignment'],
      },
      'loreal-brandstorm': {
        kicker: '2026 · Marketing Competition',
        title: "L'Oréal Brandstorm 2026 — Team FITYMI",
        sub: 'Market research & youth-focused campaign ideation',
        context:
          "L'Oréal Brandstorm challenges student teams to solve real brand and marketing briefs with sharp consumer understanding and innovative communication concepts.",
        actions: [
          'Conducted market research and synthesized insights around young consumer behavior.',
          'Co-developed the communication campaign concept and proposed engagement solutions tailored to youth audiences.',
        ],
        deliverables: [
          'Youth consumer insight analysis',
          'Campaign communication concept proposal',
          'Team FITYMI pitch presentation',
        ],
        skills: ['Market Research', 'Youth Insight', 'Campaign Ideation', 'Team Presentation'],
      },
      'digital-mkt-project': {
        kicker: '2026 · Academic Project',
        title: 'Digital Marketing Program Communications Project',
        sub: 'Content concepting & social media visual design',
        context:
          'A hands-on communications project within the FTU Digital Marketing curriculum focused on turning marketing theory into publish-ready social assets.',
        actions: [
          'Developed the overarching content concept to keep all posts cohesive.',
          'Designed social media visuals directly in Canva tailored for platform readability and aesthetic appeal.',
        ],
        deliverables: [
          'Unified social media campaign concept',
          'Canva-designed visual post collection',
          'Starter keyword & publishing plan',
        ],
        skills: ['Content Concept', 'Canva Design', 'Social Media Assets', 'Keyword Thinking'],
      },
      'ftu-ieib': {
        kicker: '2025 – 2026 · PR & Events',
        title: 'Collaborator — Institute of Economics & International Business (FTU)',
        sub: 'Seminar PR writing, event recaps & corporate connection logistics',
        context:
          'Academic seminars and business-student networking programs require accurate, polished external communication as well as reliable on-site coordination.',
        actions: [
          'Drafted press notes, seminar preview articles, and post-event recap series.',
          'Supported event logistics, speaker reception, and day-of operations for corporate-student connection programs.',
        ],
        deliverables: [
          'Seminar press releases & preview articles',
          'Post-seminar editorial recap series',
          'Speaker hospitality & event logistics coordination',
        ],
        skills: ['PR Writing', 'Event Recap', 'Logistics Coordination', 'Speaker Hospitality'],
      },
    },
  },
};
