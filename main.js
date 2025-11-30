const items = document.querySelectorAll("ul li");
const ul = document.querySelector("ul");
const overlay = document.querySelector(".overlay");
const form = overlay.querySelector("form");
const input = overlay.querySelector("input");
const contextMenu = document.querySelector(".context-menu");
//item đang được rename
let currentItem = null;
items.forEach((item) => {
  const downBtn = item.querySelector(".down");
  const upBtn = item.querySelector(".up");
  const textItem = item.querySelector(".textItem");
  //Đổi vị trí item
  upBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const prevEl = item.previousElementSibling;
    if (!prevEl) {
      return;
    }
    ul.insertBefore(item, prevEl);
  });
  //Chặn click chuột phải ở nút UP
  upBtn.addEventListener("contextmenu", (e) => e.stopPropagation());
  //Đổi vị trí khi up
  downBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const nextEl = item.nextElementSibling;
    if (!nextEl) {
      return;
    }
    ul.insertBefore(nextEl, item);
  });
  //Chặn click chuột phải ở nút DOWN
  downBtn.addEventListener("contextmenu", (e) => e.stopPropagation());
  //Click chữ thì có border
  item.addEventListener("click", (e) => {
    e.stopPropagation();
    const selectedEl = ul.querySelector(".selected");
    item.classList.add("selected");
    if (selectedEl) {
      selectedEl.classList.remove("selected");
    }
  });
  //Chuột phải vào item thì hiện content-menu
  textItem.addEventListener("contextmenu", (e) => {
    e.stopPropagation();
    e.preventDefault();
    currentItem = item;
    contextMenu.style.top = e.clientY + "px";
    contextMenu.style.left = e.clientX + "px";
    contextMenu.style.display = "block";
  });
  //Tạo rename và delete
  const renameItem = contextMenu.querySelector(".rename");
  const deleteItem = contextMenu.querySelector(".delete");
  //DELETE
  deleteItem.addEventListener("click", () => {
    if (currentItem) {
      currentItem.remove();
      contextMenu.style.display = "none";
    }
  });
  //RENAME
  renameItem.addEventListener("click", (e) => {
    e.stopPropagation();
    const text = currentItem.querySelector(".textItem").textContent.trim();
    input.value = text;
    overlay.style.display = "flex";
    contextMenu.style.display = "none";
  });
  //SUBMIT
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    currentItem.querySelector(".textItem").textContent = input.value;
    overlay.style.display = "none";
  });
});
//
document.addEventListener("click", (e) => {
  // Khi bấm ra ngoài thì loại bỏ selected
  const selectedEl = ul.querySelector(".selected");
  if (selectedEl) {
    selectedEl.classList.remove("selected");
  }

  // Ẩn content menu
  if (!contextMenu.contains(e.target)) {
    contextMenu.style.display = "none";
  }

  // Ẩn overplay khi click ra ngoài
  if (overlay.style.display === "flex" && !form.contains(e.target)) {
    overlay.style.display = "none";
  }
});
//

//Khi ấn giữ Alt + Shift + mũi tên --> nhân bản
document.addEventListener("keydown", (e) => {
  if (e.shiftKey && e.altKey) {
    if (e.key === "ArrowDown") {
      const selectedEl = ul.querySelector(".selected");
      if (!selectedEl) {
        return;
      }
      const itemClone = selectedEl.cloneNode(true);
      itemClone.classList.remove("selected");
      ul.insertBefore(itemClone, selectedEl.nextElementSibling);
    }
    if (e.key === "ArrowUp") {
      const selectedEl = ul.querySelector(".selected");
      if (!selectedEl) {
        return;
      }
      const itemClone = selectedEl.cloneNode(true);
      itemClone.classList.remove("selected");
      ul.insertBefore(itemClone, selectedEl);
    }
  }
  if (e.key === "Escape") {
    if (contextMenu) {
      contextMenu.style.display = "none";
    }
    if (overlay) {
      overlay.style.display = "none";
    }
  }
});
