const pages = {
  home: `
    <h1>ホーム</h1>
    <p>ホームページです。</p>
  `,

  about: `
    <h1>会社概要</h1>
    <p>会社について紹介します。</p>
  `,

  contact: `
    <h1>お問い合わせ</h1>
    <p>お問い合わせページです。</p>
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
