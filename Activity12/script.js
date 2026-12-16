
document.addEventListener("DOMContentLoaded", function () {

    /* ========================================
       1. INITIALIZE THE MAP
    ======================================== */

    const mapElement = document.getElementById("mymap");

    if (typeof L === "undefined" || !mapElement) {
        console.error("Leaflet or map container is missing.");
        return;
    }

    const map = L.map("mymap").setView(
        [8.367, 124.866],
        14
    );


    /* ========================================
       2. MAP TILE LAYER - ESRI
    ======================================== */

    L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
        {
            maxZoom: 19,
            attribution: "Tiles &copy; Esri"
        }
    ).addTo(map);


    /* ========================================
       3. PINNED LOCATIONS
    ======================================== */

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
       4. CUSTOM MARKER ICONS
    ======================================== */

    const markerIcons = {

        school: L.divIcon({
            className: "",
            html: '<div class="nbsc-marker"></div>',
            iconSize: [25, 25],
            iconAnchor: [12, 12],
            popupAnchor: [0, -12]
        }),

        restaurant: L.divIcon({
            className: "",
            html: '<div class="jollibee-marker"></div>',
            iconSize: [25, 25],
            iconAnchor: [12, 12],
            popupAnchor: [0, -12]
        }),

        church: L.divIcon({
            className: "",
            html: '<div class="church-marker"></div>',
            iconSize: [25, 25],
            iconAnchor: [12, 12],
            popupAnchor: [0, -12]
        }),

        bank: L.divIcon({
            className: "",
            html: '<div class="bank-marker"></div>',
            iconSize: [25, 25],
            iconAnchor: [12, 12],
            popupAnchor: [0, -12]
        }),

        government: L.divIcon({
            className: "",
            html: '<div class="gov-marker"></div>',
            iconSize: [25, 25],
            iconAnchor: [12, 12],
            popupAnchor: [0, -12]
        }),

        landmark: L.divIcon({
            className: "",
            html: '<div class="landmark-marker"></div>',
            iconSize: [25, 25],
            iconAnchor: [12, 12],
            popupAnchor: [0, -12]
        }),

        store: L.divIcon({
            className: "",
            html: '<div class="store-marker"></div>',
            iconSize: [25, 25],
            iconAnchor: [12, 12],
            popupAnchor: [0, -12]
        })

    };


    /* ========================================
       5. CREATE MAP MARKERS
    ======================================== */

    const markers = [];

    const locationDropdown =
        document.getElementById("locationDropdown");

    locations.forEach(function (location) {

        const selectedIcon =
            markerIcons[location.type] || markerIcons.school;

        const marker = L.marker(
            [location.lat, location.lng],
            {
                icon: selectedIcon
            }
        ).addTo(map);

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

        marker.bindPopup(popupContent);

        markers.push({
            marker: marker,
            location: location
        });

        if (locationDropdown) {

            const option = document.createElement("option");

            option.value = location.id;
            option.textContent = location.name;

            locationDropdown.appendChild(option);

        }

    });


    /* ========================================
       6. DISPLAY ALL LOCATIONS
    ======================================== */

    const locationBounds = L.latLngBounds(
        locations.map(function (location) {
            return [location.lat, location.lng];
        })
    );

    map.fitBounds(locationBounds, {
        padding: [60, 60],
        maxZoom: 15
    });


    /* ========================================
       7. FIND LOCATION FUNCTION
    ======================================== */

    function findLocation(locationId) {

        const selected = markers.find(function (item) {
            return item.location.id === locationId;
        });

        if (!selected) {
            return;
        }

        map.flyTo(
            [
                selected.location.lat,
                selected.location.lng
            ],
            selected.location.zoom,
            {
                animate: true,
                duration: 1.5
            }
        );

        selected.marker.openPopup();

    }


    /* ========================================
       8. LOCATION DROPDOWN
    ======================================== */

    if (locationDropdown) {

        locationDropdown.addEventListener("change", function () {

            if (this.value !== "") {
                findLocation(this.value);
            }

        });

    }


    /* ========================================
       9. SEARCH PINNED LOCATIONS
    ======================================== */

    const searchInput =
        document.getElementById("locationSearch");

    const searchResults =
        document.getElementById("searchResults");

    const clearSearch =
        document.getElementById("clearSearch");

    if (searchInput && searchResults) {

        searchInput.addEventListener("input", function () {

            const searchText =
                this.value.toLowerCase().trim();

            searchResults.innerHTML = "";

            if (searchText === "") {
                searchResults.style.display = "none";
                return;
            }

            const filteredLocations = markers.filter(function (item) {

                const name =
                    item.location.name.toLowerCase();

                const description =
                    item.location.description.toLowerCase();

                return name.includes(searchText) ||
                    description.includes(searchText);

            });

            if (filteredLocations.length === 0) {

                const noResult = document.createElement("div");

                noResult.className = "no-results";
                noResult.textContent = "No pinned location found.";

                searchResults.appendChild(noResult);

                searchResults.style.display = "block";

                return;
            }

            filteredLocations.forEach(function (item) {

                const result = document.createElement("div");

                result.className = "search-result-item";
                result.textContent = item.location.name;

                result.addEventListener("click", function () {

                    findLocation(item.location.id);

                    if (locationDropdown) {
                        locationDropdown.value = item.location.id;
                    }

                    searchInput.value = item.location.name;

                    searchResults.style.display = "none";

                });

                searchResults.appendChild(result);

            });

            searchResults.style.display = "block";

        });


        /* ========================================
           10. CLEAR SEARCH
        ======================================== */

        if (clearSearch) {

            clearSearch.addEventListener("click", function () {

                searchInput.value = "";

                searchResults.style.display = "none";
                searchResults.innerHTML = "";

                searchInput.focus();

            });

        }


        /* ========================================
           11. HIDE SEARCH RESULTS
        ======================================== */

        document.addEventListener("click", function (event) {

            if (!event.target.closest(".search-container")) {
                searchResults.style.display = "none";
            }

        });

    }


    /* ========================================
       12. ZOOM OUT BUTTON
    ======================================== */

    const zoomOutBtn =
        document.getElementById("zoomOutBtn");

    if (zoomOutBtn) {

        zoomOutBtn.addEventListener("click", function () {
            map.zoomOut();
        });

    }


    /* ========================================
       13. SHOW ALL LOCATIONS BUTTON
    ======================================== */

    const showAllBtn =
        document.getElementById("showAllBtn");

    if (showAllBtn) {

        showAllBtn.addEventListener("click", function () {

            map.fitBounds(locationBounds, {
                padding: [60, 60],
                maxZoom: 15
            });

            if (locationDropdown) {
                locationDropdown.value = "";
            }

            if (searchInput) {
                searchInput.value = "";
            }

            if (searchResults) {
                searchResults.innerHTML = "";
                searchResults.style.display = "none";
            }

        });

    }


    /* ========================================
       14. RESPONSIVE MAP
    ======================================== */

    function refreshMap() {
        map.invalidateSize();
    }

    window.addEventListener("load", refreshMap);
    window.addEventListener("resize", refreshMap);

    setTimeout(refreshMap, 500);
    setTimeout(refreshMap, 1500);

    console.log("Leaflet map successfully initialized!");

});
