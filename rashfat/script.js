const PHONE = "970595220831";
const SIZES = [{ name: "صغير", add: 0 }, { name: "وسط", add: 2 }, { name: "كبير", add: 4 }];
const SUGARS = ["بدون سكر", "قليل", "وسط", "زيادة"];

const ITEMS = [
  // ساخنة (8)
  { id: 1, cat: "hot", title: "قهوة تركية أصلية", price: 8, best: true, img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&q=80", ing: "بن محمص، ماء نقي، هيل حسب الرغبة", story: "تحمصة هادئة على نار خفيفة بتعطي وش كثيف وريحة بتفتح النفس." },
  { id: 2, cat: "hot", title: "إسبريسو دبل", price: 10, best: false, img: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600&q=80", ing: "إسبريسو مزدوج", story: "جرعة مركزة من الفخامة لعشاق القهوة الصافية." },
  { id: 3, cat: "hot", title: "كابتشينو كلاسيك", price: 14, best: true, img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&q=80", ing: "إسبريسو، حليب مبخر، رغوة كثيفة", story: "توازن مثالي بين قوة الإسبريسو ونعومة الرغوة." },
  { id: 4, cat: "hot", title: "لاتيه فانيلا", price: 15, best: false, img: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=600&q=80", ing: "إسبريسو، حليب، نكهة فانيلا", story: "لمسة دافئة وناعمة بتناسب قعدات المساء." },
  { id: 5, cat: "hot", title: "موكا شوكولاتة", price: 16, best: true, img: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=600&q=80", ing: "إسبريسو، صوص شوكولاتة، حليب", story: "اللقاء الأجمل بين مرارة البن وحلاوة الكاكاو." },
  { id: 6, cat: "hot", title: "سبانش لاتيه ساخن", price: 17, best: false, img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80", ing: "إسبريسو، حليب مكثف، حليب طازج", story: "قوام كريمي غني وطعم لا يُنسى." },
  { id: 7, cat: "hot", title: "هوت شوكولاتة", price: 15, best: false, img: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=600&q=80", ing: "شوكولاتة بلجيكية، حليب ساخن", story: "حضن دافي في كوب لكل محبي الشوكولاتة." },
  { id: 8, cat: "hot", title: "شاي بالنعناع البلدي", price: 7, best: false, img: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&q=80", ing: "شاي أحمر، نعناع طازج", story: "انتعاش خفيف يروّق المزاج بعد أي وجبة." },

  // باردة (8)
  { id: 9, cat: "cold", title: "آيس سبانش لاتيه", price: 18, best: true, img: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&q=80", ing: "إسبريسو، ثلج، حليب مكثف", story: "برودة منعشة مع طبقات كريمية بتدوب على مهل." },
  { id: 10, cat: "cold", title: "آيس أمريكانو", price: 12, best: false, img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600&q=80", ing: "إسبريسو، ماء بارد، ثلج", story: "خفيف، صافي، ومثالي لأيام الصيف." },
  { id: 11, cat: "cold", title: "فرابتشينو كراميل", price: 19, best: true, img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&q=80", ing: "قهوة، ثلج مخلوط، كراميل", story: "مزيج مثلج بطعم الكراميل الذهبي." },
  { id: 12, cat: "cold", title: "آيس موكا", price: 18, best: false, img: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=600&q=80", ing: "قهوة، شوكولاتة، ثلج", story: "طاقة باردة بنكهة كاكاو واضحة." },
  { id: 13, cat: "cold", title: "موهيتو ليمون ونعناع", price: 14, best: false, img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&q=80", ing: "ليمون، نعناع، صودا، ثلج", story: "فوران منعش يكسر حرارة النهار." },
  { id: 14, cat: "cold", title: "ميلك شيك فراولة", price: 17, best: false, img: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=600&q=80", ing: "حليب، آيس كريم، فراولة", story: "قوام سميك وطعم فواكه طبيعي." },
  { id: 15, cat: "cold", title: "آيس ماتشا لاتيه", price: 19, best: false, img: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=600&q=80", ing: "ماتشا يابانية، حليب، ثلج", story: "توازن عشبي ناعم لعشاق التجارب الجديدة." },
  { id: 16, cat: "cold", title: "كولد برو", price: 16, best: false, img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80", ing: "قهوة منقوعة باردة 18 ساعة", story: "حموضة أقل ونكهة عميقة جداً." },

  // معجنات (8)
  { id: 17, cat: "bakery", title: "كروسان زبدة فرنسي", price: 10, best: true, img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&q=80", ing: "دقيق، زبدة طبيعية، خميرة", story: "طبقات مقرمشة من برا وطرية من جوا." },
  { id: 18, cat: "bakery", title: "كروسان شوكولاتة", price: 12, best: true, img: "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?w=600&q=80", ing: "عجين كروسان، حشوة شوكولاتة", story: "قلب غني بالشوكولاتة يذوب مع أول قضمة." },
  { id: 19, cat: "bakery", title: "سينابون رول", price: 14, best: false, img: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=600&q=80", ing: "قرفة، سكر بني، صوص جبن", story: "رائحة القرفة مع صوص الجبن الكريمي." },
  { id: 20, cat: "bakery", title: "تارت فواكه", price: 15, best: false, img: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=600&q=80", ing: "عجين هش، كاسترد، فواكه", story: "تحلية خفيفة وأنيقة مع القهوة." },
  { id: 21, cat: "bakery", title: "مافن بلوبيري", price: 11, best: false, img: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=600&q=80", ing: "دقيق، توت أزرق، زبدة", story: "كيك طري مليان بحبات التوت." },
  { id: 22, cat: "bakery", title: "دونات جليز", price: 9, best: false, img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=80", ing: "عجين مقلي، طبقة سكر لامعة", story: "كلاسيكية محبوبة للصغار والكبار." },
  { id: 23, cat: "bakery", title: "تشيز كيك لوتس", price: 18, best: true, img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600&q=80", ing: "بسكويت، جبن كريمي، لوتس", story: "نكهة كراميل البسكويت اللي ما بتنشبع." },
  { id: 24, cat: "bakery", title: "براوني داكن", price: 13, best: false, img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80", ing: "شوكولاتة داكنة، زبدة، جوز", story: "كثافة شوكولاتة حقيقية لعشاقها." },

  // سناكات (8)
  { id: 25, cat: "snacks", title: "بطاطا ويدجز", price: 12, best: true, img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80", ing: "بطاطا متبلة، صوص غمس", story: "مقرمشة من برا ومتبلة صح." },
  { id: 26, cat: "snacks", title: "كلوب ساندويش", price: 20, best: false, img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&q=80", ing: "توست، دجاج، جبن، خضار", story: "وجبة خفيفة مشبعة ومرتبة." },
  { id: 27, cat: "snacks", title: "ميني بيتزا", price: 16, best: false, img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80", ing: "عجين، صلصة طماطم، موزاريلا", story: "مثالية للمشاركة مع الأصحاب." },
  { id: 28, cat: "snacks", title: "رولات جبن بالزعتر", price: 11, best: false, img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=80", ing: "عجين، جبن، زعتر بلدي", story: "نكهة بيتية دافية مع الشاي." },
  { id: 29, cat: "snacks", title: "ناتشوز بالجبن", price: 17, best: false, img: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=600&q=80", ing: "ذرة مقرمشة، صوص جبن، هلابينو", story: "قرمشة سريعة وممتعة." },
  { id: 30, cat: "snacks", title: "سبرينغ رول خضار", price: 14, best: false, img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80", ing: "خضار مشكلة، صوص صويا", story: "خفيفة ومقرمشة بدون ثقل." },
  { id: 31, cat: "snacks", title: "فشار بالكراميل", price: 9, best: false, img: "https://images.unsplash.com/photo-1578849251784-8f69d103c0a2?w=600&q=80", ing: "ذرة، كراميل، زبدة", story: "رفيق السهرة المثالي." },
  { id: 32, cat: "snacks", title: "صحن مكسرات محمصة", price: 15, best: false, img: "https://images.unsplash.com/photo-1599599813631-8b4f4a1c1d3e?w=600&q=80", ing: "لوز، كاجو، فستق حلبي", story: "تحميص طازج يكمل جلسة القهوة." }
];

let cart = JSON.parse(localStorage.getItem("rashfa_cart") || "[]");
let currentPage = "home";
let currentItem = null, sizeIdx = 1, sugarIdx = 2, qty = 1, rating = 5;

function showToast(msg) {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => t.classList.remove("show"), 2200);
}

function bumpCart() {
  const el = document.getElementById("cartCount");
  if (!el) return;
  el.classList.remove("bump");
  void el.offsetWidth;
  el.classList.add("bump");
}

function saveCart() {
  localStorage.setItem("rashfa_cart", JSON.stringify(cart));
}

function updateStatusBadge() {
  const badge = document.getElementById("statusBadge");
  if (!badge) return;
  const h = new Date().getHours();
  const isOpen = h >= 8 && h < 24;
  badge.innerHTML = `<span class="dot" style="background:${isOpen ? "#16a34a" : "#dc2626"}"></span> ${isOpen ? "مفتوح الآن" : "مغلق الآن"} | خان يونس 8 ص - 12 م`;
}

function applySavedTheme() {
  const saved = localStorage.getItem("rashfa_theme") || "brown";
  document.body.dataset.theme = saved;
  const btn = document.getElementById("themeBtn");
  if (btn) btn.textContent = saved === "brown" ? "☀️ بيج" : "🌙 بني";
}

function toggleTheme() {
  const next = document.body.dataset.theme === "brown" ? "beige" : "brown";
  document.body.dataset.theme = next;
  localStorage.setItem("rashfa_theme", next);
  applySavedTheme();
  showToast(next === "brown" ? "تم تفعيل الثيم البني الفاخر 🤎" : "تم تفعيل الثيم البيج ☀️");
}

function showPage(page) {
  currentPage = page;
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(`page-${page}`)?.classList.add("active");
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function cardHTML(item) {
  return `
    <div class="card" onclick="openModal(${item.id})">
      ${item.best ? '<span class="badge-best">الأكثر مبيعاً 🔥</span>' : ""}
      <img src="${item.img}" alt="${item.title}" loading="lazy">
      <div class="card-body">
        <b>${item.title}</b>
        <p>${item.story}</p>
        <span class="price">₪${item.price}</span>
      </div>
    </div>`;
}

function render() {
  const q = (document.getElementById("search")?.value || "").trim().toLowerCase();
  const sort = document.getElementById("sort")?.value || "";

  let list = ITEMS.filter(it => !q || it.title.toLowerCase().includes(q) || it.ing.toLowerCase().includes(q));
  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);
  if (sort === "name") list.sort((a, b) => a.title.localeCompare(b.title, "ar"));

  const bestList = list.filter(it => it.best);
  const bestGrid = document.getElementById("bestGrid");
  const gridBest = document.getElementById("grid-best");
  if (bestGrid) bestGrid.innerHTML = bestList.map(cardHTML).join("");
  if (gridBest) gridBest.innerHTML = bestList.map(cardHTML).join("");

  ["hot", "cold", "bakery", "snacks"].forEach(cat => {
    const el = document.getElementById(`grid-${cat}`);
    if (!el) return;
    const catItems = list.filter(it => it.cat === cat);
    el.innerHTML = catItems.length ? catItems.map(cardHTML).join("") : "<p style='opacity:.7'>لا يوجد منتجات مطابقة.</p>";
  });

  document.querySelectorAll(".reveal").forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight + 80) el.classList.add("show");
  });
}

function openModal(id) {
  const item = ITEMS.find(x => x.id === id);
  if (!item) return;
  currentItem = item;
  sizeIdx = 1;
  sugarIdx = 2;
  qty = 1;
  rating = 5;

  document.getElementById("mImg").src = item.img;
  document.getElementById("mTitle").textContent = item.title;
  document.getElementById("mStory").textContent = item.story;
  document.getElementById("mIng").textContent = item.ing;

  renderStars();
  renderOpts();
  updateModal();
  document.getElementById("modal").classList.add("open");
}

function closeModal() {
  document.getElementById("modal").classList.remove("open");
}

function renderStars() {
  const wrap = document.getElementById("stars");
  wrap.innerHTML = [1, 2, 3, 4, 5].map(n => `<span class="${n <= rating ? "on" : ""}" onclick="rating=${n};renderStars()">★</span>`).join("");
}

function renderOpts() {
  document.getElementById("sizeBtns").innerHTML = SIZES.map((s, i) =>
    `<button class="${i === sizeIdx ? "active" : ""}" onclick="sizeIdx=${i};renderOpts();updateModal()">${s.name} (+₪${s.add})</button>`
  ).join("");

  document.getElementById("sugarBtns").innerHTML = SUGARS.map((s, i) =>
    `<button class="${i === sugarIdx ? "active" : ""}" onclick="sugarIdx=${i};renderOpts();updateModal()">${s}</button>`
  ).join("");

  document.getElementById("sugarCubes").textContent = "🧊".repeat(Math.max(0, sugarIdx));
}

function updateModal() {
  if (!currentItem) return;
  const unitPrice = currentItem.price + SIZES[sizeIdx].add;
  const total = unitPrice * qty;
  document.getElementById("qtyTxt").textContent = qty;
  document.getElementById("mPrice").textContent = `₪${total}`;
  const msg = `مرحباً رشفة بن، بدي أطلب: ${currentItem.title} (${SIZES[sizeIdx].name}، ${SUGARS[sugarIdx]}) × ${qty} = ₪${total}`;
  document.getElementById("mOrder").href = `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
}

function toggleCart() {
  document.getElementById("cartBox")?.classList.toggle("open");
}

function renderCart() {
  const box = document.getElementById("cartItems");
  const count = document.getElementById("cartCount");
  const totalEl = document.getElementById("cartTotal");
  if (!box || !count || !totalEl) return;

  let totalQty = 0, totalPrice = 0;
  box.innerHTML = cart.length ? cart.map((c, i) => {
    totalQty += c.qty;
    totalPrice += c.price * c.qty;
    return `<div class="cart-item"><div><b>${c.title}</b><br><small>${c.size} • ${c.sugar} × ${c.qty}</small></div><div><b>₪${c.price * c.qty}</b> <button onclick="removeCart(${i})">✕</button></div></div>`;
  }).join("") : "<p style='opacity:.7;margin:12px 0'>السلة فاضية حالياً.</p>";

  count.textContent = totalQty;
  totalEl.textContent = `المجموع: ₪${totalPrice}`;
}

function removeCart(i) {
  cart.splice(i, 1);
  saveCart();
  renderCart();
  bumpCart();
  showToast("تم حذف الصنف من السلة");
}

function addToCart() {
  if (!currentItem) return;
  const price = currentItem.price + SIZES[sizeIdx].add;
  cart.push({ title: currentItem.title, size: SIZES[sizeIdx].name, sugar: SUGARS[sugarIdx], qty, price });
  saveCart();
  renderCart();
  bumpCart();
  showToast(`تمت إضافة ${currentItem.title} للسلة ✅`);
}

function sendCart() {
  if (!cart.length) return showToast("السلة فاضية!");
  const note = document.getElementById("cartNote")?.value.trim() || "";
  const lines = cart.map(c => `• ${c.title} (${c.size}، ${c.sugar}) × ${c.qty} = ₪${c.price * c.qty}`);
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const msg = `مرحباً رشفة بن، طلب جديد:\n${lines.join("\n")}\nالمجموع: ₪${total}${note ? `\nملاحظات: ${note}` : ""}`;
  window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`, "_blank");
}

function reserve(e) {
  e.preventDefault();
  const name = document.getElementById("rName").value;
  const phone = document.getElementById("rPhone").value;
  const people = document.getElementById("rPeople").value;
  const time = document.getElementById("rTime").value;
  const msg = `حجز طاولة - رشفة بن:\nالاسم: ${name}\nالجوال: ${phone}\nالأشخاص: ${people}\nالوقت: ${time}`;
  window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`, "_blank");
  return false;
}

window.addEventListener("scroll", () => {
  const bar = document.getElementById("scrollProgress");
  if (bar) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = max > 0 ? `${(window.scrollY / max) * 100}%` : "0%";
  }
  document.querySelectorAll(".reveal").forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 60) el.classList.add("show");
  });
});

window.addEventListener("load", () => {
  applySavedTheme();
  updateStatusBadge();
  render();
  renderCart();
  const loader = document.getElementById("loader");
  if (loader) {
    loader.style.opacity = "0";
    setTimeout(() => loader.remove(), 500);
  }
  document.querySelectorAll(".counter").forEach(el => {
    const target = +el.dataset.to || 0;
    let cur = 0;
    const step = Math.max(1, Math.ceil(target / 30));
    const id = setInterval(() => {
      cur = Math.min(target, cur + step);
      el.textContent = cur;
      if (cur >= target) clearInterval(id);
    }, 35);
  });
});