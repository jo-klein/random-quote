// On load, show one quote picked at random (PRD 5.1). "Another quote" shows a
// different one, never the one just shown (PRD 5.2).
// Quotes go in with textContent, never as HTML.
import { quotes } from './quotes.js';
import { pickIndex, pickOther } from './pick.js';

let current;

function show(index) {
  current = index;
  document.getElementById('quote-text').textContent = quotes[index].text;
  document.getElementById('quote-author').textContent = quotes[index].author;
}

show(pickIndex(quotes.length));

document.getElementById('another').addEventListener('click', () => {
  show(pickOther(quotes.length, current));
});
