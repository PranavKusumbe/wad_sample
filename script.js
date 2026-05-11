/* ============================================
   NOVA BLOG — JavaScript Engine
   ============================================ */

// ——————————————————————————————————
// Blog Data Store
// ——————————————————————————————————
const blogData = [
  {
    id: 1,
    title: "The Future of AI: How Machine Learning is Reshaping Everything",
    excerpt: "Explore the cutting edge of artificial intelligence and discover how deep learning models are transforming industries from healthcare to creative arts.",
    content: `
      <p>Artificial intelligence has moved far beyond the realm of science fiction into a practical, everyday technology that shapes how we work, communicate, and create. The pace of innovation in this field is genuinely staggering.</p>

      <h2>The Rise of Foundation Models</h2>
      <p>Large language models and multimodal AI systems represent a fundamental shift in how we approach computing. Unlike traditional software that follows explicit instructions, these models learn patterns from vast datasets and can generalize to entirely new tasks.</p>

      <blockquote>"The best way to predict the future is to invent it." — Alan Kay</blockquote>

      <p>This paradigm shift means that AI is no longer just a tool for automation — it's becoming a creative partner, a research assistant, and a bridge between human intention and digital execution.</p>

      <h2>Real-World Applications</h2>
      <p>From drug discovery that would have taken decades to personalized education systems that adapt to each learner, AI is unlocking possibilities that were previously unimaginable. The healthcare sector alone has seen revolutionary advances in diagnostic imaging, protein folding prediction, and clinical trial optimization.</p>

      <h3>Key Areas of Impact</h3>
      <ul>
        <li>Healthcare diagnostics and personalized medicine</li>
        <li>Climate modeling and environmental science</li>
        <li>Creative tools for art, music, and writing</li>
        <li>Autonomous systems and robotics</li>
        <li>Scientific research acceleration</li>
      </ul>

      <p>The convergence of increased compute power, better algorithms, and larger datasets means we're only scratching the surface of what's possible. The next decade promises even more transformative breakthroughs.</p>

      <h2>Ethical Considerations</h2>
      <p>With great power comes great responsibility. As AI systems become more capable, we must grapple with questions of bias, transparency, privacy, and the societal impact of automation. Building AI that is fair, interpretable, and aligned with human values is one of the most important challenges of our time.</p>

      <p>The conversation around AI ethics isn't just for technologists — it requires input from policymakers, ethicists, social scientists, and the public at large. Only through collective dialogue can we ensure that the benefits of AI are shared broadly and its risks are managed thoughtfully.</p>
    `,
    category: "Technology",
    author: "Alex Rivera",
    authorInitials: "AR",
    date: "Feb 12, 2026",
    readTime: "8 min read",
    gradClass: "grad-thumb-1",
    tags: ["AI", "Machine Learning", "Technology", "Future"]
  },
  {
    id: 2,
    title: "Mastering Modern CSS: From Grid Layouts to Container Queries",
    excerpt: "A deep dive into the most powerful CSS features available today, including subgrid, container queries, cascade layers, and the new color functions.",
    content: `
      <p>CSS has undergone a remarkable evolution in recent years. What was once a simple styling language has become a powerful system capable of complex layouts, animations, and responsive design without a single line of JavaScript.</p>

      <h2>The Layout Revolution</h2>
      <p>CSS Grid and Flexbox fundamentally changed how we think about web layouts. But the innovation hasn't stopped — subgrid, container queries, and the <code>:has()</code> selector are pushing the boundaries even further.</p>

      <h3>Container Queries</h3>
      <p>Container queries allow components to respond to their container's size rather than the viewport. This is a game-changer for component-based architectures where a card might appear in a sidebar, main content area, or full-width hero section.</p>

      <pre><code>@container (min-width: 400px) {
  .card {
    grid-template-columns: 1fr 2fr;
  }
}</code></pre>

      <h2>The New Color Space</h2>
      <p>The <code>oklch()</code> color function provides perceptually uniform color manipulation. This means you can adjust lightness, chroma, and hue independently while maintaining consistent perceived brightness — something RGB and HSL struggle with.</p>

      <h2>Cascade Layers</h2>
      <p>The <code>@layer</code> rule lets you explicitly control the cascade order of your styles. This is incredibly powerful for managing specificity in large codebases and design systems.</p>

      <blockquote>"Good CSS is invisible. Great CSS makes you feel something." — Unknown</blockquote>

      <p>Modern CSS has become so capable that many previously JavaScript-only interactions can now be handled purely with CSS — scroll-driven animations, view transitions, and anchor positioning are just the beginning.</p>

      <h2>Looking Ahead</h2>
      <p>The CSS working group continues to push boundaries with proposals for native masonry layouts, first-class nesting, and even more powerful selector capabilities. The future of web styling has never been more exciting.</p>
    `,
    category: "Design",
    author: "Mia Chen",
    authorInitials: "MC",
    date: "Feb 10, 2026",
    readTime: "6 min read",
    gradClass: "grad-thumb-2",
    tags: ["CSS", "Web Design", "Frontend", "Layout"]
  },
  {
    id: 3,
    title: "Building Sustainable Software: Green Coding Practices for 2026",
    excerpt: "Learn how thoughtful engineering decisions can reduce the carbon footprint of software and contribute to a more sustainable digital ecosystem.",
    content: `
      <p>The tech industry accounts for approximately 4% of global carbon emissions — more than the aviation industry. As software engineers, we have both the opportunity and responsibility to write code that is not just efficient, but environmentally conscious.</p>

      <h2>The Hidden Cost of Computation</h2>
      <p>Every database query, every API call, every pixel rendered on screen consumes energy. While individual operations are tiny, at scale they add up to enormous energy consumption. Data centers worldwide consume about 1% of global electricity.</p>

      <h2>Principles of Green Coding</h2>
      <ul>
        <li><strong>Minimize data transfer:</strong> Compress assets, use efficient formats, and avoid unnecessary network requests</li>
        <li><strong>Optimize algorithms:</strong> A more efficient algorithm doesn't just run faster — it uses less energy</li>
        <li><strong>Lazy loading:</strong> Only compute and transfer what's actually needed</li>
        <li><strong>Cache aggressively:</strong> Recomputing the same results wastes energy</li>
        <li><strong>Choose efficient languages:</strong> The language choice can significantly impact energy consumption</li>
      </ul>

      <h2>Measuring Impact</h2>
      <p>Tools like the Website Carbon Calculator, Google's Carbon Footprint tools, and the Green Software Foundation's Software Carbon Intensity (SCI) specification make it possible to quantify the environmental impact of your software.</p>

      <blockquote>"The most sustainable code is the code you don't write." — A wise engineer</blockquote>

      <h2>The Business Case</h2>
      <p>Green coding isn't just good for the planet — it's good for business. More efficient software means lower hosting costs, better user experience, and increasingly, compliance with environmental regulations. Companies that lead in sustainability are also seeing benefits in talent attraction and brand perception.</p>
    `,
    category: "Engineering",
    author: "Jordan Park",
    authorInitials: "JP",
    date: "Feb 8, 2026",
    readTime: "7 min read",
    gradClass: "grad-thumb-3",
    tags: ["Sustainability", "Engineering", "Green Tech", "Best Practices"]
  },
  {
    id: 4,
    title: "Design Systems at Scale: Lessons from Building for Millions",
    excerpt: "An inside look at building and maintaining a design system that serves hundreds of engineers and designers across a global organization.",
    content: `
      <p>A design system is more than a component library — it's a shared language between design and engineering that enables teams to build consistent, high-quality experiences at scale. But building one that actually works requires careful thought about governance, flexibility, and adoption.</p>

      <h2>The Three Pillars</h2>
      <p>Successful design systems rest on three pillars: design tokens, components, and patterns. Tokens provide the foundational values (colors, spacing, typography), components provide reusable UI elements, and patterns provide guidance on how to combine them.</p>

      <h3>Design Tokens</h3>
      <p>Tokens are the atoms of your design system. They encode design decisions as named, platform-agnostic values that can be consumed by any technology — web, iOS, Android, or even print.</p>

      <pre><code>{
  "color": {
    "primary": { "value": "#6c5ce7" },
    "surface": { "value": "#12121a" }
  },
  "spacing": {
    "md": { "value": "16px" }
  }
}</code></pre>

      <h2>Governance Without Bureaucracy</h2>
      <p>The biggest challenge in design systems isn't technical — it's organizational. You need governance that ensures consistency without creating bottlenecks. This means clear contribution guidelines, automated quality checks, and a dedicated team that acts as stewards rather than gatekeepers.</p>

      <h2>Measuring Success</h2>
      <p>Track adoption metrics like component coverage, design token usage, and time-to-build for new features. But also measure qualitative outcomes: Are designers and engineers happier? Are products more consistent? Is onboarding faster?</p>

      <blockquote>"A design system is not a project. It's a product serving products." — Nathan Curtis</blockquote>

      <p>The most successful design systems are the ones that evolve with their users. Regular feedback loops, community contribution models, and iterative improvement are essential for long-term success.</p>
    `,
    category: "Design",
    author: "Mia Chen",
    authorInitials: "MC",
    date: "Feb 5, 2026",
    readTime: "9 min read",
    gradClass: "grad-thumb-4",
    tags: ["Design Systems", "UI/UX", "Components", "Scale"]
  },
  {
    id: 5,
    title: "WebAssembly Beyond the Browser: A Systems Programming Revolution",
    excerpt: "How WebAssembly is expanding far beyond web browsers to power serverless functions, IoT devices, and even blockchain smart contracts.",
    content: `
      <p>WebAssembly (Wasm) was originally conceived as a compilation target for running high-performance code in web browsers. But its story has grown far larger than anyone anticipated. Today, Wasm is emerging as a universal runtime that could fundamentally change how we think about software deployment.</p>

      <h2>The WASI Revolution</h2>
      <p>The WebAssembly System Interface (WASI) provides a standardized way for Wasm modules to interact with the operating system. This means code compiled to Wasm can run anywhere — on a server, in a browser, on an IoT device, or in a cloud function — with near-native performance and strong sandboxing guarantees.</p>

      <h2>Use Cases Beyond the Browser</h2>
      <ul>
        <li><strong>Edge Computing:</strong> Run complex logic at the edge with minimal cold start times</li>
        <li><strong>Plugin Systems:</strong> Safely execute untrusted code in applications</li>
        <li><strong>Serverless Functions:</strong> Sub-millisecond startup time vs. seconds for containers</li>
        <li><strong>Blockchain:</strong> Deterministic execution for smart contracts</li>
        <li><strong>IoT:</strong> Run the same code on embedded devices and servers</li>
      </ul>

      <h2>The Component Model</h2>
      <p>The Wasm Component Model enables composing applications from independently-developed components that can be written in different languages. Imagine using a Rust image processing library, a Python ML model, and a Go HTTP handler — all composed together seamlessly.</p>

      <blockquote>"If WASM+WASI existed in 2008, we wouldn't have needed to create Docker." — Solomon Hykes, Docker co-founder</blockquote>

      <h2>Getting Started</h2>
      <p>Languages like Rust, C/C++, Go, and AssemblyScript have mature toolchains for compiling to Wasm. The ecosystem is rapidly evolving, with runtimes like Wasmtime, Wasmer, and WasmEdge providing production-grade execution environments.</p>
    `,
    category: "Technology",
    author: "Alex Rivera",
    authorInitials: "AR",
    date: "Feb 2, 2026",
    readTime: "7 min read",
    gradClass: "grad-thumb-5",
    tags: ["WebAssembly", "Systems", "Performance", "Wasm"]
  },
  {
    id: 6,
    title: "The Psychology of Great User Experience",
    excerpt: "Understanding cognitive science principles that make interfaces feel intuitive, delightful, and effortless for users.",
    content: `
      <p>The best interfaces don't just look good — they feel inevitable. Behind every magical user experience lies a deep understanding of human cognition, perception, and behavior. Let's explore the psychological principles that separate good design from great design.</p>

      <h2>Cognitive Load Theory</h2>
      <p>Every decision, every option, every piece of information on screen adds cognitive load. The key to great UX is managing this load strategically — reducing unnecessary complexity while preserving power and flexibility for those who need it.</p>

      <h3>Hick's Law</h3>
      <p>The time to make a decision increases logarithmically with the number of choices. This doesn't mean removing options — it means organizing them thoughtfully. Progressive disclosure, smart defaults, and contextual relevance all help manage decision complexity.</p>

      <h2>The Power of Animation</h2>
      <p>Motion isn't decoration — it's communication. Well-designed animations help users understand spatial relationships, confirm actions, and maintain context during transitions. But timing is everything: too fast feels jarring, too slow feels sluggish.</p>

      <ul>
        <li><strong>Duration:</strong> 200-500ms for most UI animations</li>
        <li><strong>Easing:</strong> Use ease-out for entering elements, ease-in for exiting</li>
        <li><strong>Purpose:</strong> Every animation should serve a communicative purpose</li>
      </ul>

      <h2>Emotional Design</h2>
      <p>Don Norman's three levels of emotional design — visceral, behavioral, and reflective — provide a framework for creating products that resonate on a deeper level. The visceral level is about first impressions, behavioral about usability, and reflective about meaning and identity.</p>

      <blockquote>"People will forget what you said, people will forget what you did, but people will never forget how you made them feel." — Maya Angelou</blockquote>

      <h2>Designing for Delight</h2>
      <p>Delight isn't about adding whimsy — it's about exceeding expectations at moments that matter. A loading state that entertains, an error message that helps, a micro-interaction that acknowledges an accomplishment — these small moments create lasting positive impressions.</p>
    `,
    category: "Lifestyle",
    author: "Jordan Park",
    authorInitials: "JP",
    date: "Jan 28, 2026",
    readTime: "6 min read",
    gradClass: "grad-thumb-6",
    tags: ["UX", "Psychology", "Design", "Cognitive Science"]
  }
];

