// The words of the interface, in each language. English is the source of truth:
// `vi` is typed as Record<MessageKey, string>, so the build fails if a key is
// missing from it. To add a language, add another Record and register it in `messages`.
//
// What is NOT here: blog posts and project pages. They are markdown files in
// content/ and stay in English.

export const en = {
  // Header and footer
  'nav.projects': 'Projects',
  'nav.blog': 'Blog',
  'theme.toggle': 'Toggle light and dark theme',
  'footer.license': 'Open source under',
  'footer.disclaimer':
    "W'xOps IDP is an independent community project. It is not affiliated with or endorsed by Crossplane, the CNCF or the Linux Foundation. Kubernetes, Crossplane and other names are trademarks of their respective owners.",
  'footer.vietnam': 'Made in Vietnam',
  'footer.discussions': 'Discussions',
  'footer.issues': 'Issues',

  // Home: hero
  'hero.eyebrow': 'Open source · Independent community',
  'hero.title': 'Open-source building blocks for Internal Developer Platforms',
  'hero.intro1':
    "W'xOps IDP is an independent community that builds open source in the open: control planes for agentic, networking and security in Kubernetes. Each one is a small, focused project, made with the cloud native ecosystem around it, with",
  'hero.intro2': 'at the center and tools from the',
  'hero.intro3': 'alongside it.',
  'hero.explore': 'Explore the landscape',
  'hero.join': 'Join the community',

  // Home: ideas
  'idea.api.title': 'Everything is an API',
  'idea.api.text':
    'Each project is a set of Kubernetes resources, reconciled by Crossplane. Git stays the source of truth, and every change is reviewable.',
  'idea.small.title': 'Small and composable',
  'idea.small.text':
    'One job per project. Use one on its own, or combine them into the control plane your platform needs.',
  'idea.eco.title': 'Built with the ecosystem',
  'idea.eco.text':
    'We work with the cloud native tools you already run, rather than replacing them, and we build in the open so anyone can read, use and extend it.',

  // Home: landscape
  'landscape.title': 'The landscape',
  'landscape.intro':
    'Three control planes, and the projects that make them up. Pick a project to see what it does, or switch to cards for the details.',
  'landscape.frame': "W'xOps IDP landscape",
  'landscape.view': 'Landscape view',
  'landscape.icons': 'Icons',
  'landscape.cards': 'Cards',
  'landscape.empty': 'No project here yet.',
  'landscape.note1':
    'This landscape is built from markdown files. Anything that belongs in one of these control planes is welcome: add a file to',
  'landscape.note2': 'with a pull request.',

  // Projects (cards, popup, page)
  'project.features': 'Core features',
  'project.overview': 'Overview & demo',
  'project.overviewFull': 'Full overview & demo',
  'project.docs': 'Docs',
  'project.close': 'Close',
  'project.back': '← All projects',
  'project.readDocs': 'Read the docs',
  'project.viewGithub': 'View on GitHub',
  'project.demo': 'Demo',
  'project.how': 'How it works',
  'project.swipe': 'Swipe sideways to see all of it.',
  'project.fullSize': 'Open full size',

  // Home: blog and get involved
  'blog.fromBlog': 'From the blog',
  'blog.all': 'All posts',
  'blog.title': 'Blog',
  'blog.intro': "News and notes from the W'xOps IDP community.",
  'blog.empty': 'Nothing here yet.',
  'blog.englishOnly': 'Posts are in English for now.',
  'blog.back': '← Blog',
  'toc.title': 'On this page',
  'involved.title': 'Get involved',
  'involved.use.title': 'Use a project',
  'involved.use.text': 'Every project has a quick start and its own documentation. Try one on a local cluster.',
  'involved.contribute.title': 'Contribute',
  'involved.contribute.text':
    'A bug report, an idea, a fix, a new project, or help with one that exists: all welcome. Read the',
  'involved.contribute.link': 'contributing guide',
  'involved.hello.title': 'Say hello',
  'involved.hello.text': 'Questions and ideas go in',
  'involved.hello.link': 'GitHub Discussions',
} as const satisfies Record<string, string>

export type MessageKey = keyof typeof en

