console.log("Pani Bachao website loaded");
let total = document.getElementById("total");
if (total) total.innerText = 128;
let list = document.getElementById("list");
if (list) {
  complaints.forEach(function(c){
    list.innerHTML += `<div class="card"><h3>${c.area}</h3><p>${c.issue}</p><p>Status: ${c.status}</p></div>`;
  });
}
