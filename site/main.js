// On load, show one quote picked at random (PRD 5.1).
// Quotes go in with textContent, never as HTML.
import { quotes } from './quotes.js';
import { pickIndex } from './pick.js';

function show(quote) {
  document.getElementById('quote-text').textContent = quote.text;
  document.getElementById('quote-author').textContent = quote.author;
}

show(quotes[pickIndex(quotes.length)]);
