const postForm = document.getElementById("postForm");
const postTitle = document.getElementById("postTitle");
const postContent = document.getElementById("postContent");
const titleError = document.getElementById("titleError");
const contentError = document.getElementById("contentError");
const postsList = document.getElementById("postsList");
const submitButton = document.getElementById("submitButton");

let posts = [];

let editingPostId = null;

if (localStorage.getItem("posts")) {
    try {
        posts = JSON.parse(localStorage.getItem("posts")) || [];
    } catch (error) {
        posts = [];
    }
}

displayPosts();

function savePosts() {
    localStorage.setItem("posts", JSON.stringify(posts));
}

function displayPosts() {
    postsList.innerHTML = "";

    posts.forEach(function(post){

        const postDiv = document.createElement("div");
        postDiv.className = "post";

        const title = document.createElement("h3");
        title.textContent = post.title;

        const content = document.createElement("p");
        content.textContent = post.content;

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "editButton";
        editButton.dataset.id = post.id;
        editButton.dataset.action = "edit";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "deleteButton";
        deleteButton.dataset.id = post.id;
        deleteButton.dataset.action = "delete";

        postDiv.appendChild(title);
        postDiv.appendChild(content);
        postDiv.appendChild(editButton);
        postDiv.appendChild(deleteButton);

        postsList.appendChild(postDiv);
    });

}

postForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const titleValue = postTitle.value.trim();
    const contentValue = postContent.value.trim();

    titleError.textContent = "";
    contentError.textContent = "";

    let valid = true;

    if (titleValue === "") {
        titleError.textContent = "Please enter a title.";
        valid = false;
    }

    if (contentValue === "") {
        contentError.textContent = "Please enter text.";
        valid = false;
    }

    if (!valid) {
        return;
    }

    if (editingPostId !== null) {
        const post = posts.find(function(post) {
            return post.id === editingPostId;
        });

        if (post) {
            post.title = titleValue;
            post.content = contentValue;
        }

        editingPostId = null;
        submitButton.textContent = "Add Post";

    } else {
        const newPost = {
            id: Date.now(),
            title: titleValue,
            content: contentValue,
            timestamp: new Date().toLocaleString()
        };

        posts.push(newPost);
    }

    savePosts();
    displayPosts();
    postForm.reset();
});

postsList.addEventListener("click", function(event) {
    const postId = Number(event.target.dataset.id);
    const action = event.target.dataset.action;

    const selectedPost = posts.find(function(post) {
        return post.id === postId;
    });

    if (action === "edit" && selectedPost) {
        postTitle.value = selectedPost.title;
        postContent.value = selectedPost.content;

        editingPostId = selectedPost.id;

        submitButton.textContent = "Update Post";

        titleError.textContent = "";
        contentError.textContent = "";

        postTitle.focus();
    }

    if (action === "delete") {
        posts = posts.filter(function(post) {
            return post.id !== postId;
        });

        if (editingPostId === postId) {
            editingPostId = null;
            postForm.reset();
            submitButton.textContent = "Add Post";
        }

        savePosts();
        displayPosts();
    }
});