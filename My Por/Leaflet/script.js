/* ========================================
   1. INITIALIZE THE MAP
======================================== */

// Create the Leaflet map
if (typeof L === "undefined" || !document.getElementById("mymap")) {
    console.warn("Leaflet or #mymap is not ready on this page.");
}
const map = L.map("mymap");

// Set OpenStreetMap as the tile layer
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);


/* ========================================
   2. PINNED LOCATIONS
======================================== */

// Store all locations in an array
const locations = [

    {
        id: "1",
        name: "Northern Bukidnon State College",
        description: "Educational institution in Manolo Fortich, Bukidnon.",
        lat: 8.3601644,
        lng: 124.8683384,
        zoom: 18,
        type: "school"
    },

    {
            id: "2",
            name: "Jollibee Manolo Fortich",
            description: "Jollibee branch in Manolo Fortich, Bukidnon.",
            lat: 8.3674375,
            lng: 124.8654375,
            zoom: 18,
            type: "restaurant"
        },

        {
            id: "3",
            name: "Our Lady of Immaculate Conception Parish Church",
            description: "Roman Catholic church in Manolo Fortich, Bukidnon.",
            lat: 8.368593888447721,
            lng: 124.86579096119075,
            zoom: 18,
            type: "church"
        },

        {
            id: "4",
            name: "LANDBANK Manolo Fortich",
            description: "LANDBANK branch at Heritage Compound, Tankulan, Manolo Fortich, Bukidnon.",
            lat: 8.3717,
            lng: 124.8564,
            zoom: 18,
            type: "bank"
        },

        {
            id: "5",
            name: "Manolo Fortich Municipal Police Station",
            description: "Municipal police station along Sayre Highway, Manolo Fortich, Bukidnon.",
            lat: 8.36954,
            lng: 124.86806,
            zoom: 18,
            type: "government"
        },

        {
            id: "6",
            name: "Manolo Fortich Municipal Gymnasium",
            description: "Public municipal gymnasium in Manolo Fortich, Bukidnon.",
            lat: 8.36842,
            lng: 124.86674,
            zoom: 18,
            type: "landmark"
        },

        {
            id: "7",
            name: "Manolo Fortich Fire Station (BFP)",
            description: "Bureau of Fire Protection station in Manolo Fortich, Bukidnon.",
            lat: 8.3688,
            lng: 124.8675,
            zoom: 18,
            type: "government"
        },

        {
            id: "8",
            name: "Manolo Fortich Central Elementary School",
            description: "Public elementary school in Barangay Tankulan, Manolo Fortich, Bukidnon.",
            lat: 8.368174,
            lng: 124.864371,
            zoom: 18,
            type: "school"
        },

        {
            id: "9",
            name: "7-Eleven Manolo Centro",
            description: "Convenience store along Sayre Highway, Tankulan, Manolo Fortich, Bukidnon.",
            lat: 8.36879,
            lng: 124.86477,
            zoom: 18,
            type: "store"
        },

        {
            id: "10",
            name: "RM C Petrol",
            description: "Gas station along Sayre Highway, Manolo Fortich, Bukidnon. Our house is located nearby.",
            lat: 8.3710,
            lng: 124.8645,
            zoom: 18,
            type: "gas"
        }


];


/* ========================================
   3. CUSTOM MARKER ICONS
======================================== */

// NBSC marker icon
const nbscIcon = L.divIcon({

    className: "",
    html: '<div class="nbsc-marker"></div>',
    iconSize: [25, 25],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]

});

// Jollibee marker icon
const jollibeeIcon = L.divIcon({

    className: "",
    html: '<div class="jollibee-marker"></div>',
    iconSize: [25, 25],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]

});

//Church marker icon
const churchIcon = L.divIcon({

    className: "",
    html: '<div class="church-marker"></div>',
    iconSize: [25, 25],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]

});

const bankIcon = L.divIcon({
    className: "",
    html: '<div class="bank-marker"></div>',
    iconSize: [25, 25],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]
});

const govIcon = L.divIcon({
    className: "",
    html: '<div class="gov-marker"></div>',
    iconSize: [25, 25],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]
});

const landmarkIcon = L.divIcon({
    className: "",
    html: '<div class="landmark-marker"></div>',
    iconSize: [25, 25],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]
});

const storeIcon = L.divIcon({
    className: "",
    html: '<div class="store-marker"></div>',
    iconSize: [25, 25],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]
});


/* ========================================
   4. CREATE MAP MARKERS
======================================== */

// Store marker references
const markers = [];

// Get the dropdown element
const locationDropdown =
    document.getElementById("locationDropdown");

// Create a marker for every location
locations.forEach(function (location) {

    // Select the appropriate marker icon
    let selectedIcon;

    if (location.type === "school") {
        selectedIcon = nbscIcon;
    } else if (location.type === "restaurant") {
        selectedIcon = jollibeeIcon;
    } else if (location.type === "church") {
        selectedIcon = churchIcon;
    } else if (location.type === "bank") {
        selectedIcon = bankIcon;
    } else if (location.type === "government") {
        selectedIcon = govIcon;
    } else if (location.type === "landmark") {
        selectedIcon = landmarkIcon;
    } else if (location.type === "store") {
        selectedIcon = storeIcon;
    } else {
        selectedIcon = nbscIcon;
    }
    // Create marker
    const marker = L.marker(
        [location.lat, location.lng],
        {
            icon: selectedIcon
        }
    ).addTo(map);

    // Create popup content
    const popupContent = `
        <div>
            <div class="popup-title">
                ${location.name}
            </div>

            <p>${location.description}</p>

            <small>
                Latitude: ${location.lat}<br>
                Longitude: ${location.lng}
            </small>
        </div>
    `;

    // Attach popup to marker
    marker.bindPopup(popupContent);

    // Save marker and location information
    markers.push({
        marker: marker,
        location: location
    });

    // Add location to dropdown
    const option = document.createElement("option");

    option.value = location.id;
    option.textContent = location.name;

    locationDropdown.appendChild(option);

});


