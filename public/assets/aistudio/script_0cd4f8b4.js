(() => {
  let currentLang = 'vi';
  let currentTab = 'social';
  let lastTriggerEl = null;

  const i18n = {
    vi: {
      skip: 'Chuyển đến nội dung chính',
      'nav.about': 'Thế mạnh',
      'nav.works': 'Dự án',
      'nav.angles': 'Quy trình',
      'nav.background': 'Học vấn & Kỹ năng',
      'nav.contact': 'Liên hệ',
      'nav.print': 'Xuất PDF',
      'hero.eyebrow': 'Content Marketing Intern • Hà Nội',
      'hero.roleHeadline': 'Hà Phạm Hồng Ngọc',
      'hero.subHeadline': 'Content Marketing dựa trên insight & cấu trúc',
      'hero.lead':
        'Sinh viên năm 2 chuyên ngành <strong>Digital Marketing</strong> tại <strong>Đại học Ngoại thương (FTU)</strong> với <strong>GPA 8.5/10</strong> và <strong>IELTS 7.0</strong>. Có kinh nghiệm lên content angle, biên tập bài truyền thông fanpage, viết bài PR hội thảo và thiết kế ấn phẩm Canva.',
      'hero.ctaWorks': 'Xem 4 dự án tiêu biểu',
      'hero.ctaEmail': 'Sao chép Email',
      'hero.metric1Label': 'GPA tích lũy (FTU)',
      'hero.metric2Label': 'Tiếng Anh',
      'hero.metric3Label': 'Tiếng Hàn',
      'hero.metric3Value': 'Sơ cấp',
      'hero.birth': '08/02/2007 • Hà Nội, Việt Nam',
      'hero.quote':
        '“Đọc kỹ hành vi người đọc trước khi chọn góc tiếp cận; giữ câu chữ mạch lạc và đồng bộ với hình ảnh.”',
      'hero.roleKey': 'Vị trí ứng tuyển',
      'hero.majorKey': 'Đơn vị đào tạo',
      'hero.majorVal': 'Digital Marketing — FTU',
      'hero.platformKey': 'Kênh triển khai',
      'hero.toolsKey': 'Công cụ chính',
      'about.kicker': '01 / Thế mạnh cốt lõi',
      'about.title': 'Ba trụ cột trong cách làm nội dung',
      'about.desc':
        'Kết hợp kiến thức Marketing số bài bản tại FTU với trải nghiệm thực tế tại các đơn vị truyền thông sinh viên.',
      'about.p1Title': 'Phân tích Insight & Hành vi',
      'about.p1Text':
        'Vận dụng kiến thức Hành vi Khách hàng và Thống kê & Phân tích dữ liệu tại FTU để chọn góc tiếp cận sát nhu cầu người đọc.',
      'about.p2Title': 'Đồng bộ Copy & Visual',
      'about.p2Text':
        'Phối hợp nhịp nhàng với đội thiết kế hoặc tự dựng ấn phẩm bằng Canva để câu chữ và hình ảnh truyền tải cùng một thông điệp.',
      'about.p3Title': 'Ngoại ngữ & Xu hướng',
      'about.p3Text':
        'Với IELTS 7.0 và tiếng Hàn sơ cấp, mình chủ động nghiên cứu tài liệu quốc tế, viết tiếng Anh tự nhiên và nắm bắt xu hướng trẻ.',
      'works.kicker': '02 / Dự án & Kinh nghiệm',
      'works.title': 'Sản phẩm truyền thông & Hoạt động thực tế',
      'works.filterAll': 'Tất cả',
      'works.filterSocial': 'Social & Fanpage',
      'works.filterCampaign': 'Chiến dịch & Cuộc thi',
      'works.filterEvent': 'Sự kiện & PR',
      'works.tagSocial': 'Fanpage & Branding',
      'works.tagCampaign': 'Cuộc thi chuyên môn',
      'works.tagProject': 'Dự án học phần',
      'works.tagEvent': 'PR & Sự kiện',
      'works.c1Role': 'Cộng tác viên Truyền thông • Trường Kinh doanh (FTU)',
      'works.c1Title': 'Tuyến bài Fanpage & Chào tân sinh viên K65',
      'works.c1Summary':
        'Lên content angle, biên tập bài quảng bá sự kiện học thuật – hướng nghiệp, viết series chào đón K65 và phối hợp đồng bộ copy – visual.',
      'works.c2Role': "Thành viên đội FITYMI • L'Oréal Brandstorm 2026",
      'works.c2Title': 'Nghiên cứu thị trường & Chiến dịch Gen Z',
      'works.c2Summary':
        'Phân tích thị trường, khai thác insight khách hàng trẻ và đề xuất ý tưởng truyền thông tiếp cận nhóm khách hàng mục tiêu.',
      'works.c3Role': 'Content & Visual Creator • Chương trình Marketing số',
      'works.c3Title': 'Dự án Truyền thông Chương trình Marketing số',
      'works.c3Summary':
        'Trực tiếp xây dựng concept nội dung tổng thể và tự thiết kế hệ thống ấn phẩm truyền thông trên các nền tảng mạng xã hội.',
      'works.c4Role': 'Cộng tác viên • Viện Kinh tế & Kinh doanh Quốc tế (FTU)',
      'works.c4Title': 'Biên tập PR Hội thảo & Điều phối sự kiện',
      'works.c4Summary':
        'Soạn thông cáo, bài giới thiệu và tổng kết hội thảo chuyên môn; đồng thời điều phối hậu cần và đón tiếp diễn giả doanh nghiệp.',
      'works.viewDetail': 'Đọc chi tiết dự án',
      'angles.kicker': '03 / Quy trình triển khai',
      'angles.title': 'Cấu trúc bài viết theo từng định dạng',
      'angles.desc':
        'Chọn từng định dạng để xem cách mình đi từ mục tiêu truyền thông đến hook mở đầu, nội dung chính và lời kêu gọi hành động.',
      'angles.tab1': 'Social Storytelling (Facebook / IG)',
      'angles.tab2': 'Bài PR & Tổng kết Hội thảo',
      'angles.tab3': 'Concept Chiến dịch & Short-form',
      'bg.kicker': '04 / Hồ sơ năng lực',
      'bg.title': 'Học vấn, Kinh nghiệm & Kỹ năng',
      'bg.eduTitle': 'Học vấn',
      'bg.present': 'Hiện tại',
      'bg.ftuName': 'Trường Đại học Ngoại thương (FTU)',
      'bg.ftuMajor': 'Digital Marketing (Chương trình Marketing số) • GPA: 8.5/10',
      'bg.ftuCourses':
        'Môn học liên quan: Quản trị Marketing, Quản trị Dịch vụ, Hành vi Khách hàng, Thống kê & Phân tích dữ liệu.',
      'bg.hsName': 'Trường THPT Chuyên Trần Phú',
      'bg.hsClass': 'Lớp Chuyên Hóa',
      'bg.hsDetail': 'Rèn luyện tư duy logic, phân tích hệ thống và khả năng chịu áp lực học tập cường độ cao.',
      'bg.expTitle': 'Hoạt động truyền thông',
      'bg.exp1Title': 'Cộng tác viên Truyền thông — Trường Kinh doanh (FTU)',
      'bg.exp1Desc':
        'Lên content angle, viết bài quảng bá sự kiện học thuật/hướng nghiệp, biên tập nội dung chào tân sinh viên K65 và phối hợp đồng bộ copy – visual.',
      'bg.exp2Title': 'Cộng tác viên — Viện Kinh tế và Kinh doanh Quốc tế (FTU)',
      'bg.exp2Desc':
        'Soạn thảo thông cáo, bài giới thiệu hội thảo, bài tổng kết chuyên môn; điều phối hậu cần, đón tiếp diễn giả và hỗ trợ sự kiện kết nối doanh nghiệp.',
      'bg.skillsTitle': 'Kỹ năng chuyên môn',
      'bg.s1': 'Lên kế hoạch nội dung (Content Plan) theo mục tiêu từng chiến dịch',
      'bg.s2': 'Viết bài Social Media đa nền tảng (Facebook, Instagram, TikTok)',
      'bg.s3': 'Storytelling & điều chỉnh văn phong phù hợp từng nhận diện thương hiệu',
      'bg.s4': 'Nghiên cứu chân dung & khai thác insight khách hàng mục tiêu',
      'bg.toolsHead': 'Thiết kế & Công cụ',
      'bg.kwChip': 'Nghiên cứu từ khóa (cơ bản)',
      'bg.analyticsChip': 'Phân tích hiệu quả bài đăng (cơ bản)',
      'bg.langHead': 'Ngoại ngữ',
      'bg.enTitle': 'Tiếng Anh',
      'bg.enDesc': 'Đọc hiểu tài liệu marketing quốc tế, dịch thuật và viết nội dung tiếng Anh tự nhiên.',
      'bg.koTitle': 'Tiếng Hàn',
      'bg.koLevel': 'Sơ cấp',
      'bg.koDesc': 'Giao tiếp cơ bản và nắm bắt nhanh xu hướng văn hóa, truyền thông Hàn Quốc.',
      'contact.kicker': '05 / Liên hệ ứng tuyển',
      'contact.title': 'Trao đổi cơ hội Content Marketing Intern',
      'contact.desc':
        'Sẵn sàng phỏng vấn và nhận việc thực tập Content Marketing Intern tại Hà Nội hoặc hình thức làm việc linh hoạt.',
      'contact.phoneLabel': 'Số điện thoại',
      'contact.locLabel': 'Địa điểm',
      'contact.locVal': 'Hà Nội, Việt Nam',
      'contact.copy': 'Sao chép Email',
      'contact.copyPhone': 'Sao chép SĐT',
      'footer.top': 'Về đầu trang ↑',
    },
    en: {
      skip: 'Skip to main content',
      'nav.about': 'Strengths',
      'nav.works': 'Projects',
      'nav.angles': 'Workflow',
      'nav.background': 'Education & Skills',
      'nav.contact': 'Contact',
      'nav.print': 'Export PDF',
      'hero.eyebrow': 'Content Marketing Intern • Hanoi',
      'hero.roleHeadline': 'Ha Pham Hong Ngoc',
      'hero.subHeadline': 'Insight-led & structured content marketing',
      'hero.lead':
        'Second-year <strong>Digital Marketing</strong> student at <strong>Foreign Trade University (FTU)</strong> with a <strong>8.5/10 GPA</strong> and <strong>IELTS 7.0</strong>. Experienced in developing content angles, editing fanpage posts, writing seminar PR recaps, and designing social visuals in Canva.',
      'hero.ctaWorks': 'Explore 4 key projects',
      'hero.ctaEmail': 'Copy Email',
      'hero.metric1Label': 'Cumulative GPA (FTU)',
      'hero.metric2Label': 'English',
      'hero.metric3Label': 'Korean',
      'hero.metric3Value': 'Elementary',
      'hero.birth': '08/02/2007 • Hanoi, Vietnam',
      'hero.quote':
        '“Study reader behavior before picking an angle; keep copy clear and aligned with the visual.”',
      'hero.roleKey': 'Target Role',
      'hero.majorKey': 'Program',
      'hero.majorVal': 'Digital Marketing — FTU',
      'hero.platformKey': 'Channels',
      'hero.toolsKey': 'Core Tools',
      'about.kicker': '01 / Core Strengths',
      'about.title': 'Three pillars behind my content work',
      'about.desc':
        'Combining formal Digital Marketing training at FTU with hands-on campus communications work.',
      'about.p1Title': 'Insight & Behavior Analysis',
      'about.p1Text':
        'Applying FTU coursework in Consumer Behavior and Statistics & Data Analysis to choose angles tailored to reader needs.',
      'about.p2Title': 'Copy & Visual Alignment',
      'about.p2Text':
        'Collaborating smoothly with designers or creating assets in Canva so words and visuals tell one unified story.',
      'about.p3Title': 'Languages & Trend Fluency',
      'about.p3Text':
        'With IELTS 7.0 and elementary Korean, I study international marketing references, write natural English copy, and track youth trends.',
      'works.kicker': '02 / Projects & Experience',
      'works.title': 'Communications work & campus activities',
      'works.filterAll': 'All',
      'works.filterSocial': 'Social & Fanpage',
      'works.filterCampaign': 'Campaigns & Contests',
      'works.filterEvent': 'Events & PR',
      'works.tagSocial': 'Fanpage & Branding',
      'works.tagCampaign': 'Marketing Contest',
      'works.tagProject': 'Academic Project',
      'works.tagEvent': 'PR & Events',
      'works.c1Role': 'Communications Collaborator • FTU School of Business',
      'works.c1Title': 'Fanpage Editorial Series & K65 Freshmen Welcome',
      'works.c1Summary':
        'Developed content angles, edited promotional posts for academic and career events, wrote the K65 welcome series, and synced copy with visuals.',
      'works.c2Role': "Team Member (FITYMI) • L'Oréal Brandstorm 2026",
      'works.c2Title': 'Market Research & Gen Z Campaign Concept',
      'works.c2Summary':
        'Analyzed market context, uncovered youth consumer insights, and proposed communication ideas to reach young audiences.',
      'works.c3Role': 'Content & Visual Creator • Digital Marketing Program',
      'works.c3Title': 'Digital Marketing Program Communications Project',
      'works.c3Summary':
        'Built the overall content concept and designed a cohesive set of social media graphics across platforms.',
      'works.c4Role': 'Collaborator • Institute of Economics & International Business (FTU)',
      'works.c4Title': 'Seminar PR Writing & Event Coordination',
      'works.c4Summary':
        'Drafted seminar announcements, press notes, and event recaps while supporting logistics and speaker reception for corporate programs.',
      'works.viewDetail': 'Read project details',
      'angles.kicker': '03 / Execution Workflow',
      'angles.title': 'How each content format is structured',
      'angles.desc':
        'Switch formats below to see how I translate a communications goal into an opening hook, structured body, and clear call to action.',
      'angles.tab1': 'Social Storytelling (Facebook / IG)',
      'angles.tab2': 'Event PR & Recap Articles',
      'angles.tab3': 'Campaign Concept & Short-form',
      'bg.kicker': '04 / Credentials',
      'bg.title': 'Education, Experience & Toolkit',
      'bg.eduTitle': 'Education',
      'bg.present': 'Present',
      'bg.ftuName': 'Foreign Trade University (FTU)',
      'bg.ftuMajor': 'Digital Marketing • Cumulative GPA: 8.5/10',
      'bg.ftuCourses':
        'Relevant coursework: Marketing Management, Service Management, Consumer Behavior, Statistics & Data Analysis.',
      'bg.hsName': 'Tran Phu High School for the Gifted',
      'bg.hsClass': 'Chemistry Specialized Class',
      'bg.hsDetail': 'Built structured analytical thinking and discipline under intensive academic standards.',
      'bg.expTitle': 'Communications Experience',
      'bg.exp1Title': 'Communications Collaborator — School of Business (FTU)',
      'bg.exp1Desc':
        'Crafted content angles, wrote academic/career event copy, edited K65 welcome posts, and coordinated copy-visual alignment.',
      'bg.exp2Title': 'Collaborator — Institute of Economics & International Business (FTU)',
      'bg.exp2Desc':
        'Prepared press notes, seminar previews, and event recap series; coordinated logistics, speaker reception, and corporate connection events.',
      'bg.skillsTitle': 'Core Competencies',
      'bg.s1': 'Content planning aligned with campaign objectives',
      'bg.s2': 'Multi-platform social copywriting (Facebook, Instagram, TikTok)',
      'bg.s3': 'Storytelling & tone-of-voice adaptation across brand identities',
      'bg.s4': 'Target persona research & audience insight extraction',
      'bg.toolsHead': 'Design & Tools',
      'bg.kwChip': 'Keyword Research (basic)',
      'bg.analyticsChip': 'Post Performance Analysis (basic)',
      'bg.langHead': 'Languages',
      'bg.enTitle': 'English',
      'bg.enDesc': 'Read international marketing materials, translate, and write natural English copy.',
      'bg.koTitle': 'Korean',
      'bg.koLevel': 'Elementary',
      'bg.koDesc': 'Basic conversation and active awareness of Korean cultural and media trends.',
      'contact.kicker': '05 / Recruitment Contact',
      'contact.title': 'Available for Content Marketing Intern roles',
      'contact.desc':
        'Ready for interviews and Content Marketing Intern opportunities in Hanoi or hybrid setups.',
      'contact.phoneLabel': 'Phone',
      'contact.locLabel': 'Location',
      'contact.locVal': 'Hanoi, Vietnam',
      'contact.copy': 'Copy Email',
      'contact.copyPhone': 'Copy Phone',
      'footer.top': 'Back to top ↑',
    },
  };

  const tabData = {
    vi: {
      social: {
        badge: 'Facebook • Instagram',
        title: 'Social Storytelling & Gắn kết cộng đồng',
        desc: 'Áp dụng cho tuyến bài Chào tân sinh viên (K65) và bài quảng bá sự kiện học thuật – hướng nghiệp.',
        checklist: [
          'Xác định tâm lý người đọc (tò mò, lo lắng, háo hức) trước khi chọn hook mở đầu.',
          'Giữ văn phong gần gũi, đúng nhận diện của đơn vị đăng tải.',
          'Brief rõ ràng cho team thiết kế để headline trên ảnh bổ trợ cho caption, không lặp chữ.',
        ],
        previewPlatform: 'Cấu trúc bài Social mẫu',
        previewTag: 'Copy × Visual Sync',
        steps: [
          {
            label: '1. Hook (1–2 dòng đầu)',
            text: 'Chạm thẳng vào trải nghiệm thật của sinh viên/khách hàng trẻ để giữ nhịp dừng lướt.',
          },
          {
            label: '2. Body (Khai triển insight & giá trị)',
            text: 'Chia đoạn thoáng mắt, kể câu chuyện hoặc nêu rõ lợi ích khi tham gia sự kiện/chương trình.',
          },
          {
            label: '3. CTA & Visual Cue',
            text: 'Lời kêu gọi hành động tự nhiên đi kèm ấn phẩm Canva đồng bộ màu sắc.',
          },
        ],
      },
      pr: {
        badge: 'Thông cáo • Tổng kết chuyên môn',
        title: 'Bài viết PR Hội thảo & Kết nối Doanh nghiệp',
        desc: 'Kinh nghiệm đúc kết từ vai trò Cộng tác viên tại Viện Kinh tế và Kinh doanh Quốc tế (FTU).',
        checklist: [
          'Chuyển hóa nội dung chuyên môn của diễn giả thành thông điệp dễ tiếp cận với sinh viên.',
          'Đảm bảo tính chính xác về tên gọi, chức danh diễn giả, doanh nghiệp đối tác và khung giờ.',
          'Kết hợp ảnh tư liệu sự kiện để bài tổng kết vừa trang trọng vừa truyền cảm hứng.',
        ],
        previewPlatform: 'Cấu trúc bài PR / Recap',
        previewTag: 'Academic & Corporate Tone',
        steps: [
          {
            label: '1. Lead (5W1H súc tích)',
            text: 'Tóm gọn sự kiện, đơn vị tổ chức, diễn giả khách mời và giá trị cốt lõi ngay trong đoạn mở đầu.',
          },
          {
            label: '2. Key Takeaways (Điểm nhấn chuyên môn)',
            text: 'Hệ thống hóa 3–4 góc nhìn đắt giá từ hội thảo theo gạch đầu dòng mạch lạc.',
          },
          {
            label: '3. Closing & Appreciation',
            text: 'Lời cảm ơn diễn giả, doanh nghiệp đồng hành và mở hướng kết nối cho các chương trình tiếp theo.',
          },
        ],
      },
      campaign: {
        badge: "L'Oréal Brandstorm • Marketing số",
        title: 'Ý tưởng Chiến dịch & Nội dung Đa nền tảng',
        desc: 'Từ nghiên cứu thị trường đến đề xuất concept tiếp cận khách hàng trẻ (Gen Z).',
        checklist: [
          'Nghiên cứu thị trường & hành vi tiêu dùng để tìm góc tiếp cận truyền thông phù hợp.',
          'Xây dựng concept xuyên suốt để triển khai linh hoạt từ bài viết Facebook đến video ngắn TikTok.',
          'Theo dõi chỉ số tương tác cơ bản và từ khóa nhằm tối ưu nội dung qua từng giai đoạn.',
        ],
        previewPlatform: 'Luồng triển khai Concept',
        previewTag: 'Insight → Idea → Asset',
        steps: [
          {
            label: '1. Research & Insight',
            text: 'Thu thập dữ liệu nền, quan sát xu hướng mạng xã hội và xác định rào cản/động lực của khách hàng trẻ.',
          },
          {
            label: '2. Big Idea & Content Pillars',
            text: 'Chốt thông điệp chủ đạo và chia 3–4 tuyến nội dung (Giáo dục, Truyền cảm hứng, Tương tác, Chuyển đổi).',
          },
          {
            label: '3. Production & Optimization',
            text: 'Thiết kế ấn phẩm trên Canva, viết kịch bản/caption đa nền tảng và đánh giá hiệu quả bài đăng.',
          },
        ],
      },
    },
    en: {
      social: {
        badge: 'Facebook • Instagram',
        title: 'Social Storytelling & Community Engagement',
        desc: 'Applied in the K65 Freshmen Welcome series and academic/career event promotions at FTU.',
        checklist: [
          'Identify reader emotions (curiosity, hesitation, excitement) before drafting the opening hook.',
          'Maintain a relatable voice that stays true to the brand identity.',
          'Align closely with visual designers so the graphic headline complements rather than repeats the caption.',
        ],
        previewPlatform: 'Social Post Blueprint',
        previewTag: 'Copy × Visual Sync',
        steps: [
          {
            label: '1. Thumb-stopping Hook',
            text: 'Open with a relatable student/youth moment or sharp question in the first two lines.',
          },
          {
            label: '2. Scannable Story & Value',
            text: 'Structure short paragraphs that clearly show why the event or topic matters to the reader.',
          },
          {
            label: '3. Natural CTA & Visual Pair',
            text: 'Prompt comments, shares, or sign-ups alongside cohesive Canva or designer-crafted visuals.',
          },
        ],
      },
      pr: {
        badge: 'Press Release • Event Recap',
        title: 'Seminar PR & Corporate Connection Writing',
        desc: 'Grounded in hands-on editorial support at FTU Institute of Economics & International Business.',
        checklist: [
          'Translate specialized academic/industry topics into clear takeaways for students.',
          'Verify speaker titles, partner names, and event details with high accuracy.',
          'Pair structured recaps with on-site event photography to convey credibility and warmth.',
        ],
        previewPlatform: 'PR / Recap Structure',
        previewTag: 'Academic & Corporate Tone',
        steps: [
          {
            label: '1. Concise 5W1H Lead',
            text: 'Summarize the event, organizers, guest speakers, and core theme in the opening paragraph.',
          },
          {
            label: '2. Key Takeaways',
            text: 'Distill 3–4 actionable insights from speakers into clean, readable bullet points.',
          },
          {
            label: '3. Closing & Appreciation',
            text: 'Acknowledge speakers and corporate partners while bridging toward upcoming initiatives.',
          },
        ],
      },
      campaign: {
        badge: "L'Oréal Brandstorm • Digital MKT",
        title: 'Campaign Ideation & Multi-platform Rollout',
        desc: 'Connecting market research with Gen Z insights and social execution.',
        checklist: [
          'Analyze market context and consumer behavior to spot relevant communication angles.',
          'Build a unified concept adaptable across Facebook posts, Instagram carousels, and TikTok shorts.',
          'Review basic keyword relevance and post metrics to refine future iterations.',
        ],
        previewPlatform: 'Campaign Workflow',
        previewTag: 'Insight → Idea → Asset',
        steps: [
          {
            label: '1. Research & Insight',
            text: 'Gather market context, observe social trends, and define target audience drivers and barriers.',
          },
          {
            label: '2. Core Concept & Pillars',
            text: 'Establish one central message and organize 3–4 content pillars across awareness and engagement.',
          },
          {
            label: '3. Asset Creation & Review',
            text: 'Design visual assets in Canva, tailor copy per platform, and track post performance.',
          },
        ],
      },
    },
  };

  const cases = {
    vi: {
      'ftu-business': {
        kicker: '2026 – 2027 • Fanpage & Branding',
        title: 'Cộng tác viên Truyền thông — Trường Kinh doanh (FTU)',
        sub: 'Quảng bá sự kiện học thuật, hướng nghiệp & Chuỗi bài chào tân sinh viên K65',
        context:
          'Fanpage chính thức của Trường Kinh doanh (Đại học Ngoại thương) là kênh kết nối thông tin học thuật, cơ hội nghề nghiệp và đời sống sinh viên. Yêu cầu đặt ra là giữ được sự chỉn chu của đơn vị đào tạo nhưng vẫn gần gũi với sinh viên.',
        actions: [
          'Đề xuất content angle và trực tiếp viết bài truyền thông cho các sự kiện học thuật, hướng nghiệp.',
          'Biên tập tuyến nội dung chào đón tân sinh viên (K65), chú trọng giọng văn thân thiện, đúng nhận diện và khuyến khích tương tác tự nhiên.',
          'Làm việc song song với đội ngũ thiết kế để thống nhất thông điệp giữa câu chữ (copy) và hình ảnh (visual).',
        ],
        skills: ['Content Angle', 'Facebook Copywriting', 'Tone of Voice', 'Copy–Visual Alignment'],
      },
      'loreal-brandstorm': {
        kicker: '2026 • Cuộc thi chuyên môn',
        title: "L'Oréal Brandstorm 2026 — Đội FITYMI",
        sub: 'Nghiên cứu thị trường & Xây dựng ý tưởng chiến dịch tiếp cận khách hàng trẻ',
        context:
          "L'Oréal Brandstorm là sân chơi sáng tạo marketing đòi hỏi tư duy giải quyết vấn đề kinh doanh thực tế gắn với thị hiếu khách hàng trẻ.",
        actions: [
          'Tham gia nghiên cứu thị trường, tổng hợp dữ liệu ngành hàng và hành vi người tiêu dùng trẻ.',
          'Đóng góp xây dựng ý tưởng chiến dịch truyền thông và đề xuất giải pháp tiếp cận phù hợp với tệp khách hàng mục tiêu.',
          'Rèn luyện tư duy làm việc nhóm, bảo vệ ý tưởng bằng lập luận có cơ sở dữ liệu.',
        ],
        skills: ['Market Research', 'Youth Insight', 'Campaign Ideation', 'Team Presentation'],
      },
      'digital-mkt-project': {
        kicker: '2026 • Dự án chuyên ngành',
        title: 'Dự án Truyền thông Chương trình Marketing số',
        sub: 'Lên concept nội dung & Thiết kế ấn phẩm mạng xã hội',
        context:
          'Dự án thực hành thuộc chuyên ngành Digital Marketing tại FTU, yêu cầu biến kiến thức lý thuyết thành bộ sản phẩm truyền thông hoàn chỉnh trên mạng xã hội.',
        actions: [
          'Trực tiếp xây dựng concept nội dung chủ đạo, đảm bảo tính nhất quán cho chuỗi bài đăng.',
          'Tự thiết kế các ấn phẩm truyền thông trên Canva phù hợp chuẩn kích thước và thẩm mỹ mạng xã hội.',
          'Kết hợp tư duy từ khóa và cấu trúc bài viết để tối ưu khả năng tiếp cận người đọc.',
        ],
        skills: ['Content Concept', 'Canva Design', 'Social Media Publishing', 'Keyword Thinking'],
      },
      'ftu-ieib': {
        kicker: '2025 – 2026 • PR & Sự kiện',
        title: 'Cộng tác viên — Viện Kinh tế và Kinh doanh Quốc tế (FTU)',
        sub: 'Biên tập thông cáo, bài tổng kết hội thảo & Điều phối kết nối doanh nghiệp',
        context:
          'Các hội thảo chuyên môn và chương trình kết nối doanh nghiệp – sinh viên đòi hỏi sự chuẩn mực trong thông tin truyền thông và chỉn chu ở khâu vận hành thực tế.',
        actions: [
          'Hỗ trợ soạn thảo thông cáo, bài viết giới thiệu hội thảo và tuyến bài tổng kết sự kiện chuyên môn của Viện.',
          'Tham gia điều phối hậu cần, đón tiếp diễn giả khách mời và hỗ trợ vận hành các hoạt động kết nối doanh nghiệp – sinh viên.',
        ],
        skills: ['PR Writing', 'Event Recap', 'Logistics Coordination', 'Speaker Hospitality'],
      },
    },
    en: {
      'ftu-business': {
        kicker: '2026 – 2027 • Fanpage & Branding',
        title: 'Communications Collaborator — FTU School of Business',
        sub: 'Academic & career event promotion + K65 Freshmen Welcome series',
        context:
          'The official fanpage of the School of Business at Foreign Trade University connects students with academic initiatives, career opportunities, and campus life—requiring a balance between institutional credibility and relatable student energy.',
        actions: [
          'Generated content angles and wrote promotional copy for academic and career-oriented events.',
          'Edited the K65 freshmen welcome content series with a warm, on-brand tone designed to encourage community engagement.',
          'Collaborated closely with designers to align written copy and visual storytelling.',
        ],
        skills: ['Content Angle', 'Facebook Copywriting', 'Tone of Voice', 'Copy–Visual Alignment'],
      },
      'loreal-brandstorm': {
        kicker: '2026 • Marketing Competition',
        title: "L'Oréal Brandstorm 2026 — Team FITYMI",
        sub: 'Market research & youth-focused campaign ideation',
        context:
          "L'Oréal Brandstorm challenges student teams to solve real brand and marketing briefs with sharp consumer understanding and innovative communication concepts.",
        actions: [
          'Conducted market research and synthesized insights around young consumer behavior.',
          'Co-developed the communication campaign concept and proposed engagement solutions tailored to youth audiences.',
        ],
        skills: ['Market Research', 'Youth Insight', 'Campaign Ideation', 'Team Presentation'],
      },
      'digital-mkt-project': {
        kicker: '2026 • Academic Project',
        title: 'Digital Marketing Program Communications Project',
        sub: 'Content concepting & social media visual design',
        context:
          'A hands-on communications project within the FTU Digital Marketing curriculum focused on turning marketing theory into publish-ready social assets.',
        actions: [
          'Developed the overarching content concept to keep all posts cohesive.',
          'Designed social media visuals directly in Canva tailored for platform readability and aesthetic appeal.',
        ],
        skills: ['Content Concept', 'Canva Design', 'Social Media Assets', 'Keyword Thinking'],
      },
      'ftu-ieib': {
        kicker: '2025 – 2026 • PR & Events',
        title: 'Collaborator — Institute of Economics & International Business (FTU)',
        sub: 'Seminar PR writing, event recaps & corporate connection logistics',
        context:
          'Academic seminars and business-student networking programs require accurate, polished external communication as well as reliable on-site coordination.',
        actions: [
          'Drafted press notes, seminar preview articles, and post-event recap series.',
          'Supported event logistics, speaker reception, and day-of operations for corporate-student connection programs.',
        ],
        skills: ['PR Writing', 'Event Recap', 'Logistics Coordination', 'Speaker Hospitality'],
      },
    },
  };

  function renderShowcaseTab(tabKey) {
    currentTab = tabKey;
    const data = tabData[currentLang][tabKey];
    const panel = document.getElementById('showcasePanel');
    if (!panel || !data) return;

    panel.innerHTML = `
      <div class="angle-layout">
        <div class="angle-meta">
          <span class="angle-badge">${data.badge}</span>
          <h3>${data.title}</h3>
          <p class="angle-desc">${data.desc}</p>
          <ul class="angle-checklist">
            ${data.checklist.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </div>
        <div class="angle-preview">
          <div class="angle-preview-head">
            <strong>${data.previewPlatform}</strong>
            <span>${data.previewTag}</span>
          </div>
          <div class="angle-structure">
            ${data.steps
              .map(
                (step) => `
              <div class="structure-step">
                <strong>${step.label}</strong>
                <p>${step.text}</p>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </div>
    `;
  }

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const translation = i18n[lang][key];
      if (translation !== undefined) {
        el.innerHTML = translation;
      }
    });

    document.querySelectorAll('.lang-pill').forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.lang === lang);
    });

    renderShowcaseTab(currentTab);
  }

  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'vi' ? 'en' : 'vi');
    });
  }

  document.querySelectorAll('.showcase-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.showcase-tab').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      renderShowcaseTab(tab.dataset.tab);
    });
  });

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      document.querySelectorAll('.work-card').forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        const visible = filter === 'all' || categories.includes(filter);
        card.classList.toggle('is-hidden', !visible);
      });
    });
  });

  const modal = document.getElementById('caseModal');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');

  function openCaseModal(caseKey, triggerEl) {
    const item = cases[currentLang][caseKey];
    if (!item || !modal || !modalBody) return;
    lastTriggerEl = triggerEl || document.activeElement;

    const contextHeading = currentLang === 'vi' ? 'Bối cảnh & Mục tiêu' : 'Context & Objective';
    const actionHeading = currentLang === 'vi' ? 'Vai trò & Công việc thực hiện' : 'Role & Key Contributions';
    const skillsHeading = currentLang === 'vi' ? 'Kỹ năng áp dụng' : 'Skills Applied';

    modalBody.innerHTML = `
      <div class="modal-kicker">${item.kicker}</div>
      <h3 class="modal-title" id="modalTitle">${item.title}</h3>
      <p class="modal-sub">${item.sub}</p>

      <div class="modal-block">
        <h4>${contextHeading}</h4>
        <p>${item.context}</p>
      </div>

      <div class="modal-block">
        <h4>${actionHeading}</h4>
        <ul>
          ${item.actions.map((a) => `<li>${a}</li>`).join('')}
        </ul>
      </div>

      <div class="modal-block">
        <h4>${skillsHeading}</h4>
        <div class="chip-wrap">
          ${item.skills.map((s) => `<span class="skill-chip">${s}</span>`).join('')}
        </div>
      </div>
    `;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeCaseModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
      lastTriggerEl = null;
    }
  }

  document.querySelectorAll('[data-open-case]').forEach((btn) => {
    btn.addEventListener('click', () => openCaseModal(btn.dataset.openCase, btn));
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeCaseModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeCaseModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) {
      closeCaseModal();
    }
  });

  const toastEl = document.getElementById('toast');
  let toastTimer;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(value);
        showToast(currentLang === 'vi' ? `Đã sao chép: ${value}` : `Copied: ${value}`);
      } catch {
        showToast(value);
      }
    });
  });

  const printBtn = document.getElementById('printBtn');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }

  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileDrawer.hidden;
      mobileDrawer.hidden = !isHidden;
      mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.hidden = true;
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  renderShowcaseTab('social');
})();
