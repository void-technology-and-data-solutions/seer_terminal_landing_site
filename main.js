'use strict';

var REQUEST_URL = 'https://app.seerterminal.com/request-access';
var button = document.getElementById('request');

if (!button) {
  throw new Error('request button is missing');
}
if (button.getAttribute('href') !== REQUEST_URL) {
  throw new Error('request button target is wrong');
}

button.addEventListener('click', function (event) {
  event.preventDefault();
  window.location.assign(REQUEST_URL);
});
