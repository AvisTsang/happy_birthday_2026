const gift_box = document.getElementById("gift_box");
const gift_text = document.getElementById("gift_text");
const card = document.getElementById("card");
const card_container = document.querySelector(".card_container");
const next_btn = document.getElementById("next_btn");
const gift_box_container = document.querySelector(".gift_box_container");
const light_bulb = document.getElementById("light_bulb_off");
const light_bulb_container = document.querySelector(".light_bulb_container");

const theme_music = document.getElementById("theme_music")
document.body.addEventListener("click", play_theme_music);

for (let i = 0; i < 100; i++) {
    const star = document.createElement("div");
    star.className = "star";
    star.style.top = Math.random() * window.innerHeight + "px";
    star.style.left = Math.random() * window.innerWidth + "px";
    document.body.appendChild(star);
}

function play_theme_music() {

    theme_music.muted = false;
    theme_music.loop = true;
    theme_music.play();
    theme_music.volume = 0.3;
}




const surprise_music = document.getElementById("surprise_music");

const images = [
    "assets/gift_box_closed.png",
    "assets/gift_box_half_open.png",
    "assets/gift_box_open.png"
];

let is_open = false;

function open_gift() {

    return new Promise((resolve, reject) => {
        setTimeout(() => {
            is_open = true;
            gift_box.style.opacity = "0";
            gift_text.textContent = "Wow , what is this ?";
            setTimeout(() => {
                gift_box.src = images[2];
                gift_box.style.opacity = "1";
                if (window.innerWidth > 500) {
                    gift_box.style.width = "400px";
                }
                else {
                    gift_box.style.width = "300px";
                }
            }, 1000);

            setTimeout(() => {
                resolve();
            }, 3000);
        }, 200)
    })
};


/* change image and show the card*/
gift_box.addEventListener("click", () => {

    surprise_music.play();
    surprise_music.volume = 1;
    open_gift().then(value => { value; return card_show(); })

})

gift_box.addEventListener("mouseover", () => {
    if (!is_open) {
        gift_text.textContent = "Ummm , maybe it's good to open it";
        gift_box.style.opacity = "0.7";
        setTimeout(() => {
            gift_box.src = images[1];
            gift_box.style.opacity = "1";
            if (window.innerWidth > 500) {
                gift_box.style.width = "250px";

            }
            else {
                gift_box.style.width = "150px";
            }
        }, 150);
    }
})

gift_box.addEventListener("mouseout", () => {
    if (!is_open) {
        gift_box.style.opacity = "0.7";
        setTimeout(() => {
            gift_box.src = images[0];
            gift_box.style.opacity = "1";
            if (window.innerWidth > 500) {

                gift_box.style.width = "200px";
            }
            else {
                gift_box.style.width = "100px";

            }
        }, 150);
    }
})

const words = ["Suprise!!!",
    "Sorry , but this font does not support cantonese -_- ",
    "Btw , you know what ? Today is special ...",
    "Specially weird , like bibubibu...",
    "Just kidding , Today is special...",
    "Because it is <br> YOUR BIRTHDAY!"]

let word_idx = 0;
let char_idx = 0;
let typing_speed = 50;
let is_deleting = false;
const typing_text = document.getElementById("typing_text");

const typing_sound = document.getElementById("typing_sound")

function typing() {


    const current_word = words[word_idx];
    let display_text = current_word.substring(0, char_idx);

    typing_text.innerHTML = display_text + ' <span class="cursor">|</span>'

    if (!is_deleting && char_idx < current_word.length) {
        char_idx++;

        setTimeout(typing, typing_speed);
    }

    else {
        is_deleting = !is_deleting;
        typing_sound.loop = false;
        typing_sound.pause();
        typing_text.innerHTML = current_word;
        next_btn.classList.add("show");
    }
}

const click_sound = document.getElementById("click_sound")

