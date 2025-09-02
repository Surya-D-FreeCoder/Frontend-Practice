let myForm = document.getElementById('forms');
myForm.addEventListener("submit", (event)=> {
    event.preventDefault();

    let fullName = document.getElementById('fullname');
    let fullMail = document.getElementById('fullmail');
    let fullSubject = document.getElementById('fullsubject');
    let fullFeedback = document.getElementById('feedback');

    document.querySelectorAll("errormsg").forEach(error => error.textContent = "");

    let isValid = true;

    if(fullName.value.trim() === '') {
        document.getElementById('name-error').textContent = "*Please enter the name"
        isValid = false
    }

    const emailsyntax = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailsyntax.test(fullMail.value.trim())) {
            document.getElementById('mail-error').textContent = '*This field is required, Please fill your Mail ID';
            isValid = false;
        } 

    if(fullSubject.value.trim() === '') {
        document.getElementById('subject-error').textContent = "*Please enter the subject"
        isValid = false
    }

    if(fullFeedback.value.trim().length < 10) {
            document.getElementById('feedback-error').textContent = '*This field is required, Please fill your Feedback';
            isValid = false;
        }

    if (isValid) {
        const data = {
            name : fullName.value.trim(),
            mail : fullMail.value.trim(),
            number : fullSubject.value.trim(),
            comments : fullFeedback.value.trim()
            };

            console.log(data);
            myForm.reset();
        }
    
})