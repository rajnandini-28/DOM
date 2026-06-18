const input = document.querySelector(".inputText");
const btn = document.querySelector(".translateBtn");
const output = document.querySelector(".output");
const fromLang = document.querySelector(".fromLang");
const toLang = document.querySelector(".toLang");

btn.addEventListener("click", translateText);

async function translateText() {
    const text = input.value.trim();

    if (text === "") {
        output.innerText = " Please enter text!";
        return;
    }

    if (fromLang.value === toLang.value) {
        output.innerText = " Choose different languages!";
        return;
    }

    output.innerText = " Translating...";

    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${fromLang.value}|${toLang.value}`;

    try {
        const res = await fetch(url);
        const data = await res.json();

        output.innerText = data.responseData.translatedText;
    } catch (error) {
        output.innerText = " Error translating text!";
    }
}