// ——————————————————————————————————
// Theme Management
// ——————————————————————————————————
function initTheme() {
  const saved = localStorage.getItem('nova-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeIcon(saved);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('nova-theme', next);
  updateThemeIcon(next);
}

function updateThemeIcon(theme) {
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
}

// ——————————————————————————————————
// Navbar Scroll Behavior
// ——————————————————————————————————
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  // Mobile menu
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('navbar-links');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const spans = menuBtn.querySelectorAll('span');
      if (navLinks.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });
  }
}

// ——————————————————————————————————
// Blog Card Rendering (Home Page)
// ——————————————————————————————————
function renderBlogCards(posts) {
  const grid = document.getElementById('blog-grid');
  if (!grid) return;

  if (posts.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <h3>No posts found</h3>
        <p>Try a different search term or category</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = posts.map((post, index) => `
    <article class="blog-card reveal stagger-${(index % 6) + 1}" onclick="window.location.href='blog.html?id=${post.id}'">
      <div class="card-image">
        <div class="card-image-bg ${post.gradClass}">
          <div class="card-thumb-pattern"></div>
        </div>
        <span class="card-category-badge">${post.category}</span>
      </div>
      <div class="card-body">
        <div class="card-meta">
          <span>📅 ${post.date}</span>
          <span>⏱ ${post.readTime}</span>
        </div>
        <h3>${post.title}</h3>
        <p>${post.excerpt}</p>
      </div>
      <div class="card-footer">
        <div class="card-author">
          <div class="card-author-avatar">${post.authorInitials}</div>
          <span class="card-author-name">${post.author}</span>
        </div>
        <span class="card-read-more">Read →</span>
      </div>
    </article>
  `).join('');

  // Re-init reveal animations for new cards
  initScrollReveal();
}

// ——————————————————————————————————
// Search & Filter (Home Page)
// ——————————————————————————————————
let activeCategory = 'All';

function initFilters() {
  const searchInput = document.getElementById('search-input');
  const filterBtns = document.querySelectorAll('.filter-btn');

  if (!searchInput && !filterBtns.length) return;

  if (searchInput) {
    searchInput.addEventListener('input', () => applyFilters());
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.category;
      applyFilters();
    });
  });
}

