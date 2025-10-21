const addressLat = 2;
const addressLong = 5;
const positionLat = 3;
const positionLong = 7;

function calculateDistance(addressLat, addressLong, positionLat, positionLong) {
  return Math.sqrt(
    (addressLat - positionLat) ** 2 + (addressLong - positionLong) ** 2
  );
}
