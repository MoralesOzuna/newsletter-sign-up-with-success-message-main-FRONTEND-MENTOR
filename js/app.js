const card = document.querySelector('.card');
const emailForm = document.querySelector('.email__form');
const emailInput = document.querySelector('.email__input');
const emailLabel = document.querySelector('.email__label');

const cover = document.querySelector('.cover');
const content = document.querySelector('.content');

const regex =  /^\w+([.-_+]?\w+)*@\w+([.-]?\w+)*(\.\w{2,10})+$/ 



document.addEventListener('DOMContentLoaded', () => emailSubscription())



function emailSubscription(){
    emailForm.addEventListener('submit', (e)=>{
        e.preventDefault();
        emailValidation();
    })
}

function emailValidation(){
    if(emailInput.value === ''){
        alertMessage('Please write an email');
        return;
    }
    const isEmailValid = regex.test(emailInput.value);

    if(!isEmailValid){
        alertMessage('Valid email required');
        return;
    }

    finalMessage(emailInput.value);

    
}


function finalMessage(email){

    //Escondemos elementos
   
    cover.classList.add('hidden');
    document.querySelector('.cover__background').classList.add('hidden');

    content.classList.add('hidden');

    //Reseteamos color del body
    const body = document.querySelector('body');
    body.classList.add('white');
    card.classList.add('flexbox');

    //Creamos la primera seccion de la nueva pagina
    const thanksContent = document.createElement('SECTION');
    thanksContent.classList.add('thanksContent')

    const icon = document.createElement('img');
    icon.src = '../assets/images/icon-list.svg';
    icon.classList.add('thanksContent__icon');

    const thanksTitle = document.createElement('H1');
    thanksTitle.textContent = 'Thanks for subscribing';
    thanksTitle.classList.add('thanksContent__title');

    const thanksMessage = document.createElement('P');
    thanksMessage.innerHTML = `A confirmation email has been sent to <strong> ${email} </strong> Please open it and click the button inside to confirm your subscription`;


    const buttonDismiss = document.createElement('BUTTON');
    buttonDismiss.textContent = 'Dismiss message';
    buttonDismiss.classList.add('email__submit', 'email__submit--dismiss');


    buttonDismiss.addEventListener('click', dismissMessage)

    card.appendChild(thanksContent);
    thanksContent.appendChild(icon);
    thanksContent.appendChild(thanksTitle);
    thanksContent.appendChild(thanksMessage);
    thanksContent.appendChild(buttonDismiss);
}   


function dismissMessage(){
    cover.classList.remove('hidden');
    content.classList.remove('hidden');
    document.querySelector('.thanksContent').remove();
    card.classList.remove('flexbox');
    emailInput.value = '';
        document.querySelector('.cover__background').classList.remove('hidden');

}



function alertMessage(message){
    if(document.querySelector('.alert')){
        return;
    }
    const alert = document.createElement('P');
    alert.classList.add('alert');
    alert.textContent = message;
    emailLabel.appendChild(alert);
    emailLabel.classList.add('alert__flex');


    setTimeout(() => {
        alert.remove()
        emailLabel.classList.remove('alert__flex');
    }, 2000);
}
