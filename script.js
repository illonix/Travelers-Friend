/***********************
 * Traveler's Friend JS
 * Mode B:
 * - Seed default posts ONCE
 * - Then persist user posts/comments in localStorage
 ************************/

/* ------------------ FAKE USERS ------------------ */
let users = [
  { id: 1, email: "JohnSmith@example.com", password: "123", name: "John Smith" },
  { id: 2, email: "1@1.com", password: "1", name: "1" }
];

/* ---------------- DEFAULT DEMO POSTS ---------------- */
const defaultPosts = [
  {
    id: 1,
    userId: 1,
    title: "Relaxing Beaches & Local Cuisine",
    location: "West End, Roatán, Honduras",
    content:
      "Crystal–clear waters, soft white sand, and some of the best seafood you’ll ever taste. West End feels like a hidden paradise — locals are friendly, the sunsets are unreal, and the beach bars serve fresh grilled fish and tropical fruit drinks. Easily one of the most peaceful places to unwind.",
    image:
      "https://www.royalcaribbean.com/media-assets/pmc/content/dam/shore-x/roatan-rtb/y7ao-explore-roatan-sightseeing-tour/Y7AO-Explore-Roatan-Sightseeing-Tour-West-Bay-Beach.jpg?w=1440",
    comments: [
      { user: "Emily Carter", text: "One of my favorite places on earth!" },
      { user: "James Rivera", text: "The food here is incredible. Loved it!" }
    ]
  },
  {
    id: 2,
    userId: 1,
    title: "Tokyo at Night — A City That Never Sleeps",
    location: "Tokyo, Japan",
    content:
      "Tokyo transforms completely after sunset. Neon lights reflect off every window, the streets are full of energy, and there’s endless food to try. From ramen shops to anime stores, arcades, and rooftop views — the city feels alive in every direction. It’s impossible to get bored here.",
    image:
      "https://media.gettyimages.com/id/1441083322/photo/mt-fuji-and-tokyo-skyline.jpg?s=612x612&w=0&k=20&c=vWB8-DaHsGNnCthYyiBTRGFZbYhGaSQi494BFoyllfk=",
    comments: [
      { user: "Aiden Brooks", text: "The night-life here is amazing!" },
      { user: "Sofia Hernandez", text: "The views and the food were unreal." }
    ]
  },
  {
    id: 3,
    userId: 1,
    title: "Paris — The City of Love & Lights",
    location: "Paris, France",
    content:
      "From the Eiffel Tower sparkling at night to the charming cafés and art museums, Paris feels like a dream. Every street looks like a postcard. The architecture, the pastries, the atmosphere — everything mixes into this warm, romantic experience that stays with you forever.",
    image:
      "https://media.gettyimages.com/id/1492597085/photo/paris-skyline-with-eiffel-tower-on-a-sunny-day-wide-angle-view-france.jpg?s=612x612&w=0&k=20&c=Mz0y7WZOjspNpsaUmDpoXCP73b2nrpQELFtYITqWm4s=",
    comments: [
      { user: "Liam Bennett", text: "This place is absolutely magical." },
      { user: "Chloe Turner", text: "Perfect destination for couples." }
    ]
  },
  {
    id: 4,
    userId: 1,
    title: "Rio de Janeiro — A Sunset You’ll Never Forget",
    location: "Rio de Janeiro, Brazil",
    content:
      "Rio is full of life, color, and beautiful scenery. The beaches are lively, the street food is amazing, and the views from the mountains are breathtaking. Watching the sunset over the ocean feels surreal. If you want a mix of adventure and beauty, Rio has it all.",
    image:
      "https://media.gettyimages.com/id/187879206/photo/view-of-rio-de-janeiro-at-sunset.jpg?s=612x612&w=0&k=20&c=qLlssjs2nP5rzzaiN-hxNtr9-D1AHcwj_aspFDCVT-A=",
    comments: [
      { user: "Ryan Mitchell", text: "I’d go back here in a heartbeat!" },
      { user: "Ava Coleman", text: "Such a beautiful, vibrant city." }
    ]
  }
];

/* ------------------ STORAGE HELPERS ------------------ */
function loadPosts() {
  const stored = JSON.parse(localStorage.getItem("posts"));
  if (stored && Array.isArray(stored)) return stored;

  // first run only: seed defaults
  localStorage.setItem("posts", JSON.stringify(defaultPosts));
  return [...defaultPosts];
}

function savePosts(posts) {
  localStorage.setItem("posts", JSON.stringify(posts));
}

function getLoggedInUser() {
  return JSON.parse(localStorage.getItem("loggedInUser"));
}

/* global live posts */
let posts = loadPosts();

/* ------------------ RENDER HELPERS ------------------ */
function renderPostCards(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  posts = loadPosts();
  container.innerHTML = posts
    .map(
      (post) => `
      <div class="post-card">
        <img src="${post.image}" alt="${post.title}">
        <h2>${post.title}</h2>
        <h4>${post.location}</h4>
        <p>${post.content.substring(0, 100)}...</p>
        <a href="post-detail.html?id=${post.id}" class="button">View Post</a>
      </div>
    `
    )
    .join("");
}

