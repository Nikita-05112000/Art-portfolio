function openPopup(img){
  document.getElementById("popup").style.display = "flex";

  document.getElementById("popup-img").src = img.src;
  document.getElementById("title").innerText = img.dataset.title;
  document.getElementById("subline").innerText = img.dataset.subline;
  document.getElementById("description").innerText = img.dataset.desc;
}

document.getElementById("close").onclick = function(){
  document.getElementById("popup").style.display = "none";
}

function likeImage(){
  alert("❤️ Liked!");
}

function shareImage(){
  if(navigator.share){
    navigator.share({
      title: "Nikita Art",
      text: "Check out this artwork!",
      url: window.location.href
    });
  } else {
    alert("Sharing not supported on this device");
  }
}
