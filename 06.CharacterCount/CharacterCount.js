let textbox = document.querySelector('.text-input');
let count = document.querySelector('.number');
let wordCount = document.querySelector('.word-count');

let maxlimit = 250;
remainingCount = document.querySelector('.remaining-count');

textbox.addEventListener('input', function () {
  let text = textbox.value;
  let total = text.length;
  let words = textbox.value.trim();
  let total_words = words.split(/\s+/).length;

  let remaining = maxlimit - total;
  remainingCount.textContent = remaining;

  count.textContent = total;
  wordCount.textContent = total_words;

})

