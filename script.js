const user=document.getElementById('user'),pass=document.getElementById('pass'),
btn=document.getElementById('btn'),msg=document.getElementById('msg');

document.getElementById('f').addEventListener('input',()=>{
  btn.disabled=!(user.value && pass.value);
});

document.getElementById('f').addEventListener('submit',e=>{
  e.preventDefault();
  msg.textContent="UI demo only — nothing saved.";
});