let map;
let farmMarker;

// Initialize Google Map
function initMap() {

    const farmLocation = {
        lat: 21.1458,
        lng: 79.0882
    };

    map = new google.maps.Map(
        document.getElementById("map"),
        {
            center: farmLocation,
            zoom: 18,

            mapTypeId: "satellite",

            tilt: 0,

            mapTypeControl: true,
            streetViewControl: false,
            fullscreenControl: true,
            zoomControl: true
        }
    );

    farmMarker = new google.maps.Marker({
        position: farmLocation,
        map: map,
        title: "Farm Location"
    });
}


// Show farm using latitude and longitude
function showFarmMap() {

    const lat = parseFloat(
        document.getElementById("latitude").value
    );

    const lng = parseFloat(
        document.getElementById("longitude").value
    );

    if (
        !Number.isFinite(lat) ||
        !Number.isFinite(lng) ||
        lat < -90 || lat > 90 ||
        lng < -180 || lng > 180
    ) {
        alert("Please enter valid coordinates.");
        return;
    }

    const location = {
        lat: lat,
        lng: lng
    };

    map.setCenter(location);
    map.setZoom(18);

    farmMarker.setPosition(location);
}


// Get current device location
function getMyLocation() {

    if (!navigator.geolocation) {
        alert("Location is not supported by this browser.");
        return;
    }

    navigator.geolocation.getCurrentPosition(

        function(position) {

            const lat = position.coords.latitude;
            const lng = position.coords.longitude;

            document.getElementById("latitude").value = lat;
            document.getElementById("longitude").value = lng;

            showFarmMap();

        },

        function() {
            alert("Unable to access location. Check location permission.");
        }

    );
}
