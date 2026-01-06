// Comprehensive India data
const statesData = {
    "Andhra Pradesh": { capital: "Amaravati", districts: 26, aqi: 128, industries: 3200, vehicles: 82000, lat: 15.9129, lng: 79.7400 },
    "Arunachal Pradesh": { capital: "Itanagar", districts: 25, aqi: 45, industries: 120, vehicles: 8500, lat: 28.2180, lng: 94.7278 },
    "Assam": { capital: "Dispur", districts: 33, aqi: 95, industries: 1800, vehicles: 45000, lat: 26.2006, lng: 92.9376 },
    "Bihar": { capital: "Patna", districts: 38, aqi: 205, industries: 2100, vehicles: 68000, lat: 25.0961, lng: 85.3131 },
    "Chhattisgarh": { capital: "Raipur", districts: 28, aqi: 142, industries: 2400, vehicles: 52000, lat: 21.2787, lng: 81.8661 },
    "Goa": { capital: "Panaji", districts: 2, aqi: 68, industries: 450, vehicles: 18000, lat: 15.2993, lng: 74.1240 },
    "Gujarat": { capital: "Gandhinagar", districts: 33, aqi: 178, industries: 8500, vehicles: 125000, lat: 22.2587, lng: 71.1924 },
    "Haryana": { capital: "Chandigarh", districts: 22, aqi: 198, industries: 3800, vehicles: 95000, lat: 29.0588, lng: 76.0856 },
    "Himachal Pradesh": { capital: "Shimla", districts: 12, aqi: 52, industries: 680, vehicles: 22000, lat: 31.1048, lng: 77.1734 },
    "Jharkhand": { capital: "Ranchi", districts: 24, aqi: 168, industries: 2200, vehicles: 48000, lat: 23.6102, lng: 85.2799 },
    "Karnataka": { capital: "Bengaluru", districts: 31, aqi: 118, industries: 7200, vehicles: 185000, lat: 15.3173, lng: 75.7139 },
    "Kerala": { capital: "Thiruvananthapuram", districts: 14, aqi: 82, industries: 2100, vehicles: 72000, lat: 10.8505, lng: 76.2711 },
    "Madhya Pradesh": { capital: "Bhopal", districts: 52, aqi: 158, industries: 4200, vehicles: 88000, lat: 22.9734, lng: 78.6569 },
    "Maharashtra": { capital: "Mumbai", districts: 36, aqi: 168, industries: 12500, vehicles: 285000, lat: 19.7515, lng: 75.7139 },
    "Manipur": { capital: "Imphal", districts: 16, aqi: 58, industries: 180, vehicles: 12000, lat: 24.6637, lng: 93.9063 },
    "Meghalaya": { capital: "Shillong", districts: 11, aqi: 42, industries: 150, vehicles: 9500, lat: 25.4670, lng: 91.3662 },
    "Mizoram": { capital: "Aizawl", districts: 11, aqi: 38, industries: 95, vehicles: 7200, lat: 23.1645, lng: 92.9376 },
    "Nagaland": { capital: "Kohima", districts: 12, aqi: 48, industries: 110, vehicles: 8800, lat: 26.1584, lng: 94.5624 },
    "Odisha": { capital: "Bhubaneswar", districts: 30, aqi: 132, industries: 2800, vehicles: 65000, lat: 20.9517, lng: 85.0985 },
    "Punjab": { capital: "Chandigarh", districts: 23, aqi: 215, industries: 3500, vehicles: 92000, lat: 31.1471, lng: 75.3412 },
    "Rajasthan": { capital: "Jaipur", districts: 33, aqi: 165, industries: 4100, vehicles: 105000, lat: 27.0238, lng: 74.2179 },
    "Sikkim": { capital: "Gangtok", districts: 4, aqi: 35, industries: 85, vehicles: 5500, lat: 27.5330, lng: 88.5122 },
    "Tamil Nadu": { capital: "Chennai", districts: 38, aqi: 142, industries: 8200, vehicles: 165000, lat: 11.1271, lng: 78.6569 },
    "Telangana": { capital: "Hyderabad", districts: 33, aqi: 135, industries: 5200, vehicles: 125000, lat: 18.1124, lng: 79.0193 },
    "Tripura": { capital: "Agartala", districts: 8, aqi: 72, industries: 220, vehicles: 14000, lat: 23.9408, lng: 91.9882 },
    "Uttar Pradesh": { capital: "Lucknow", districts: 75, aqi: 188, industries: 9500, vehicles: 225000, lat: 26.8467, lng: 80.9462 },
    "Uttarakhand": { capital: "Dehradun", districts: 13, aqi: 98, industries: 1200, vehicles: 38000, lat: 30.0668, lng: 79.0193 },
    "West Bengal": { capital: "Kolkata", districts: 23, aqi: 195, industries: 5800, vehicles: 145000, lat: 22.9868, lng: 87.8550 },
    "Delhi": { capital: "New Delhi", districts: 11, aqi: 312, industries: 2800, vehicles: 165000, lat: 28.7041, lng: 77.1025 },
    "Jammu and Kashmir": { capital: "Srinagar", districts: 20, aqi: 88, industries: 950, vehicles: 32000, lat: 33.7782, lng: 76.5762 },
    "Ladakh": { capital: "Leh", districts: 2, aqi: 28, industries: 45, vehicles: 4200, lat: 34.1526, lng: 77.5771 },
    "Puducherry": { capital: "Puducherry", districts: 4, aqi: 92, industries: 380, vehicles: 18500, lat: 11.9416, lng: 79.8083 }
};

