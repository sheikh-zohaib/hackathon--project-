document.getElementById("reportForm").addEventListener("submit", function(e){
  e.preventDefault();
  let area = document.getElementById("area").value;
  let issue = document.getElementById("issue").value;
  document.getElementById("msg").innerText =
    "Thank now! " + area + " se " + issue + " ki report mil gayi.";
});
