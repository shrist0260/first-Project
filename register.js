const form = document.getElementById('form');
const Name = document.getElementById('name');
const email = document.getElementById('email');
const contactNumber = document.getElementById('contact');
const address = document.getElementById('address');
const companyName = document.getElementById('company');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('passwords');

form.addEventListener('submit', e => {
    e.preventDefault();

    validateInputs();
});

const validateInputs = () => {
    const nameValue=name.value.trim();
    // const nameValue = name.value.trim();
    const emailValue = email.value.trim();
    const contactValue = contact.value.trim();
    const addressValue = address.value.trim();
    const companyValue=company.value.trim();

    if(nameValue === '') {
        setError(name, 'name is required');
    else {
        setSuccess(name);
    }

    if(emailValue === '') {
        setError(email, 'Email is required');
    } else if (!isValidEmail(emailValue)) {
        setError(email, 'Provide a valid email address');
    } else {
        setSuccess(email);
    }

    if(contactValue===''){
        setError(contactNumber,'Contact Number is required')
    }else if(contactNumber.length<10 ){
        setError(contactNumber,'Contact Number must be atleast 10numbers')
    }
    else{
        setSuccess(contactnumber);
    }

    if(addressValue === '') {
        setError(address, 'Address is required');
    } else {
        setSuccess(address);
    }

    if(companyNameValue === '') {
        setError(companyName, 'CompanyName is required');
    } else {
        setSuccess(contactName);
    }

    if(passwordValue === '') {
        setError(password, 'Password is required');
    } else if (passwordValue.length < 8 ) {
        setError(password, 'Password must be at least 8 character.')
    } else {
        setSuccess(password);
    }
    if(PasswordsValue === '') {
        setError(Password, 'Please confirm your password');
    } else if (confirmPasswordValue !== passwordValue) {
        setError(confirmPassword, "Passwords doesn't match");
    } else {
        setSuccess(confirmPassword);
    }
} 
};

function setError(element, message){
    const inputControl = element.parentElement;
    const errorDisplay = inputControl.querySelector('.error');

    errorDisplay.innerText = message;
    inputControl.classList.add('error');
    inputControl.classList.remove('success') 
}

function setSuccess(element){
    const inputControl = element.parentElement;
    const errorDisplay = inputControl.querySelector('.error');

    errorDisplay.innerText = '';
    inputControl.classList.add('success');
    inputControl.classList.remove('error');
};
function isValidEmail(email){
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}