let map, charts = {}, mapLayerGroup;
let isLive = true, liveInterval = null;
let vehicles = [
    { time: '12:45', id: 'DL3CAF5678', type: 'Truck', from: 'Haryana', to: 'Delhi', toll: 'NH-48 Kundli', impact: 'High' },
    { time: '12:43', id: 'MH12DE8765', type: 'Bus', from: 'Gujarat', to: 'Maharashtra', toll: 'NH-48 Manor', impact: 'Medium' },
    { time: '12:41', id: 'TN09AB1234', type: 'Car', from: 'Karnataka', to: 'Tamil Nadu', toll: 'NH-44 Hosur', impact: 'Low' },
    { time: '12:39', id: 'UP32GH4321', type: 'Truck', from: 'UP', to: 'Bihar', toll: 'NH-28 Gorakhpur', impact: 'High' },
    { time: '12:37', id: 'KA05XY9876', type: 'Car', from: 'Kerala', to: 'Karnataka', toll: 'NH-66 Mangalore', impact: 'Low' },
    { time: '12:35', id: 'GJ01CD2468', type: 'Truck', from: 'Rajasthan', to: 'Gujarat', toll: 'NH-27 Palanpur', impact: 'High' },
];

const tollGates = ['NH-110', 'NH-64', 'NH-134', 'NH-123', 'NH-60', 'NH-40', 'NH-113', 'NH-48 Kundli', 'NH-48 Manor', 'NH-44 Hosur', 'NH-28 Gorakhpur', 'NH-66 Mangalore', 'NH-27 Palanpur'];
let districtAQIsByState = {};

function getAQIColor(aqi) {
    if (aqi <= 50) return { color: '#00e400', text: 'Good', bg: 'bg-good' };
    if (aqi <= 100) return { color: '#ffff00', text: 'Moderate', bg: 'bg-moderate' };
    if (aqi <= 150) return { color: '#ff7e00', text: 'Unhealthy for Sensitive', bg: 'bg-unhealthy' };
    if (aqi <= 200) return { color: '#ff0000', text: 'Unhealthy', bg: 'bg-hazardous' };
    if (aqi <= 300) return { color: '#8f3f97', text: 'Very Unhealthy', bg: 'bg-hazardous' };
    return { color: '#7e0023', text: 'Hazardous', bg: 'bg-hazardous' };
}

function safeSetText(id, text) {
    try {
        const el = document.getElementById(id);
        if (el) el.textContent = text;
    } catch (err) {
        console.warn('safeSetText failed for', id, err);
    }
}