function applyFilters() {
  const searchInput = document.getElementById('search-input');
  const query = searchInput ? searchInput.value.toLowerCase().trim() : '';

  let filtered = blogData;

  // Category filter
  if (activeCategory !== 'All') {
    filtered = filtered.filter(p => p.category === activeCategory);
  }

  // Search filter
  if (query) {
    filtered = filtered.filter(p =>
      p.title.toLowerCase().includes(query) ||
      p.excerpt.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      p.tags.some(t => t.toLowerCase().includes(query))
    );
  }

  renderBlogCards(filtered);
}

// ——————————————————————————————————
// Blog Detail Page
// ——————————————————————————————————
function initBlogDetail() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));
  const post = blogData.find(p => p.id === id);

  if (!post) {
    document.querySelector('.page-transition').innerHTML = `
      <div class="bg-animated"><div class="bg-orb"></div></div>
      <div style="min-height:80vh;display:flex;align-items:center;justify-content:center;flex-direction:column;text-align:center;padding:100px 24px;">
        <h1 style="font-size:3rem;margin-bottom:16px;">404</h1>
        <p style="color:var(--text-secondary);margin-bottom:24px;">Post not found</p>
        <a href="index.html" class="hero-cta">← Back to Home</a>
      </div>
    `;
    return;
  }

  // Populate hero
  document.getElementById('blog-hero-bg').className = `blog-hero-bg ${post.gradClass}`;
  document.getElementById('blog-category').textContent = post.category;
  document.getElementById('blog-title').textContent = post.title;
  document.getElementById('blog-author-initials').textContent = post.authorInitials;
  document.getElementById('blog-author-name').textContent = post.author;
  document.getElementById('blog-date').textContent = post.date;
  document.getElementById('blog-readtime').textContent = post.readTime;

  // Populate content
  document.getElementById('blog-body-content').innerHTML = post.content;

  // Sidebar
  document.getElementById('sidebar-author-initials').textContent = post.authorInitials;
  document.getElementById('sidebar-author-name').textContent = post.author;

  // Tags
  const tagsContainer = document.getElementById('sidebar-tags');
  if (tagsContainer) {
    tagsContainer.innerHTML = post.tags.map(t => `<span class="sidebar-tag">${t}</span>`).join('');
  }

  // Title tag
  document.title = `${post.title} — NOVA`;

  // Reading progress
  initReadingProgress();
}

// ——————————————————————————————————
// Reading Progress Bar
// ——————————————————————————————————
function initReadingProgress() {
  const bar = document.getElementById('reading-progress');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.scrollY / docHeight) * 100;
    bar.style.width = Math.min(scrolled, 100) + '%';
  }, { passive: true });
}

// ——————————————————————————————————
// Scroll Reveal Animation
// ——————————————————————————————————
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal:not(.revealed)');
  if (!reveals.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(el => observer.observe(el));
}

// ——————————————————————————————————
// Initialization
// ——————————————————————————————————
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbar();
  initScrollReveal();

  // Home page
  if (document.getElementById('blog-grid')) {
    renderBlogCards(blogData);
    initFilters();
  }

  // Blog detail page
  if (document.getElementById('blog-body-content')) {
    initBlogDetail();
  }
});
