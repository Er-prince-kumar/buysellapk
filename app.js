const gameUrl = "https://h5.sw-smart1.top?invite=S4EBYJAX";
const telegramUrl = "https://t.me/+rv3TBLshf6pkMTJl";
const orders = [
  {amount:100, reward:11, rate:"3% + ₹8", income:111},
  {amount:193, reward:14, rate:"3% + ₹8", income:207},
  {amount:300, reward:17, rate:"3% + ₹8", income:317},
  {amount:300, reward:17, rate:"3% + ₹8", income:317},
  {amount:530, reward:27, rate:"3.5% + ₹8", income:557},
  {amount:1000, reward:43, rate:"3.5% + ₹8", income:1043},
  {amount:200, reward:14, rate:"3% + ₹8", income:214},
  {amount:260, reward:16, rate:"3% + ₹8", income:276},
  {amount:301, reward:18, rate:"3% + ₹8", income:319},
  {amount:500, reward:25, rate:"3.5% + ₹8", income:525},
  {amount:600, reward:29, rate:"3.5% + ₹8", income:629},
  {amount:1000,reward:48, rate:"3.5% + ₹8", income:1048},
  {amount:1500,reward:60, rate:"3.5% + ₹8", income:1560},
  {amount:2000,reward:88, rate:"4% + ₹8", income:2088},
  {amount:3000, reward:158, rate:"5% + ₹8", income: 3158 },
  {amount:5000, reward:308, rate:"6% + ₹8", income: 5308 }
];
let ascending = true;
let toastTimer;
const $ = id => document.getElementById(id);
function money(n){return "₹"+Number(n).toLocaleString("en-IN");}
function showToast(message){
  const el=$("toast"); el.textContent=message; el.classList.add("show");
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove("show"),2600);
}
function renderOrders(list){
  const root=$("orderList");
  if(!list.length){root.innerHTML='<div class="order-item">No sample orders match your search.</div>';return;}
  root.innerHTML=list.map((o,i)=>`
    <article class="order-item">
      <div>
        <div class="order-main"><span class="rupee-icon">₹</span><div><div class="order-amount">${money(o.amount)}</div><span class="bank-tag">BANK</span></div></div>
        <div class="reward">Reward <b>+${money(o.reward)}</b> <strong>(${o.rate})</strong></div>
      </div>
      <button class="payment-btn" data-order="${i}">Details</button>
      <div class="income">Example total<strong>${money(o.income)}</strong></div>
    </article>`).join("");
  root.querySelectorAll("[data-order]").forEach(btn=>btn.addEventListener("click",()=>showToast("Demo only: no payment or order has been initiated.")));
}
renderOrders(orders);
$("year").textContent=new Date().getFullYear();

$("sortBtn").addEventListener("click",()=>{
  ascending=!ascending;
  $("sortBtn").textContent=ascending?"Amount: Low to High ⇅":"Amount: High to Low ⇅";
  const sorted=[...orders].sort((a,b)=>ascending?a.amount-b.amount:b.amount-a.amount);
  renderOrders(sorted);
});
function searchOrders(){
  const min=Number($("searchInput").value||0);
  renderOrders(orders.filter(o=>o.amount>=min).sort((a,b)=>a.amount-b.amount));
}
$("searchBtn").addEventListener("click",searchOrders);
$("searchInput").addEventListener("keydown",e=>{if(e.key==="Enter")searchOrders();});
$("viewAllBtn").addEventListener("click",()=>{ $("searchInput").value="";renderOrders(orders);});
document.querySelectorAll(".tab").forEach(tab=>tab.addEventListener("click",()=>{
  document.querySelectorAll(".tab").forEach(t=>t.classList.remove("active"));tab.classList.add("active");
  const period=tab.dataset.period;
  const values={Today:["₹2,260","0 USDT","12"],Yesterday:["₹1,840","0 USDT","9"],Total:["₹18,420","0 USDT","86"]};
  $("orderValue").textContent=values[period][0];$("usdtValue").textContent=values[period][1];$("completedValue").textContent=values[period][2];
}));
document.querySelectorAll(".nav-item").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".nav-item").forEach(x=>x.classList.remove("active"));btn.classList.add("active");
  const page=btn.dataset.page;
  if(page==="Order"){document.querySelector(".order-heading").scrollIntoView({behavior:"smooth"});}
  else if(page==="Home"){window.scrollTo({top:0,behavior:"smooth"});}
  else if(page==="Team"){showToast("Team section preview. Connect your backend to display real team data.");}
  else if(page==="Support"){document.querySelector(".bottom-cta").scrollIntoView({behavior:"smooth"});}
}));
$("rulesBtn").addEventListener("click",()=>showToast("Please verify platform terms, risks and payment rules independently."));