function initializeDashboard() {
    console.log('initializeDashboard: starting');
    const avgAQI = Math.floor(Object.values(statesData).reduce((sum, s) => sum + s.aqi, 0) / Object.keys(statesData).length);
    const totalInd = Object.values(statesData).reduce((sum, s) => sum + s.industries, 0);
    const totalVeh = Object.values(statesData).reduce((sum, s) => sum + s.vehicles, 0);
    const critical = Object.values(statesData).filter(s => s.aqi > 200).length;
    const tomorrow = avgAQI + 12;

    safeSetText('nationalAQI', avgAQI);
    safeSetText('totalIndustries', totalInd.toLocaleString());
    safeSetText('totalVehicles', totalVeh.toLocaleString());
    safeSetText('criticalZones', critical);
    safeSetText('tomorrowAQI', tomorrow);
    safeSetText('monthlyTrend', '+12%');

    const severeStates = Object.entries(statesData).filter(([k, v]) => v.aqi > 200);

    if (severeStates.length > 0) {
        safeSetText('alertText', `${severeStates.length} states have hazardous AQI levels (>200): ${severeStates.map(([k]) => k).join(', ')}. Residents advised to minimize outdoor activities.`);
    } else {
        safeSetText('alertText', 'No critical alerts. Air quality within acceptable ranges nationwide.');
    }

    renderStateTable();
    renderVehicleTracking();
    initializeMap();
    createCharts();
    createCalendar();

    const lp = document.querySelector('.live-pulse');
    if (lp) lp.addEventListener('click', toggleLive);

    startLiveUpdates();
}

function renderStateTable() {
    try {
        const tbody = document.getElementById('stateTableBody');
        if (!tbody) return;
        tbody.innerHTML = Object.entries(statesData).map(([state, data]) => {
            const trend = data.aqi > 150 ? '📈 Rising' : '📉 Falling';
            const trendClass = data.aqi > 150 ? 'trend-up' : 'trend-down';
            const status = getAQIColor(data.aqi);
            return `
                <tr>
                    <td><strong>${state}</strong></td>
                    <td style="color: ${status.color}"><strong>${data.aqi}</strong></td>
                    <td>${data.districts}</td>
                    <td>${data.aqi}</td>
                    <td>${data.industries.toLocaleString()}</td>
                    <td>${data.vehicles.toLocaleString()}</td>
                    <td>${data.aqi + Math.floor(Math.random() * 20) - 10}</td>
                    <td class="${trendClass}">${trend}</td>
                </tr>
            `;
        }).join('');
    } catch (err) {
        console.error('renderStateTable error', err);
    }
}

function renderVehicleTracking() {
    try {
        const tbody = document.getElementById('vehicleTableBody');
        if (!tbody) return;
        const now = new Date();
        tbody.innerHTML = vehicles.map((v, idx) => {
            const displayTime = formatTime(new Date(now.getTime() - (idx * 60 * 1000)));
            const impactColor = v.impact === 'High' ? '#ff4444' : v.impact === 'Medium' ? '#ff7e00' : '#00ff88';
            return `
                <tr>
                    <td>${displayTime}</td>
                    <td><strong>${escapeHtml(v.id)}</strong></td>
                    <td>${escapeHtml(v.type)}</td>
                    <td>${escapeHtml(v.from)}</td>
                    <td><strong>${escapeHtml(v.to)}</strong></td>
                    <td>${escapeHtml(v.toll)}</td>
                    <td style="color: ${impactColor}"><strong>${escapeHtml(v.impact)}</strong></td>
                </tr>
            `;
        }).join('');
    } catch (err) {
        console.error('renderVehicleTracking error', err);
    }
}

function formatTime(d) {
    try {
        if (!(d instanceof Date)) d = new Date(d);
        let hours = d.getHours();
        const minutes = d.getMinutes();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12;
        const mins = minutes < 10 ? '0' + minutes : minutes;
        return hours + ':' + mins + ' ' + ampm;
    } catch (err) {
        return '';
    }
}