/* ========================================
   5. DISPLAY ALL LOCATIONS
======================================== */

// Get all marker coordinates
const locationBounds = L.latLngBounds(
    locations.map(function (location) {
        return [location.lat, location.lng];
    })
);

// Automatically adjust map to show all markers
map.fitBounds(locationBounds, {
    padding: [60, 60],
    maxZoom: 15
});


/* ========================================
   6. FUNCTION TO FIND A LOCATION
======================================== */

function findLocation(locationId) {

    // Find selected location
    const selected = markers.find(function (item) {
        return item.location.id === locationId;
    });

    // Stop if location does not exist
    if (!selected) {
        return;
    }

    // Get selected location coordinates
    const lat = selected.location.lat;
    const lng = selected.location.lng;
    const zoom = selected.location.zoom;

    // Move map to the selected location
    map.flyTo(
        [lat, lng],
        zoom,
        {
            animate: true,
            duration: 1.5
        }
    );

    // Open the selected marker popup
    selected.marker.openPopup();

}


/* ========================================
   7. LOCATION DROPDOWN
======================================== */

// Detect dropdown selection
locationDropdown.addEventListener("change", function () {

    const locationId = this.value;

    // Find and display selected location
    if (locationId !== "") {
        findLocation(locationId);
    }

});


/* ========================================
   8. SEARCH PINNED LOCATIONS
======================================== */

// Get search elements
const searchInput =
    document.getElementById("locationSearch");

const searchResults =
    document.getElementById("searchResults");

const clearSearch =
    document.getElementById("clearSearch");


// Search when the user types
searchInput.addEventListener("input", function () {

    // Get search keyword
    const searchText = this.value.toLowerCase().trim();

    // Clear previous results
    searchResults.innerHTML = "";

    // Hide results if input is empty
    if (searchText === "") {
        searchResults.style.display = "none";
        return;
    }

    // Search location names and descriptions
    const filteredLocations = markers.filter(function (item) {

        const name =
            item.location.name.toLowerCase();

        const description =
            item.location.description.toLowerCase();

        return (
            name.includes(searchText) ||
            description.includes(searchText)
        );

    });


    // Display message if no location is found
    if (filteredLocations.length === 0) {

        const noResult = document.createElement("div");

        noResult.className = "no-results";
        noResult.textContent = "No pinned location found.";

        searchResults.appendChild(noResult);

        searchResults.style.display = "block";

        return;
    }


    // Display matching locations
    filteredLocations.forEach(function (item) {

        const result = document.createElement("div");

        result.className = "search-result-item";
        result.textContent = item.location.name;

        // Select a search result
        result.addEventListener("click", function () {

            // Zoom to selected location
            findLocation(item.location.id);

            // Update dropdown selection
            locationDropdown.value = item.location.id;

            // Display selected location in search bar
            searchInput.value = item.location.name;

            // Hide search results
            searchResults.style.display = "none";

        });

        searchResults.appendChild(result);

    });

    // Show search results
    searchResults.style.display = "block";

});


/* ========================================
   9. CLEAR SEARCH
======================================== */

clearSearch.addEventListener("click", function () {

    // Clear search field
    searchInput.value = "";

    // Hide search results
    searchResults.style.display = "none";

    // Remove previous search results
    searchResults.innerHTML = "";

    // Return focus to search field
    searchInput.focus();

});


/* ========================================
   10. HIDE SEARCH RESULTS
======================================== */

// Hide results when clicking outside search area
document.addEventListener("click", function (event) {

    if (!event.target.closest(".search-container")) {

        searchResults.style.display = "none";

    }

});


/* ========================================
   11. ZOOM OUT BUTTON
======================================== */

const zoomOutBtn =
    document.getElementById("zoomOutBtn");

zoomOutBtn.addEventListener("click", function () {

    // Zoom out one level
    map.zoomOut();

});


/* ========================================
   12. SHOW ALL LOCATIONS BUTTON
======================================== */

const showAllBtn =
    document.getElementById("showAllBtn");

showAllBtn.addEventListener("click", function () {

    // Display all pinned locations
    map.fitBounds(locationBounds, {
        padding: [60, 60],
        maxZoom: 15
    });

    // Reset dropdown
    locationDropdown.value = "";

    // Clear search
    searchInput.value = "";
    searchResults.innerHTML = "";
    searchResults.style.display = "none";

});


/* ========================================
   13. RESPONSIVE MAP
======================================== */

// Refresh map dimensions after page loads
window.addEventListener("load", function () {

    map.invalidateSize();

});

// Refresh map dimensions when window resizes
window.addEventListener("resize", function () {

    map.invalidateSize();

});