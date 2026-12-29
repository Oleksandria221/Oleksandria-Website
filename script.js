
const districts = {
    center: {
        name: "Центр",
        coords: [48.669976, 33.117112],
        description: "Центральна частина міста Олександрія."
    },

    kirovo: {
        name: "Кірово",
        coords: [48.683494, 33.113924],
        description: "Кірово — місцевість Олександрії, пов'язана з історією міста."
    },

    bam: {
        name: "БАМ",
        coords: [48.656174, 33.129743],
        description: "Район БАМ у місті Олександрія."
    },

    tinda: {
        name: "Тинда",
        coords: [48.657709, 33.115664],
        description: "Місцевість Тинда."
    },

    peremoga: {
        name: "Перемога",
        coords: [48.663930, 33.063062],
        description: "Район Перемога."
    },

    rayon14: {
        name: "14-й район",
        coords: [48.683393, 33.094812],
        description: "Житловий район Олександрії."
    },

    rayon15: {
        name: "15-й район",
        coords: [48.668426, 33.093387],
        description: "Житловий район Олександрії."
    },

    school8: {
        name: "8-а школа",
        coords: [48.696493, 33.126187],
        description: "Місцевість біля 8-ї школи."
    }
};

const colors = [
    "#ff5252",
    "#4caf50",
    "#2196f3",
    "#ff9800",
    "#9c27b0",
    "#00bcd4",
    "#ffeb3b",
    "#e91e63"
];

const mapElement = document.getElementById("map");

let districtMap;
const markers = {};

if (mapElement && typeof L !== "undefined") {

    districtMap = L.map("map").setView(
        [48.669976, 33.117112],
        13
    );

    L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
        {
            attribution: "Tiles &copy; Esri",
            maxZoom: 19
        }
    ).addTo(districtMap);

    Object.entries(districts).forEach(([id, district], index) => {

        const marker = L.circleMarker(district.coords, {
            radius: 9,
            color: "#ffffff",
            weight: 2,
            fillColor: colors[index],
            fillOpacity: 1
        }).addTo(districtMap);

        marker.bindPopup(district.name);

        markers[id] = marker;
    });
}

function showDistrict(id) {

    const district = districts[id];

    if (!district) return;

    document.getElementById("district-info").innerHTML = `
        <h3>${district.name}</h3>
        <p>${district.description}</p>
    `;

    if (districtMap) {
        districtMap.setView(district.coords, 16);
        markers[id].openPopup();
    }
}