function escapeHtml(str) {
    if (typeof str !== 'string') return str;
    return str.replace(/[&<>"'`]/g, function (s) {
        return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;', '`': '&#96;' })[s];
    });
}

function initializeMap() {
    console.log('initializeMap: creating map');
    map = L.map('map').setView([22.5937, 78.9629], 5);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap'
    }).addTo(map);

    mapLayerGroup = L.layerGroup().addTo(map);
    updateMap();

    try {
        startLiveUpdates();
    } catch (err) {
        console.warn('Failed to start live updates', err);
    }
}

function startLiveUpdates() {
    if (liveInterval) return;
    isLive = true;
    liveInterval = setInterval(() => {
        try {
            simulateLiveUpdate();
        } catch (err) {
            console.error('Live update error:', err);
        }
    }, 5000);
}

function stopLiveUpdates() {
    isLive = false;
    if (liveInterval) {
        clearInterval(liveInterval);
        liveInterval = null;
    }
}

function toggleLive() {
    isLive = !isLive;
    const pulse = document.querySelector('.live-pulse');
    if (!pulse) return;
    if (isLive) {
        pulse.style.boxShadow = '0 0 20px #00ff88';
        startLiveUpdates();
    } else {
        pulse.style.boxShadow = 'none';
        stopLiveUpdates();
    }
}

function createCharts() {
    console.log('createCharts: building charts');
    const dailyData = [142, 155, 168, 175, 182, 178, 165];
    const weeklyData = [152, 168, 185, 195];
    const monthlyData = [145, 152, 168, 175, 188, 195, 202, 198, 185, 172, 165, 158];

    charts.daily = new Chart(document.getElementById('dailyChart').getContext('2d'), {
        type: 'line',
        data: {
            labels: ['Today', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'],
            datasets: [{
                label: 'Predicted AQI',
                data: dailyData,
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.2)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { labels: { color: '#fff' } } },
            scales: {
                y: { ticks: { color: '#fff' }, grid: { color: 'rgba(255,255,255,0.1)' } },
                x: { ticks: { color: '#fff' }, grid: { color: 'rgba(255,255,255,0.1)' } }
            }
        }
    });

    charts.weekly = new Chart(document.getElementById('weeklyChart').getContext('2d'), {
        type: 'bar',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            datasets: [{
                label: 'Average AQI',
                data: weeklyData,
                backgroundColor: ['#00e400', '#ffff00', '#ff7e00', '#ff0000']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { labels: { color: '#fff' } } },
            scales: {
                y: { ticks: { color: '#fff' }, grid: { color: 'rgba(255,255,255,0.1)' } },
                x: { ticks: { color: '#fff' }, grid: { color: 'rgba(255,255,255,0.1)' } }
            }
        }
    });

    charts.monthly = new Chart(document.getElementById('monthlyChart').getContext('2d'), {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Monthly AQI',
                data: monthlyData,
                borderColor: '#764ba2',
                backgroundColor: 'rgba(118, 75, 162, 0.2)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { labels: { color: '#fff' } } },
            scales: {
                y: { ticks: { color: '#fff' }, grid: { color: 'rgba(255,255,255,0.1)' } },
                x: { ticks: { color: '#fff' }, grid: { color: 'rgba(255,255,255,0.1)' } }
            }
        }
    });
}

function createCalendar() {
    const grid = document.getElementById('calendarGrid');
    let html = '';
    for (let i = 1; i <= 30; i++) {
        const aqi = Math.floor(Math.random() * 100) + 100;
        const status = getAQIColor(aqi);
        html += `
            <div class="calendar-day">
                <div class="calendar-date">Day ${i}</div>
                <div class="calendar-aqi" style="color: ${status.color}">${aqi}</div>
            </div>
        `;
    }
    grid.innerHTML = html;
}

function simulateLiveUpdate() {
    try {
        const keys = Object.keys(statesData);
        keys.forEach(key => {
            const change = Math.floor(Math.random() * 7) - 3;
            const tentative = statesData[key].aqi + change;
            const maxDelta = Math.max(1, Math.round(statesData[key].aqi * 0.10));
            const delta = Math.max(-maxDelta, Math.min(maxDelta, tentative - statesData[key].aqi));
            statesData[key].aqi = Math.max(1, Math.min(500, Math.round(statesData[key].aqi + delta)));
        });

        const avgAQI = Math.floor(Object.values(statesData).reduce((sum, s) => sum + s.aqi, 0) / Object.keys(statesData).length);
        const critical = Object.values(statesData).filter(s => s.aqi > 200).length;
        const natEl = document.getElementById('nationalAQI');
        const critEl = document.getElementById('criticalZones');
        if (natEl) natEl.textContent = avgAQI;
        if (critEl) critEl.textContent = critical;

        renderStateTable();
        updateMap();

        const sampleStates = Object.keys(statesData);
        const id = 'ID' + Math.floor(Math.random() * 900000 + 100000);
        const fromIdx = Math.floor(Math.random() * sampleStates.length);
        let toIdx = Math.floor(Math.random() * sampleStates.length);
        while (toIdx === fromIdx) toIdx = Math.floor(Math.random() * sampleStates.length);
        const newVeh = {
            time: new Date().toLocaleTimeString(),
            id,
            type: ['Truck', 'Bus', 'Car', 'Van'][Math.floor(Math.random() * 4)],
            from: sampleStates[fromIdx],
            to: sampleStates[toIdx],
            toll: tollGates[Math.floor(Math.random() * tollGates.length)],
            impact: ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)]
        };
        vehicles.unshift(newVeh);
        if (vehicles.length > 200) vehicles.pop();
        renderVehicleTracking();
    } catch (err) {
        console.error('simulateLiveUpdate error', err);
    }
}

function updateMap() {
    const region = document.getElementById('regionFilter').value;
    const layer = document.getElementById('layerFilter').value;
    if (mapLayerGroup) mapLayerGroup.clearLayers();

    const regionGroups = {
        north: ['Punjab','Haryana','Uttar Pradesh','Delhi','Himachal Pradesh','Jammu and Kashmir','Uttarakhand'],
        south: ['Tamil Nadu','Kerala','Karnataka','Andhra Pradesh','Telangana','Puducherry'],
        east: ['West Bengal','Odisha','Bihar','Jharkhand'],
        west: ['Gujarat','Rajasthan','Maharashtra','Goa'],
        central: ['Madhya Pradesh','Chhattisgarh'],
        northeast: ['Assam','Arunachal Pradesh','Meghalaya','Manipur','Mizoram','Nagaland','Tripura','Sikkim']
    };

    Object.entries(statesData).forEach(([state, data]) => {
        if (region !== 'all') {
            const arr = regionGroups[region] || [];
            if (!arr.includes(state)) return;
        }

        const status = getAQIColor(data.aqi);
        const radiusBase = layer === 'cities' ? 30000 : layer === 'districts' ? 50000 : 15000;
        const circle = L.circle([data.lat, data.lng], {
            color: status.color,
            fillColor: status.color,
            fillOpacity: 0.5,
            radius: radiusBase + (data.aqi * 200)
        });

        circle.bindPopup(`<div style="color: #000;"><h3>${state}</h3><p>AQI: ${data.aqi} (${status.text})</p><p>Industries: ${data.industries.toLocaleString()}</p></div>`);
        mapLayerGroup.addLayer(circle);
    });
}

function setupNavigation() {
    const navButtons = document.querySelectorAll('.nav button');
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            navButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            document.querySelectorAll('.main-section').forEach(section => {
                section.classList.remove('active');
            });
            
            const tabName = this.getAttribute('data-tab');
            const section = document.getElementById(tabName + 'Section');
            if (section) {
                section.classList.add('active');
            }
        });
    });
}

function createAnalyticsCharts() {
    const industryCtx = document.getElementById('industryChart').getContext('2d');
    new Chart(industryCtx, {
        type: 'doughnut',
        data: {
            labels: ['Manufacturing', 'Mining', 'Power Plants', 'Chemical', 'Textile', 'Other'],
            datasets: [{
                data: [35, 25, 20, 10, 5, 5],
                backgroundColor: ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#00c9ff', '#92fe9d']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { labels: { color: '#fff' }, position: 'bottom' } }
        }
    });

    const vehicleCtx = document.getElementById('vehicleTypeChart').getContext('2d');
    new Chart(vehicleCtx, {
        type: 'bar',
        data: {
            labels: ['Cars', 'Trucks', 'Buses', 'Bikes', '2-Wheelers'],
            datasets: [{
                label: 'Daily Count',
                data: [45000, 28000, 12000, 35000, 58000],
                backgroundColor: '#667eea'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { labels: { color: '#fff' } } },
            scales: {
                y: { ticks: { color: '#fff' }, grid: { color: 'rgba(255,255,255,0.1)' } },
                x: { ticks: { color: '#fff' }, grid: { color: 'rgba(255,255,255,0.1)' } }
            }
        }
    });

    const topPolluted = [
        { rank: 1, region: 'Delhi NCR', state: 'Delhi', aqi: 312, avg: 298, contributors: 'Vehicles, Industries' },
        { rank: 2, region: 'Ghaziabad', state: 'UP', aqi: 285, avg: 275, contributors: 'Industries, Traffic' },
        { rank: 3, region: 'Noida', state: 'UP', aqi: 268, avg: 255, contributors: 'Construction, Vehicles' },
        { rank: 4, region: 'Faridabad', state: 'Haryana', aqi: 245, avg: 238, contributors: 'Industries' },
        { rank: 5, region: 'Patna', state: 'Bihar', aqi: 225, avg: 215, contributors: 'Vehicles, Waste Burning' },
        { rank: 6, region: 'Kanpur', state: 'UP', aqi: 218, avg: 205, contributors: 'Leather Industries' },
        { rank: 7, region: 'Lucknow', state: 'UP', aqi: 205, avg: 198, contributors: 'Traffic, Construction' },
        { rank: 8, region: 'Kolkata', state: 'WB', aqi: 198, avg: 188, contributors: 'Industries, Vehicles' },
        { rank: 9, region: 'Meerut', state: 'UP', aqi: 192, avg: 185, contributors: 'Industries' },
        { rank: 10, region: 'Agra', state: 'UP', aqi: 188, avg: 180, contributors: 'Traffic, Tourism' }
    ];

    const topBody = document.getElementById('topPollutedBody');
    topBody.innerHTML = topPolluted.map(item => {
        const status = getAQIColor(item.aqi);
        return `
            <tr>
                <td><strong>${item.rank}</strong></td>
                <td><strong>${item.region}</strong></td>
                <td>${item.state}</td>
                <td style="color: ${status.color}"><strong>${item.aqi}</strong></td>
                <td>${item.avg}</td>
                <td>${item.contributors}</td>
            </tr>
        `;
    }).join('');

    const bestRegions = [
        { rank: 1, region: 'Leh', state: 'Ladakh', aqi: 28, avg: 30 },
        { rank: 2, region: 'Gangtok', state: 'Sikkim', aqi: 35, avg: 38 },
        { rank: 3, region: 'Aizawl', state: 'Mizoram', aqi: 38, avg: 40 },
        { rank: 4, region: 'Shillong', state: 'Meghalaya', aqi: 42, avg: 45 },
        { rank: 5, region: 'Itanagar', state: 'Arunachal Pradesh', aqi: 45, avg: 48 },
        { rank: 6, region: 'Kohima', state: 'Nagaland', aqi: 48, avg: 50 },
        { rank: 7, region: 'Shimla', state: 'HP', aqi: 52, avg: 55 },
        { rank: 8, region: 'Imphal', state: 'Manipur', aqi: 58, avg: 60 },
        { rank: 9, region: 'Panaji', state: 'Goa', aqi: 68, avg: 70 },
        { rank: 10, region: 'Agartala', state: 'Tripura', aqi: 72, avg: 75 }
    ];

    const bestBody = document.getElementById('bestRegionsBody');
    bestBody.innerHTML = bestRegions.map(item => {
        const status = getAQIColor(item.aqi);
        return `
            <tr>
                <td><strong>${item.rank}</strong></td>
                <td><strong>${item.region}</strong></td>
                <td>${item.state}</td>
                <td style="color: ${status.color}"><strong>${item.aqi}</strong></td>
                <td>${item.avg}</td>
                <td><span class="district-status ${status.bg}">${status.text}</span></td>
            </tr>
        `;
    }).join('');
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
    setupNavigation();
    createAnalyticsCharts();
});
