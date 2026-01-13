// this the the jquery to hide the landing page and show the start page.

    $( "#submit" ).on( "click", function() {
    $( "section" ).toggle();
  } );

 


// this the the jquery to for instructions popup.

  const instructionsButton = document.getElementById("instructions-but");
  const closePopup = document.getElementById("closePopup");
  
  instructionsButton.addEventListener("click", function () {
      const popup = document.getElementById("instructions-pop");
      popup.classList.add("show");
  });
  
  closePopup.addEventListener("click", function () {
      const popup = document.getElementById("instructions-pop");
      popup.classList.remove("show");
  });
  
  window.addEventListener("click", function (event) {
      const popup = document.getElementById("instructions-pop");
      if (event.target == popup) {
          popup.classList.remove("show");
      }
  });
  
  