function renderPostDetail() {
  const container = document.getElementById("post-container");
  if (!container) return;

  posts = loadPosts();

  const params = new URLSearchParams(window.location.search);
  const postId = parseInt(params.get("id"));
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    container.innerHTML = "<h2>Post not found</h2>";
    return;
  }

  // set comment button link if present
  const commentBtn = document.getElementById("commentButton");
  if (commentBtn) commentBtn.href = `create-comment.html?id=${postId}`;

  const commentsHTML =
    post.comments && post.comments.length
      ? post.comments
          .map(
            (c) => `
            <div class="comment-box">
              <strong>${c.user}</strong><br>
              ${c.text}
            </div>
          `
          )
          .join("")
      : `<p style="color:#435663; margin-top:1rem;">No comments yet. Be the first to comment!</p>`;

  container.innerHTML = `
    <div class="post-detail-card">
      <h1>${post.title}</h1>
      <img src="${post.image}" alt="${post.title}">
      <h3>${post.location}</h3>
      <p>${post.content}</p>

      <h2 style="color:#313647; margin-top:2rem;">Comments</h2>
      ${commentsHTML}
    </div>
  `;
}

function renderUserProfile() {
  const postsContainer = document.getElementById("user-posts");
  const userInfo = document.getElementById("user-info");
  if (!postsContainer || !userInfo) return;

  posts = loadPosts();

  const user = getLoggedInUser();
  if (!user) {
    postsContainer.innerHTML = "<p>You must be logged in</p>";
    return;
  }

  userInfo.innerHTML = `
    <p><strong>Name:</strong> ${user.name}</p>
    <p><strong>Email:</strong> ${user.email}</p>
  `;

  const userPosts = posts.filter((p) => p.userId === user.id);

  postsContainer.innerHTML = userPosts.length
    ? userPosts
        .map(
          (p) => `
          <div class="profile-post-card">
            <h3>${p.title}</h3>
            <p>${p.location}</p>
            <a class="button" href="post-detail.html?id=${p.id}">View</a>
          </div>
        `
        )
        .join("")
    : `<p style="color:#435663;">No posts yet.</p>`;
}

/* ------------------ FORM HANDLERS ------------------ */
function setupLoginForm() {
  const form = document.getElementById("loginForm");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = form.querySelector("input[type='email']").value.trim();
    const password = form.querySelector("input[type='password']").value.trim();

    const user = users.find((u) => u.email === email && u.password === password);

    if (!user) {
      alert("Invalid email or password");
      return;
    }

    localStorage.setItem("loggedInUser", JSON.stringify(user));
    window.location.href = "index.html";
  });
}

function setupCreatePostForm() {
  const form = document.getElementById("createPostForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const user = getLoggedInUser();
    if (!user) {
      alert("You must be logged in.");
      return;
    }

    posts = loadPosts();

    const newPost = {
      id: Date.now(),
      userId: user.id,
      title: document.getElementById("postTitle").value.trim(),
      location: document.getElementById("postLocation").value.trim(),
      content: document.getElementById("postContent").value.trim(),
      image:
        document.getElementById("postImage").value.trim() ||
        "https://via.placeholder.com/400",
      comments: []
    };

    posts.push(newPost);
    savePosts(posts);

    alert("Post created!");
    window.location.href = "location.html";
  });
}

function setupCommentForm() {
  const form = document.getElementById("commentForm");
  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  const postId = parseInt(params.get("id"));

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const user = getLoggedInUser();
    if (!user) {
      alert("You must be logged in.");
      return;
    }

    posts = loadPosts();
    const post = posts.find((p) => p.id === postId);

    if (!post) {
      alert("Post not found.");
      return;
    }

    if (!post.comments) post.comments = [];

    post.comments.push({
      user: user.name,
      text: document.getElementById("commentText").value.trim()
    });

    savePosts(posts);

    alert("Comment added!");
    window.location.href = `post-detail.html?id=${postId}`;
  });
}

function setupSearch() {
  const input = document.getElementById("searchInput");
  const results = document.getElementById("searchResults");
  if (!input || !results) return;

  posts = loadPosts();

  input.addEventListener("input", () => {
    const query = input.value.toLowerCase();

    const filtered = posts.filter(
      (p) =>
        p.title.toLowerCase().includes(query) ||
        p.location.toLowerCase().includes(query) ||
        p.content.toLowerCase().includes(query)
    );

    results.innerHTML = filtered.length
      ? filtered
          .map(
            (p) => `
            <div class="post-card">
              <img src="${p.image}" alt="${p.title}">
              <h2>${p.title}</h2>
              <p>${p.location}</p>
              <a href="post-detail.html?id=${p.id}" class="button">View</a>
            </div>
          `
          )
          .join("")
      : `<p style="color:#FFF8D4;">No results found.</p>`;
  });
}

function setupLogout() {
  const logoutBtn = document.getElementById("logoutButton");
  if (!logoutBtn) return;

  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("loggedInUser");
    alert("You have been signed out.");
    window.location.href = "login.html";
  });
}

/* ------------------ INIT ------------------ */
document.addEventListener("DOMContentLoaded", () => {
  // forms
  setupLoginForm();
  setupCreatePostForm();
  setupCommentForm();
  setupSearch();
  setupLogout();

  // renders (only run if container exists on that page)
  renderPostCards("post-feed");        // homepage + locations if using same id
  renderPostCards("locations-grid");   // if locations page uses this id instead
  renderPostDetail();
  renderUserProfile();
});