const vi: Record<MessageKey, string> = {
  'nav.projects': 'Dự án',
  'nav.blog': 'Blog',
  'theme.toggle': 'Chuyển giao diện sáng hoặc tối',
  'footer.license': 'Mã nguồn mở theo giấy phép',
  'footer.disclaimer':
    "W'xOps IDP là một dự án cộng đồng độc lập. Dự án không liên kết với, cũng không được bảo trợ bởi Crossplane, CNCF hay Linux Foundation. Kubernetes, Crossplane và các tên khác là nhãn hiệu của chủ sở hữu tương ứng.",
  'footer.vietnam': 'Made in Vietnam',
  'footer.discussions': 'Thảo luận',
  'footer.issues': 'Issues',

  'hero.eyebrow': 'Mã nguồn mở · Cộng đồng độc lập',
  'hero.title': 'Những mã nguồn mở xây dựng cho Internal Developer Platform',
  'hero.intro1':
    "W'xOps IDP là một cộng đồng độc lập xây dựng mã nguồn mở một cách công khai: các control plane cho agentic, networking và security trong Kubernetes. Mỗi control plane là một dự án nhỏ, tập trung, được xây dựng cùng hệ sinh thái cloud native xung quanh, với",
  'hero.intro2': 'ở trung tâm và các công cụ từ',
  'hero.intro3': 'đi kèm.',
  'hero.explore': 'Khám phá landscape',
  'hero.join': 'Tham gia cộng đồng',

  'idea.api.title': 'Mọi thứ là API',
  'idea.api.text':
    'Mỗi dự án là một tập tài nguyên Kubernetes, được Crossplane đồng bộ. Git là nguồn sự thật, và mọi thay đổi đều có thể review.',
  'idea.small.title': 'Nhỏ và dễ kết hợp',
  'idea.small.text':
    'Mỗi dự án làm một việc. Dùng riêng lẻ, hoặc kết hợp lại thành control plane mà nền tảng của bạn cần.',
  'idea.eco.title': 'Xây cùng hệ sinh thái',
  'idea.eco.text':
    'Chúng tôi làm việc với các công cụ cloud native bạn đang chạy thay vì thay thế chúng, và xây dựng công khai để ai cũng có thể đọc, dùng và mở rộng.',

  'landscape.title': 'Landscape',
  'landscape.intro':
    'Ba control plane và các dự án tạo nên chúng. Chọn một dự án để xem nó làm gì, hoặc chuyển sang dạng thẻ để xem chi tiết.',
  'landscape.frame': "Landscape của W'xOps IDP",
  'landscape.view': 'Chế độ xem landscape',
  'landscape.icons': 'Biểu tượng',
  'landscape.cards': 'Thẻ',
  'landscape.empty': 'Chưa có dự án nào ở đây.',
  'landscape.note1':
    'Landscape này được tạo từ các tệp markdown. Bất cứ thứ gì thuộc về một control plane ở đây đều được chào đón: hãy thêm một tệp vào',
  'landscape.note2': 'bằng pull request.',

  'project.features': 'Tính năng chính',
  'project.overview': 'Tổng quan & demo',
  'project.overviewFull': 'Tổng quan đầy đủ & demo',
  'project.docs': 'Tài liệu',
  'project.close': 'Đóng',
  'project.back': '← Tất cả dự án',
  'project.readDocs': 'Đọc tài liệu',
  'project.viewGithub': 'Xem trên GitHub',
  'project.demo': 'Demo',
  'project.how': 'Cách hoạt động',
  'project.swipe': 'Vuốt ngang để xem toàn bộ.',
  'project.fullSize': 'Mở kích thước đầy đủ',

  'blog.fromBlog': 'Từ blog',
  'blog.all': 'Tất cả bài viết',
  'blog.title': 'Blog',
  'blog.intro': "Tin tức và ghi chú từ cộng đồng W'xOps IDP.",
  'blog.empty': 'Chưa có bài viết nào.',
  'blog.englishOnly': 'Hiện các bài viết chỉ có bằng tiếng Anh.',
  'blog.back': '← Blog',
  'toc.title': 'Trong trang này',
  'involved.title': 'Tham gia cùng chúng tôi',
  'involved.use.title': 'Dùng một dự án',
  'involved.use.text': 'Mỗi dự án có hướng dẫn nhanh và tài liệu riêng. Hãy thử một dự án trên cluster local.',
  'involved.contribute.title': 'Đóng góp',
  'involved.contribute.text':
    'Báo lỗi, một ý tưởng, một bản sửa, một dự án mới, hay góp sức cho dự án có sẵn: đều được chào đón. Hãy đọc',
  'involved.contribute.link': 'hướng dẫn đóng góp',
  'involved.hello.title': 'Chào hỏi',
  'involved.hello.text': 'Câu hỏi và ý tưởng xin gửi tại',
  'involved.hello.link': 'GitHub Discussions',
}

export type Lang = 'en' | 'vi'

export const languages: Lang[] = ['en', 'vi']

export const messages: Record<Lang, Record<MessageKey, string>> = { en, vi }
