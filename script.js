const status = document.getElementById("status");
const cardContainer = document.getElementById("cardContainer");

async function fetchPosts() {
  try {
    status.textContent = "Loading posts...";

    const response = await fetch("https://jsonplaceholder.typicode.com/posts");

    if (!response.ok) {
      throw new Error("Failed to fetch posts data.");
    }

    const posts = await response.json();

    status.textContent = "";

    posts.slice(0, 20).forEach(post => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <span class="post-id">Post ID: ${post.id}</span>
        <h2>${post.title}</h2>
        <p>${post.body}</p>
      `;

      cardContainer.appendChild(card);
    });

  } catch (error) {
    status.textContent = error.message;
    status.classList.add("error");
  }
}

fetchPosts();