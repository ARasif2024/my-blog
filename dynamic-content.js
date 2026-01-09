// ===== Dynamic Content Management =====

// 1. Back to Top Button Functionality
function initBackToTopButton() {
  // Create button element
  const backToTopBtn = document.createElement("button");
  backToTopBtn.id = "back-to-top";
  backToTopBtn.innerHTML = "↑ Back to Top";
  backToTopBtn.className = "back-to-top";
  document.body.appendChild(backToTopBtn);

  // Show/hide button based on scroll position
  window.addEventListener("scroll", function() {
    if (window.pageYOffset > 300) {
      backToTopBtn.classList.add("show");
    } else {
      backToTopBtn.classList.remove("show");
    }
  });

  // Smooth scroll to top
  backToTopBtn.addEventListener("click", function() {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

// 2. Navigation Active State Highlighting
function highlightActiveNavigation() {
  const currentPage = window.location.pathname.split("/").pop() || "blog.html";
  const navLinks = document.querySelectorAll("nav a");

  navLinks.forEach(link => {
    const href = link.getAttribute("href");
    // Match current page
    if (href === currentPage || 
        (currentPage === "" && href === "blog.html") ||
        (currentPage === "index.html" && href === "blog.html")) {
      link.classList.add("active-nav");
      link.style.fontWeight = "bold";
    } else {
      link.classList.remove("active-nav");
      link.style.fontWeight = "normal";
    }
  });
}

// 3. Navigation Hover Effects (JavaScript-based)
function addNavHoverEffects() {
  const navLinks = document.querySelectorAll("nav a");
  
  navLinks.forEach(link => {
    link.addEventListener("mouseenter", function() {
      this.style.color = "#ffdede";
      this.style.transform = "scale(1.05)";
      this.style.transition = "all 0.3s ease";
    });

    link.addEventListener("mouseleave", function() {
      if (!this.classList.contains("active-nav")) {
        this.style.color = "white";
        this.style.transform = "scale(1)";
      }
    });
  });
}

// 4. Logout Confirmation Dialog
function setupLogoutButton() {
  const logoutBtn = document.querySelector("nav button");
  
  if (logoutBtn && logoutBtn.textContent.toLowerCase().includes("log out")) {
    logoutBtn.addEventListener("click", function(e) {
      const confirmed = confirm("Are you sure you want to logout?");
      if (confirmed) {
        // Simulate loading message
        showLoadingMessage();
        setTimeout(() => {
          window.location.href = "login.html";
        }, 1500);
      }
      e.preventDefault();
      return false;
    });
  }
}

// 5. Welcome Message on Blog Page
function showWelcomeMessage() {
  // Only show on blog page
  if (window.location.pathname.includes("blog.html") || window.location.pathname === "/") {
    const welcomeMsg = document.createElement("div");
    welcomeMsg.id = "welcome-message";
    welcomeMsg.className = "welcome-message";
    welcomeMsg.innerHTML = "👋 Welcome! Thank you for visiting our blog. Enjoy reading our latest articles!";
    
    // Insert after header or at top
    const header = document.querySelector("header");
    if (header) {
      header.insertAdjacentElement("afterend", welcomeMsg);
    } else {
      document.body.insertAdjacentElement("afterbegin", welcomeMsg);
    }

    // Auto-hide after 5 seconds
    setTimeout(() => {
      welcomeMsg.classList.add("fade-out");
      setTimeout(() => {
        welcomeMsg.remove();
      }, 500);
    }, 5000);
  }
}

// 6. Loading Message Simulation
function showLoadingMessage() {
  const loadingMsg = document.createElement("div");
  loadingMsg.id = "loading-message";
  loadingMsg.className = "loading-message";
  loadingMsg.innerHTML = "<span class='spinner'></span> Loading...";
  document.body.appendChild(loadingMsg);
}

function hideLoadingMessage() {
  const loadingMsg = document.getElementById("loading-message");
  if (loadingMsg) {
    loadingMsg.remove();
  }
}

// 7. Page Navigation with Loading Effect
function setupPageNavigation() {
  const navLinks = document.querySelectorAll("nav a");
  
  navLinks.forEach(link => {
    link.addEventListener("click", function(e) {
      const href = this.getAttribute("href");
      // Don't show loading for current page or hash links
      if (href && !href.startsWith("#") && !href.includes(window.location.pathname)) {
        e.preventDefault();
        showLoadingMessage();
        setTimeout(() => {
          window.location.href = href;
        }, 800);
      }
    });
  });
}

// 8. Initialize All Dynamic Content Features
function initializeDynamicContent() {
  // Add back to top button
  initBackToTopButton();
  
  // Highlight active navigation
  highlightActiveNavigation();
  
  // Add navigation hover effects
  addNavHoverEffects();
  
  // Setup logout confirmation
  setupLogoutButton();
  
  // Show welcome message on blog page
  showWelcomeMessage();
  
  // Setup page navigation with loading
  setupPageNavigation();

  // Load posts and user profile
  loadPosts();
  loadUserProfile();
}

// Run when DOM is loaded
document.addEventListener("DOMContentLoaded", function() {
  initializeDynamicContent();
});

// ===== Asynchronous Data Handling: posts, profile, comments =====

function createSpinnerElement() {
  const s = document.createElement('span');
  s.className = 'inline-spinner';
  s.innerHTML = '<span class="spinner"></span>';
  return s;
}

async function fetchJson(path) {
  const res = await fetch(path, {cache: 'no-store'});
  if (!res.ok) throw new Error('Network response was not ok');
  return res.json();
}

async function loadPosts() {
  const main = document.querySelector('main');
  if (!main) return;

  // Create container for posts
  let postsSection = document.getElementById('posts-section');
  if (!postsSection) {
    postsSection = document.createElement('section');
    postsSection.id = 'posts-section';
    const h2 = document.createElement('h2');
    h2.textContent = 'Recent Posts (loaded asynchronously)';
    postsSection.appendChild(h2);
    const controls = document.createElement('div');
    controls.className = 'posts-controls';
    const refreshBtn = document.createElement('button');
    refreshBtn.textContent = 'Refresh Posts';
    refreshBtn.addEventListener('click', () => loadPosts(true));
    controls.appendChild(refreshBtn);
    postsSection.appendChild(controls);
    const list = document.createElement('div');
    list.id = 'posts-list';
    postsSection.appendChild(list);
    main.appendChild(postsSection);
  }

  const list = document.getElementById('posts-list');
  list.innerHTML = '';
  const spinner = createSpinnerElement();
  list.appendChild(spinner);

  try {
    const posts = await fetchJson('mock-api/posts.json');
    list.innerHTML = '';
    posts.forEach(post => {
      const a = document.createElement('article');
      a.className = 'post-item';
      a.innerHTML = `<h3>${post.title}</h3><p>${post.content}</p><p class="meta">By ${post.author} • ${post.date} • ${post.category}</p>`;
      const commentsContainer = document.createElement('div');
      commentsContainer.className = 'comments-container';
      const viewCommentsBtn = document.createElement('button');
      viewCommentsBtn.textContent = 'View Comments';
      viewCommentsBtn.addEventListener('click', () => loadComments(post.id, commentsContainer));
      a.appendChild(viewCommentsBtn);
      a.appendChild(commentsContainer);
      list.appendChild(a);
    });
  } catch (err) {
    list.innerHTML = '<div class="error">Failed to load posts. <button id="retry-posts">Retry</button></div>';
    const retry = document.getElementById('retry-posts');
    if (retry) retry.addEventListener('click', () => loadPosts());
  }
}

async function loadUserProfile() {
  const nav = document.querySelector('nav');
  if (!nav) return;

  // check for logged-in user stored in localStorage
  const currentUserId = localStorage.getItem('currentUserId') || '1';
  const placeholder = document.createElement('div');
  placeholder.id = 'nav-profile';
  placeholder.className = 'nav-profile';
  nav.appendChild(placeholder);
  placeholder.appendChild(createSpinnerElement());

  try {
    const users = await fetchJson('mock-api/users.json');
    const user = users.find(u => String(u.id) === String(currentUserId)) || users[0];
    placeholder.innerHTML = `<img src="${user.avatar}" alt="avatar" class="avatar"> <span class="nav-username">${user.name}</span>`;
  } catch (err) {
    placeholder.innerHTML = '<span class="error">Failed to load profile</span>';
  }
}

function getStoredComments() {
  try {
    const raw = localStorage.getItem('mock_comments');
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function storeComments(comments) {
  try {
    localStorage.setItem('mock_comments', JSON.stringify(comments));
  } catch (e) {}
}

async function loadComments(postId, container) {
  container.innerHTML = '';
  const spinner = createSpinnerElement();
  container.appendChild(spinner);

  try {
    const originals = await fetchJson('mock-api/comments.json');
    const stored = getStoredComments();
    const all = (stored || originals).filter(c => c.postId === postId);
    container.innerHTML = '';
    const ul = document.createElement('div');
    ul.className = 'comments-list';
    all.forEach(c => {
      const el = document.createElement('div');
      el.className = 'comment';
      el.dataset.commentId = c.id || '';
      el.innerHTML = `<strong>${c.author}</strong> <em>${new Date(c.timestamp).toLocaleString()}</em><p>${c.content}</p>`;
      ul.appendChild(el);
    });
    container.appendChild(ul);

    // Add comment form
    const form = document.createElement('form');
    form.className = 'comment-form';
    form.innerHTML = `<input name="author" placeholder="Your name" required> <textarea name="content" placeholder="Add a comment" required></textarea> <button type="submit">Post Comment</button> <span class="comment-status"></span>`;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const comment = {
        id: 'temp-' + Date.now(),
        postId: postId,
        author: String(formData.get('author')),
        content: String(formData.get('content')),
        timestamp: new Date().toISOString(),
        optimistic: true
      };

      // Optimistic UI: append immediately
      const pendingEl = document.createElement('div');
      pendingEl.className = 'comment pending';
      pendingEl.dataset.commentId = comment.id;
      pendingEl.innerHTML = `<strong>${comment.author}</strong> <em>Sending...</em><p>${comment.content}</p>`;
      ul.appendChild(pendingEl);
      form.querySelector('.comment-status').textContent = '';

      try {
        const saved = await postComment(comment);
        // replace optimistic element
        pendingEl.dataset.commentId = saved.id;
        pendingEl.innerHTML = `<strong>${saved.author}</strong> <em>${new Date(saved.timestamp).toLocaleString()}</em><p>${saved.content}</p>`;
      } catch (err) {
        // rollback
        pendingEl.remove();
        form.querySelector('.comment-status').textContent = 'Failed to post. Please try again.';
      }
      form.reset();
    });

    container.appendChild(form);
  } catch (err) {
    container.innerHTML = '<div class="error">Failed to load comments. <button class="retry-comments">Retry</button></div>';
    const btn = container.querySelector('.retry-comments');
    if (btn) btn.addEventListener('click', () => loadComments(postId, container));
  }
}

function postComment(comment) {
  // Simulate POST to API with latency and localStorage persistence
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const originals = JSON.parse(fetchSyncJson('mock-api/comments.json'));
        const stored = getStoredComments() || originals;
        // simulate random failure 10%
        if (Math.random() < 0.1) return reject(new Error('Simulated network error'));
        const nextId = (stored.reduce((m, c) => Math.max(m, c.id || 0), 0) || 0) + 1;
        const saved = Object.assign({}, comment, { id: nextId, timestamp: new Date().toISOString() });
        // remove optimistic flag
        delete saved.optimistic;
        stored.push(saved);
        storeComments(stored);
        resolve(saved);
      } catch (e) { reject(e); }
    }, 800);
  });
}

function fetchSyncJson(path) {
  // synchronous fallback: try to return cached text from previously fetched resources
  // If unavailable, return an empty array string
  try {
    const key = 'synccache:' + path;
    const v = sessionStorage.getItem(key);
    if (v) return v;
    return '[]';
  } catch (e) { return '[]'; }
}

// Cache JSON responses into sessionStorage for quick sync reads
(function setupJsonCaching() {
  const toCache = ['mock-api/posts.json', 'mock-api/users.json', 'mock-api/comments.json'];
  toCache.forEach(p => {
    fetch(p).then(r => r.text()).then(t => {
      try { sessionStorage.setItem('synccache:' + p, t); } catch (e) {}
    }).catch(()=>{});
  });
})();

