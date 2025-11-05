function getGeolocation() {
  const x = document.getElementById('geolocation');

  if (!navigator.geolocation) {
    x.textContent = 'Geolocation is not supported by this browser.';
    return;
  }

  navigator.geolocation.getCurrentPosition(showGeolocation, showError);
}

function showGeolocation(position) {
  const lat = position.coords.latitude.toFixed(6);
  const lon = position.coords.longitude.toFixed(6);
  document.getElementById('geolocation').innerHTML =
    `Latitude: ${lat}<br>Longitude: ${lon}`;
}

function showError(error) {
  const x = document.getElementById('geolocation');
  switch (error.code) {
    case error.PERMISSION_DENIED:
      x.textContent = 'User blocked the location request.';
      break;
    case error.POSITION_UNAVAILABLE:
      x.textContent = 'Location information unavailable.';
      break;
    case error.TIMEOUT:
      x.textContent = 'Location request timed out.';
      break;
    default:
      x.textContent = 'An unknown error occurred.';
      break;
  }
}