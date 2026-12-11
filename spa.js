const pages = {
  home: `
    <h1>トップページ</h1>
    <p>ようこそ！私の紹介ページです。</p>
  `,

  about: `
    <h1>プロフィール</h1>
    <p>プログラミングの授業を受けています。</p>
  `,

  contact: `
    <h1>好きなもの</h1>
    <p>ゲームと音楽が好きです。</p>
  `
};

function showPage(pageName) {
  const app = document.getElementById("app");

  app.innerHTML = pages[pageName];
}

document.querySelectorAll("[data-page]").forEach(button => {

  button.addEventListener("click", () => {

    const pageName = button.dataset.page;

    showPage(pageName);

  });

});

showPage("home");