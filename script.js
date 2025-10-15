letters = document.querySelectorAll(".letters");
bigLetter = document.querySelector(".big-letter");
letter = document.querySelectorAll(".letter");
body = document.querySelector("body");
content = document.querySelector(".content");

var cumulativeOffset = function (element) {
  var top = 0,
    left = 0;
  do {
    top += element.offsetTop || 0;
    left += element.offsetLeft || 0;
    element = element.offsetParent;
  } while (element);

  return {
    top: top,
    left: left
  };
};

for (var i = 0; i < letters.length; i++) {
  letters[i].addEventListener("mouseover", function (e) {
    if (e.target.innerHTML.length < 2) {
      bigLetter.style.opacity = "1";
      bigLetter.innerHTML = e.target.innerHTML;
    }
  });

  letters[i].addEventListener("mouseout", function () {
    bigLetter.style.opacity = "0";
  });
}

var bigLetterMobile;
var previousBigLetterMobile;
function createElement(e) {
  bigLetterMobile = document.createElement("div");
  bigLetterMobile.innerHTML = e.target.innerHTML;
  bigLetterMobile.classList.add("big-letter-mobile");
  e.target.appendChild(bigLetterMobile);
  var offsetRight =
    window.innerWidth - cumulativeOffset(bigLetterMobile).left - 150;
  var offsetTop = cumulativeOffset(bigLetterMobile).top;

  if (offsetRight < 0) {
    bigLetterMobile.style.transform = `translateX(${offsetRight - 10}px)`;
  }

  if (offsetTop < 0) {
    bigLetterMobile.style.transform = `translateY(${-offsetTop + 10}px)`;
  }

  if (offsetTop < 0 && offsetRight < 0) {
    bigLetterMobile.style.transform = `translate(${offsetRight - 10}px, ${
      -offsetTop + 10
    }px)`;
  }

  bigLetterMobile.classList.add("create");

  e.stopPropagation();
}

for (var i = 0; i < letters.length; i++) {
  letters[i].addEventListener("click", function (e) {
    if (e.target.innerHTML.length < 2 && window.innerWidth < 601) {
      if (bigLetterMobile != undefined) {
        if (bigLetterMobile == e.target) {
          console.log("taki sam jak target");
          bigLetterMobile.remove();
        } else {
          console.log("nowy target");
          bigLetterMobile.remove();
          createElement(e);
        }
      } else {
        createElement(e);
      }
    }
  });
}

body.addEventListener("click", function (e) {
  if (window.innerWidth < 601) {
    bigLetterMobile.remove();
  }
});

// obsługa tabelki ze stylami

var testDriveInput = document.querySelectorAll(".test-drive-input");

for (var i = 0; i < testDriveInput.length; i++) {
  testDriveInput[i].addEventListener("focus", function (e) {
    e.target.parentNode.parentNode.classList.add("focused");
  });

  testDriveInput[i].addEventListener("focusout", function (e) {
    e.target.parentNode.parentNode.classList.remove("focused");
  });
}

// Obsługa pozycji dużej litery

var body = document.body,
  html = document.documentElement;

var height = Math.max(
  body.scrollHeight,
  body.offsetHeight,
  html.clientHeight,
  html.scrollHeight,
  html.offsetHeight
);

window.onscroll = function () {
  var scroll = document.documentElement.scrollTop;
  var contentOffset = cumulativeOffset(content).top;

  if (scroll - contentOffset > 0 && scroll < height - window.innerHeight) {
    setTimeout(function () {
      bigLetter.style.top = `${scroll - contentOffset}px`;
    }, 100);
  }
};