next_btn.addEventListener("click", () => {

    next_btn.classList.remove("show");
    click_sound.currentTime = 0;
    click_sound.play();
    char_idx = 0;
    word_idx++;


    if (word_idx < words.length) {
        typing();
        typing_sound.loop = true;
        typing_sound.play();
        typing_sound.currentTime = 0;
    } else {
        typing_sound.pause();
        finish_typing();

    }

});

const power_off = document.getElementById("power_off");

function finish_typing() {
    card_container.classList.remove("show");
    power_off.play();
    theme_music.pause();
    theme_music.loop = false;
    document.body.removeEventListener("click", play_theme_music);
    document.body.classList.add("dark_mode");
    setTimeout(() => {
        card_container.classList.add("hide");
        light_bulb_container.style.display = "flex";
    }, 600);
}


function card_show() {

    setTimeout(() => {
        gift_box_container.classList.add("hide");
        card_container.classList.add("show");
        typing();
    }, 1000);


}



light_bulb.addEventListener("click", () => {
    light_up().then(() => show_cake())
        .then(() => startBlowDetection());

})

const light_on = document.getElementById("light_on");
const birthday_song = document.getElementById("birthday_song");



function light_up() {

    return new Promise((resolve, reject) => {
        light_on.play();
        birthday_song.play();
        setTimeout(() => {
            light_bulb.src = "assets/light_bulb_on.png";
            light_bulb.style.width = "200px";
            document.body.style.animation = "light_up 1.5s ease"
            light_bulb.style.opacity = "1";
            document.body.classList.remove("dark_mode");
            resolve();
        }
            , 1000)
    });

}

const bday_cake_container = document.querySelector(".bday_cake_container")

function show_cake() {

    // console.log("show_cake");

    return new Promise((resolve, reject) => {
        setTimeout(() => {
            light_bulb_container.style.display = "none";
            bday_cake_container.classList.add("show");
        }, 1000)
        resolve();
    })

}

const cake_img = document.getElementById('cake_img');
let num = 0;
let blow_triggered = false;
let cake_interval = null;


cake_interval = setInterval(() => {
    cake_img.src = `assets/cake_frame_${num}.png`;
    num = (num + 1) % 6;
}, 300)




/* Detect blow or tap to change cake image */
const bday_cake = document.querySelector('.bday_cake');

// === TAP DETECTION ===
cake_img.addEventListener('click', () => {
    if (!blow_triggered) {
        blowOutCandles();
    }
});

// === VOLUME/BLOW DETECTION ===
async function startBlowDetection() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            audio: true
        });
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        await audioContext.resume();

        const source = audioContext.createMediaStreamSource(stream);
        const analyser = audioContext.createAnalyser();
        analyser.fftSize = 256;
        source.connect(analyser);

        const dataArray = new Uint8Array(analyser.frequencyBinCount);

        function detectBlow() {
            analyser.getByteFrequencyData(dataArray);

            // Calculate average amplitude
            let sum = 0;
            for (let i = 0; i < dataArray.length; i++) {
                sum += dataArray[i];
            }
            const average = sum / dataArray.length;

            // Threshold: adjust 150-200 for sensitivity (higher = harder to trigger)
            const VOLUME_THRESHOLD = 55;

            if (average > VOLUME_THRESHOLD && !blow_triggered) {
                blow_triggered = true;
                blowOutCandles();
            }

            requestAnimationFrame(detectBlow);
        }

        detectBlow();
    } catch (err) {
        console.error("Mic access error:", err);
        // Falls back to tap-only if mic permission denied
    }
}

const cake_text = document.querySelector(".cake_text");

function blowOutCandles() {
    clearInterval(cake_interval);
    cake_img.src = "assets/cake_blow_out.png";
    bday_cake_container.classList.remove("show");
    bday_cake_container.classList.add("show");
    cake_text.innerHTML = "Happy birthday to someone who never stops being amazing. <br><br> May you have the best birthday ever!";
    // console.log("Candles blown out!");
}

// Start detection when cake section shows

