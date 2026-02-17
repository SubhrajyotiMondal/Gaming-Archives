let forum = JSON.parse(localStorage.getItem("forum")) || [];

function save() {
    localStorage.setItem("forum", JSON.stringify(forum));
}

function render() {
    posts.innerHTML = "";

    forum.forEach((p, i) => {
        posts.innerHTML += `
    <div class="card mb-3 p-3">
      <h5>${p.title}</h5>
      <small class="text-danger fs-5">By ${p.user}</small>
      <p>${p.content}</p>

      <button onclick="likePost(${i})" class="btn btn-sm btn-primary">
        ❤️ ${p.likes}
      </button>

      <div class="mt-3">
        <input id="r${i}" class="form-control mb-2" placeholder="Reply...">
        <button onclick="reply(${i})" class="btn btn-sm btn-info">Reply</button>
      </div>

      <div class="mt-2">
        ${p.replies.map(r => `<div class="border-top pt-2"><b>${r.user}:</b> ${r.text}</div>`).join("")}
      </div>
    </div>`;
    });
}

function addPost() {
    if (!user.value || !title.value || !content.value) return;

    forum.unshift({
        user: user.value,
        title: title.value,
        content: content.value,
        likes: 0,
        replies: []
    });

    user.value = "";
    title.value = "";
    content.value = "";

    save();
    render();
}

function likePost(i) {
    forum[i].likes++;
    save();
    render();
}

function reply(i) {
    let txt = document.getElementById("r" + i).value;
    if (!txt || !user.value) return;

    forum[i].replies.push({
        user: user.value,
        text: txt
    });

    save();
    render();
}

render();