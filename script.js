const btnYes = document.getElementById('btn_yes');
const btnNo = document.getElementById('btn_no');
const header = document.querySelector('h1');
const image = document.querySelector('img');

btnYes.addEventListener('click', function() {
    header.textContent = "YAY!!!!!";
    image.src = "mwah.gif"; 
    
    btnYes.style.display = 'none';
    btnNo.style.display = 'none';
    
    const dateInfo = document.createElement('div');
    dateInfo.id = 'date-info';
    dateInfo.innerHTML = `
        <p><strong>Date:</strong> Friday, February 14th</p>
        <p><strong>Time:</strong> 3:00 PM</p>
        <p><strong>Attire:</strong> Casual </p>
    `;
    document.body.appendChild(dateInfo);
    
});

btnNo.addEventListener('click', function() {
    header.textContent = "try again.";
    image.src = "angry.gif"; 
    image.alt = "sad";
    
    btnNo.style.display = 'none';
    
    btnYes.style.transform = 'scale(1.5)';
    btnYes.style.padding = '25px 60px';
    btnYes.style.fontSize = '24px';
    
});
