const myImage = document.querySelector("img");

myImage.onclick = () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images/test1.png") {
    myImage.setAttribute("src", "images/test2.png");
  } else {
    myImage.setAttribute("src", "images/test1.png");
  }
};