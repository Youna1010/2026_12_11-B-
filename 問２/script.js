const box1 = document.createElement("div");
box1.style.width = "100px";
box1.style.height = "100px";
box1.style.backgroundColor = "skyblue";
box1.style.border = "2px solid black";
box1.style.marginBottom = "20px";

const box2 = document.createElement("div");
box2.style.width = "300px";
box2.style.height = "200px";
box2.style.backgroundColor = "lightyellow"; // ← これを追加（好きな色に変更OK）
box2.style.border = "2px solid black";

document.body.appendChild(box1);
document.body.appendChild(box2);
box1.addEventListener("click", function() {
  box2.innerHTML = "<p>クリックされました！</p>";
});