function showSignup() {
    document.getElementById("signupBox").classList.remove("hidden");
    document.getElementById("loginBox").classList.add("hidden");
}


function showLogin() {
    document.getElementById("signupBox").classList.add("hidden");
    document.getElementById("loginBox").classList.remove("hidden");
}

function signupUser() { 
    let name = document.getElementById("signupName").value;
    let email = document.getElementById("signupEmail").value;
    let pass = document.getElementById("signupPass").value;

    if (!name || !email || !pass) return alert("Please fill all fields!");

    let user = { name, email, pass };

    localStorage.setItem("user", JSON.stringify(user));
    alert("Signup successful!");

    showLogin();
}

function loginUser() {
    let email = document.getElementById("loginEmail").value;
    let pass = document.getElementById("loginPass").value;
    let user = JSON.parse(localStorage.getItem("user"));

    if (!user) return alert("No user found! Please signup.");

    if (email === user.email && pass === user.pass) {
        localStorage.setItem("loggedIn", "true");
        window.location.href = "feed.html"; 
    } else {
        alert("Incorrect email or password!");
    }
}

function logoutUser() {
    localStorage.removeItem("loggedIn");
    window.location.href = "index.html";
}

if (window.location.pathname.includes("feed.html")) {
    if (!localStorage.getItem("loggedIn")) {
        window.location.href = "index.html";
    }

    let user = JSON.parse(localStorage.getItem("user"));
    document.getElementById("welcomeUser").innerText = "Hello, " + user.name;
}




let posts = JSON.parse(localStorage.getItem("posts")) || [];

function createPost() {
    let text = document.getElementById("postText").value.trim();
    let img = document.getElementById("postImg").value.trim();

    if (!text) return alert("Write something!");

    let post = {
        id: Date.now(),
        text,
        img,
        likes: 0,
        time: new Date().toLocaleString()
    };

    posts.unshift(post);
    savePosts();
    displayPosts();

    document.getElementById("postText").value = "";
    document.getElementById("postImg").value = "";
}

function displayPosts(list = posts) {
    let feed = document.getElementById("feed");
    if (!feed) return;

    feed.innerHTML = "";

    list.forEach(p => {
        feed.innerHTML += `
        <div class="post">
            <div class="delete-btn" onclick="deletePost(${p.id})">❌</div>

            <p>${p.text}</p>

            ${p.img ? `<img src="${p.img}" alt="Post Image">` : ""}

            <small>${p.time}</small>

            <div class="actions">
                <span class="like-btn" onclick="toggleLike(${p.id})">❤️ ${p.likes}</span>
            </div>
        </div>
        `;
    });
}

if (window.location.pathname.includes("feed.html")) {
    displayPosts();
}


function toggleLike(id) {
    let post = posts.find(p => p.id === id);
    post.likes = post.likes === 0 ? 1 : 0;

    savePosts();
    displayPosts();
}


function deletePost(id) {
    if (!confirm("Delete this post?")) return;

    posts = posts.filter(p => p.id !== id);
    savePosts();
    displayPosts();
}


function savePosts() {
    localStorage.setItem("posts", JSON.stringify(posts));
}


function searchPosts() {
    let value = document.getElementById("searchInput").value.toLowerCase();

    let filtered = posts.filter(p =>
        p.text.toLowerCase().includes(value)
    );

    displayPosts(filtered);
}


function sortPosts() {
    let type = document.getElementById("sortSelect").value;

    if (type === "latest") posts.sort((a, b) => b.id - a.id);
    if (type === "oldest") posts.sort((a, b) => a.id - b.id);
    if (type === "liked") posts.sort((a, b) => b.likes - a.likes);

    displayPosts();
}
