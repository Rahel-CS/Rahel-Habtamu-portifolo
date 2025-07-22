function emailImage(){
alert("Email: rahelhabtamu68@gmail.com")
}
let imageElement= document.querySelector("#email");
imageElement.addEventListener("click", emailImage);




let nameElement= document.querySelector("#welcome");
nameElement.innerHTML=
new Typewriter('#typewriter', {
  strings: 'welcome!',
  autoStart: true,
});
