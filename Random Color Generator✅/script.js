let htmlDisplay = '';
let notifyDisplay = document.querySelector('.notification-bar');
let themeStatus = true;


// Generate Color Button
let btnGenerator = document.querySelector('.gen-color-btn');
btnGenerator.addEventListener('click', () => {
    getRandomHexValue();
});

// Copy Hex Button
let hexBtn = document.querySelector('.copy-hex');
hexBtn.addEventListener('click', () => {
    let textCopy = document.querySelector('.hex-val').innerText;
    navigator.clipboard.writeText(textCopy);
    copyNotification();

    setTimeout(() => {
        html = '';
        document.querySelector('.notification-bar')
            .innerHTML = html;
    }, 3000);

});

// Copy RGB
let rgbBtn = document.querySelector('.copy-rgb');
rgbBtn.addEventListener('click', () => {
    let copyText = document.querySelector('.rgb-val').innerText;
    navigator.clipboard.writeText(copyText);
    copyNotification();

    setTimeout(() => {
        html = '';
        document.querySelector('.notification-bar')
            .innerHTML = html;
    }, 3000);

});

//  Theme Switcher
let themeSwitch = document.querySelector('.theme-switcher');
themeSwitch.addEventListener('click', ()=> {
    themeSwitcher();
});


// Title Color Randomizer
setInterval(() => {
    let hex1 = "#";
    let values = "0123456789ABCDEF";

    for (let i = 0; i < 6; i++) {
        randomizer = Math.floor(Math.random() * 16);
        hex1 += values[randomizer]
    }
    let title_color = document.querySelector('.title');
    title_color.style.color = `${hex1}`;
}, 1000);

// Randomizer Hex Value
function getRandomHexValue() {
    let hex = "#";
    let values = "0123456789ABCDEF";

    for (let i = 0; i < 6; i++) {
        randomizer = Math.floor(Math.random() * 16);
        hex += values[randomizer]
    }
    let bg_color = document.querySelector('.generated-color');
    bg_color.style.backgroundColor = `${hex}`;
    hexToRGB(hex);
};

function hexToRGB(hexValue) {
    current_hex = hexValue;
    hex = hexValue.replace(/^#/, ''); //Explanation of /^#/:
    // If string starts(^) at '#' replace with ''

    if (hex.length === 3) {
        hex = hex.split('').map(val => val + val).join('');
        // hexValue = "abc"
//  Explanation: hex.split() output: ["a", "b", "c"]
//  map(val => val + val) output: ["aa", "bb", "cc"]
//  .join output: "aabbcc"
//  hex = "aabbcc"
    }
    let r = parseInt(hex.substring(0, 2), 16); //ParseInt Converts a string based on
    let g = parseInt(hex.substring(2, 4), 16); //the choosen Base in this case (Base 16)
    let b = parseInt(hex.substring(4, 6), 16); //substring picks the spefic chars

    let converted_rgb = `rgb(${r}, ${g}, ${b})`;

    let inverse = [255- r, 255 - g, 255 - b]
    let inversed_color = `rgb(${inverse[0]}, ${inverse[1]}, ${inverse[2]}`
    let hex_var = document.querySelector('.hex-val');
    let rgb_var = document.querySelector('.rgb-val');
    hex_var.style.color = inversed_color;
    rgb_var.style.color = inversed_color;

    rgb_var.innerText = `${converted_rgb}`;
    hex_var.innerText = current_hex;
};

function copyNotification() {
    let html = `
    <div class="notificaton-container">
        <p class="copy-msg">Copied</p>
    </div>
    `;
    htmlDisplay += html;
    notifyDisplay.innerHTML = html;
};

function themeSwitcher() {
    console.log('Theme Function Test');
    if (themeStatus) {
        console.log('Dark Test');
        let theBody = document.querySelector('body');
        let theBackground = document.querySelector('.background-container');
        let bg_buttons = document.querySelectorAll('button');

        theBody.style.backgroundColor = '#1E2022';
        theBackground.style.backgroundColor = '#52616B';
        bg_buttons.forEach(btn => {
        btn.style.backgroundColor = '#C9D6DF';
        btn.style.color = 'black';
        themeStatus = false;
       });
    } else {
        console.log('Light Test');
        let theBody = document.querySelector('body');
        let theBackground = document.querySelector('.background-container');
        let bg_buttons = document.querySelectorAll('button');

        theBody.style.backgroundColor = '#edf3ff';
        theBackground.style.backgroundColor = 'white';
        bg_buttons.forEach(btn => {
        btn.style.backgroundColor = '#F0F0F0';
        btn.style.color = 'black';
        themeStatus = true;
       });
    }
};

