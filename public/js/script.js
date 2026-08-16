console.log("Script Loaded");

(() => {
  'use strict';

  const forms = document.querySelectorAll('.needs-validation');

  console.log("Forms Found:", forms.length);

  Array.from(forms).forEach((form) => {
    form.addEventListener('submit', (event) => {
      console.log("Submit Event Fired");

      if (!form.checkValidity()) {
        console.log("Form Invalid");
        event.preventDefault();
        event.stopPropagation();
      } else {
        console.log("Form Valid");
      }

      form.classList.add('was-validated');
    });
  });
})();
