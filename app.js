const products = [
  {
    "id": 1,
    "name": "Linen Hardcover Journal",
    "price": 499,
    "category": "Stationery",
    "description": "A calm, cloth-bound journal for plans, ideas and everyday notes.",
    "tag": "Bestseller",
    "image": "assets/product-01.jpg"
  },
  {
    "id": 2,
    "name": "Midnight Gel Pen Set",
    "price": 249,
    "category": "Writing",
    "description": "Four smooth-flow pens with a clean matte finish.",
    "tag": "Set of 4",
    "image": "assets/product-02.jpg"
  },
  {
    "id": 3,
    "name": "Arc Brass Desk Lamp",
    "price": 1899,
    "category": "Lighting",
    "description": "A sculptural brass lamp that makes late-night focus feel warmer.",
    "tag": "Editor's pick",
    "image": "assets/product-03.jpg"
  },
  {
    "id": 4,
    "name": "Walnut Desk Organizer",
    "price": 1199,
    "category": "Organisation",
    "description": "A compact home for stationery, notes and small essentials.",
    "tag": "Hand-finished",
    "image": "assets/product-04.jpg"
  },
  {
    "id": 5,
    "name": "Pastel Sticky Notes",
    "price": 149,
    "category": "Stationery",
    "description": "Colour-coded notes for reminders, lists and bright ideas.",
    "tag": "Everyday essential",
    "image": "assets/product-05.jpg"
  },
  {
    "id": 6,
    "name": "Minimal Pencil Cup",
    "price": 299,
    "category": "Organisation",
    "description": "A weighted matte cup that keeps your favourite tools close.",
    "tag": "Minimal design",
    "image": "assets/product-06.jpg"
  },
  {
    "id": 7,
    "name": "Wireless Mouse",
    "price": 899,
    "category": "Tech",
    "description": "A comfortable, quiet-click mouse for a clutter-free setup.",
    "tag": "Work smarter",
    "image": "assets/product-07.jpg"
  },
  {
    "id": 8,
    "name": "Ivory Mechanical Keyboard",
    "price": 2499,
    "category": "Tech",
    "description": "A tactile compact keyboard in a soft neutral palette.",
    "tag": "Premium",
    "image": "assets/product-08.jpg"
  },
  {
    "id": 9,
    "name": "Quiet Time Desk Clock",
    "price": 799,
    "category": "Decor",
    "description": "A quiet-sweep clock with a warm, understated presence.",
    "tag": "Quiet sweep",
    "image": "assets/product-09.jpg"
  },
  {
    "id": 10,
    "name": "Soft Desk Mat",
    "price": 699,
    "category": "Desk setup",
    "description": "A soft-touch surface that brings the whole desk together.",
    "tag": "Top rated",
    "image": "assets/product-10.jpg"
  },
  {
    "id": 11,
    "name": "Steel Insulated Bottle",
    "price": 649,
    "category": "Lifestyle",
    "description": "A reusable bottle that keeps your desk hydration routine close.",
    "tag": "Daily carry",
    "image": "assets/product-11.jpg"
  },
  {
    "id": 12,
    "name": "Little Leaf Planter",
    "price": 349,
    "category": "Decor",
    "description": "A small green moment for shelves, desks and sunny corners.",
    "tag": "Fresh pick",
    "image": "assets/product-12.jpg"
  },
  {
    "id": 13,
    "name": "Kraft Sketchbook",
    "price": 399,
    "category": "Stationery",
    "description": "A spiral sketchbook for rough drafts, doodles and big ideas.",
    "tag": "Creative pick",
    "image": "assets/product-13.jpg"
  },
  {
    "id": 14,
    "name": "Pastel Highlighter Set",
    "price": 199,
    "category": "Writing",
    "description": "Five gentle shades for notes that stay easy on the eyes.",
    "tag": "Set of 5",
    "image": "assets/product-14.jpg"
  },
  {
    "id": 15,
    "name": "Walnut Phone Stand",
    "price": 549,
    "category": "Tech",
    "description": "A sturdy wooden stand for calls, timers and quick glances.",
    "tag": "Desk upgrade",
    "image": "assets/product-15.jpg"
  },
  {
    "id": 16,
    "name": "Breeze Mini Fan",
    "price": 999,
    "category": "Lifestyle",
    "description": "A compact personal fan for a little airflow while you work.",
    "tag": "Compact",
    "image": "assets/product-16.jpg"
  },
  {
    "id": 17,
    "name": "Leather Document Folio",
    "price": 1499,
    "category": "Organisation",
    "description": "A refined folio to keep loose papers and essentials together.",
    "tag": "Premium",
    "image": "assets/product-17.jpg"
  },
  {
    "id": 18,
    "name": "Geometric Bookends",
    "price": 899,
    "category": "Decor",
    "description": "A pair of sculptural bookends for a tidy reading corner.",
    "tag": "Pair",
    "image": "assets/product-18.jpg"
  },
  {
    "id": 19,
    "name": "Glow Ambient Lamp",
    "price": 1299,
    "category": "Lighting",
    "description": "A soft diffused glow for a slower, calmer evening desk.",
    "tag": "Ambient",
    "image": "assets/product-19.jpg"
  },
  {
    "id": 20,
    "name": "Botanical Washi Tape",
    "price": 179,
    "category": "Stationery",
    "description": "Decorative tape rolls for journals, parcels and creative projects.",
    "tag": "Set of 4",
    "image": "assets/product-20.jpg"
  },
  {
    "id": 21,
    "name": "Cloud Comfort Wrist Rest",
    "price": 449,
    "category": "Desk setup",
    "description": "A softly cushioned wrist rest for more comfortable everyday typing.",
    "tag": "Comfort pick",
    "image": "assets/product-10.jpg"
  },
  {
    "id": 22,
    "name": "Elevated Walnut Monitor Stand",
    "price": 1699,
    "category": "Organisation",
    "description": "A clean raised platform that gives your screen and desk a little more room.",
    "tag": "Workspace upgrade",
    "image": "assets/product-04.jpg"
  },
  {
    "id": 23,
    "name": "Everyday Laptop Sleeve",
    "price": 1190,
    "category": "Tech",
    "description": "A streamlined padded sleeve to keep your laptop protected on the move.",
    "tag": "Daily carry",
    "image": "assets/product-17.jpg"
  },
  {
    "id": 24,
    "name": "Cable Tidy Set",
    "price": 299,
    "category": "Tech",
    "description": "A simple set of cable keepers for a calmer, clutter-free workspace.",
    "tag": "Small upgrade",
    "image": "assets/product-06.jpg"
  }
];
const money = value => value.toLocaleString("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0});
let cart = {};
try { cart = JSON.parse(localStorage.getItem("forma-cart") || "{}") || {}; } catch { cart = {}; }
let activeCategory = "All";
const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const toast = document.getElementById("toast");
let toastTimer;
function showToast(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),1900);}
function saveCart(){localStorage.setItem("forma-cart",JSON.stringify(cart));renderCart();}
function addToCart(id){cart[id]=(cart[id]||0)+1;saveCart();showToast("Added to your bag.");}
function changeQuantity(id,delta){cart[id]=(cart[id]||0)+delta;if(cart[id]<=0)delete cart[id];saveCart();}
function removeItem(id){delete cart[id];saveCart();showToast("Item removed.");}
function visibleProducts(){const term=searchInput.value.trim().toLowerCase();return products.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&(!term||`${p.name} ${p.category} ${p.description}`.toLowerCase().includes(term)));}
function renderProducts(){const list=visibleProducts();document.getElementById("resultsCount").textContent=`${list.length} ${list.length===1?"object":"objects"}`;grid.innerHTML=list.length?list.map(p=>`<article class="product-card"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span><button class="quick-add" data-add="${p.id}" aria-label="Add ${p.name} to cart">+</button></div><div class="product-meta"><div><h3 class="product-name">${p.name}</h3><p class="product-category">${p.category}</p></div><span class="product-price">${money(p.price)}</span></div><p class="product-description">${p.description}</p></article>`).join(""):`<div class="empty-results">No objects found. Try another search.</div>`;}
function cartDetails(){const items=Object.entries(cart).map(([id,qty])=>({product:products.find(p=>p.id===Number(id)),qty})).filter(x=>x.product);const subtotal=items.reduce((sum,x)=>sum+x.product.price*x.qty,0);const delivery=subtotal>0&&subtotal<500?40:0;return {items,subtotal,delivery,total:subtotal+delivery,count:items.reduce((n,x)=>n+x.qty,0)};}
function renderCart(){const t=cartDetails();document.getElementById("cartCount").textContent=t.count;document.getElementById("drawerCount").textContent=`(${t.count})`;document.getElementById("subtotal").textContent=money(t.subtotal);document.getElementById("delivery").textContent=t.delivery?money(t.delivery):t.subtotal?"FREE":"₹0";document.getElementById("grandTotal").textContent=money(t.total);document.getElementById("checkoutBtn").disabled=!t.count;document.getElementById("deliveryHint").textContent=!t.count?"Your next favourite desk find is waiting.":t.subtotal<500?`You're ${money(500-t.subtotal)} away from free delivery.`:"You've unlocked free delivery. Nice choice!";document.getElementById("cartItems").innerHTML=t.items.length?t.items.map(({product:p,qty})=>`<div class="cart-item"><img src="${p.image}" alt="${p.name}"><div><h3>${p.name}</h3><p>${money(p.price)}</p><div class="quantity"><button data-qty="${p.id}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${qty}</span><button data-qty="${p.id}" data-delta="1" aria-label="Increase quantity">+</button></div><button class="remove-item" data-remove="${p.id}">Remove</button></div><b class="cart-price">${money(p.price*qty)}</b></div>`).join(""):`<div class="cart-empty"><b>Your bag is taking a breather.</b><span>Add something lovely to get started.</span></div>`;}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("drawerBackdrop").classList.add("open");document.getElementById("cartDrawer").setAttribute("aria-hidden","false");}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("drawerBackdrop").classList.remove("open");document.getElementById("cartDrawer").setAttribute("aria-hidden","true");}
let deliveryAddress = JSON.parse(localStorage.getItem("forma-address") || "null");
let selectedPayment = "UPI";
function openDialog(id){const el=document.getElementById(id);if(el&&!el.open)el.showModal();}
function closeDialog(id){const el=document.getElementById(id);if(el?.open)el.close();}
function fillAddressForm(){if(!deliveryAddress)return;const form=document.getElementById("addressForm");Object.entries(deliveryAddress).forEach(([k,v])=>{if(form.elements[k])form.elements[k].value=v;});}
function checkoutPreview(){const t=cartDetails();if(!t.count)return;closeCart();fillAddressForm();openDialog("deliveryDialog");}
function renderPaymentSummary(){const t=cartDetails();document.getElementById("paymentOrderItems").innerHTML=t.items.map(({product:p,qty})=>`<div class="side-item"><span>${p.name} × ${qty}</span><b>${money(p.price*qty)}</b></div>`).join("");document.getElementById("paymentSubtotal").textContent=money(t.subtotal);document.getElementById("paymentDelivery").textContent=t.delivery?money(t.delivery):"FREE";document.getElementById("paymentTotal").textContent=money(t.total);}
function renderReview(){const t=cartDetails(),a=deliveryAddress;document.getElementById("reviewAddress").innerHTML=`<b>${a.fullName}</b><br>${a.mobile} · ${a.email}<br>${a.address}<br>${a.city}, ${a.state} — ${a.pin}`;document.getElementById("reviewPayment").textContent=selectedPayment+" (demo)";document.getElementById("reviewItems").innerHTML=t.items.map(({product:p,qty})=>`${p.name} × ${qty} — ${money(p.price*qty)}`).join("<br>");document.getElementById("reviewSubtotal").textContent=money(t.subtotal);document.getElementById("reviewDelivery").textContent=t.delivery?money(t.delivery):"FREE";document.getElementById("reviewTotal").textContent=money(t.total);}

grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b)addToCart(Number(b.dataset.add));});
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
searchInput.addEventListener("input",renderProducts);
document.getElementById("cartItems").addEventListener("click",e=>{const q=e.target.closest("[data-qty]"),r=e.target.closest("[data-remove]");if(q)changeQuantity(Number(q.dataset.qty),Number(q.dataset.delta));if(r)removeItem(Number(r.dataset.remove));});
document.getElementById("openCart").addEventListener("click",openCart);document.getElementById("closeCart").addEventListener("click",closeCart);document.getElementById("drawerBackdrop").addEventListener("click",closeCart);document.getElementById("checkoutBtn").addEventListener("click",checkoutPreview);
document.querySelectorAll("[data-close-dialog]").forEach(b=>b.addEventListener("click",()=>closeDialog(b.dataset.closeDialog)));
document.getElementById("addressForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.currentTarget);deliveryAddress=Object.fromEntries(f.entries());localStorage.setItem("forma-address",JSON.stringify(deliveryAddress));renderPaymentSummary();closeDialog("deliveryDialog");openDialog("paymentDialog");});
document.getElementById("backToAddress").addEventListener("click",()=>{closeDialog("paymentDialog");fillAddressForm();openDialog("deliveryDialog");});
document.getElementById("paymentForm").addEventListener("submit",e=>{e.preventDefault();selectedPayment=new FormData(e.currentTarget).get("payment");renderReview();closeDialog("paymentDialog");openDialog("reviewDialog");});
document.getElementById("backToPayment").addEventListener("click",()=>{closeDialog("reviewDialog");renderPaymentSummary();openDialog("paymentDialog");});
document.getElementById("placeDemoOrder").addEventListener("click",()=>{if(!cartDetails().count)return;const orderCode="FORMA-DEMO-"+Math.random().toString(36).slice(2,7).toUpperCase();document.getElementById("demoOrderId").textContent=orderCode;closeDialog("reviewDialog");openDialog("confirmationDialog");cart={};saveCart();});
document.getElementById("finishOrder").addEventListener("click",()=>closeDialog("confirmationDialog"));
[...document.querySelectorAll("dialog")].forEach(d=>d.addEventListener("click",e=>{if(e.target===d)d.close();}));
document.getElementById("newsletterForm").addEventListener("submit",e=>{e.preventDefault();document.getElementById("newsletterMessage").textContent="You're on the list. Thanks for joining Forma.";e.target.reset();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCart();});
renderProducts();renderCart();
(function syncAccountLink(){const link=document.getElementById("accountLink");if(!link)return;let user=null;try{user=JSON.parse(localStorage.getItem("forma-user")||"null");}catch{}if(user){link.textContent=`Hi, ${user.name.split(" ")[0]} · Logout`;link.href="#";link.addEventListener("click",e=>{e.preventDefault();localStorage.removeItem("forma-user");location.reload();});}})();
