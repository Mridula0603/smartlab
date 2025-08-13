async function loadData() {
    const response = await fetch('data/energy-data.json');
    return await response.json();
}

function createChart(canvasId, labels, beforeData, afterData, title) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Before Model',
                    data: beforeData,
                    borderColor: 'red',
                    fill: false
                },
                {
                    label: 'After Model',
                    data: afterData,
                    borderColor: 'green',
                    fill: false
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: title
                }
            }
        }
    });
}

loadData().then(data => {
    createChart('lightsChart', data.lights.labels, data.lights.before, data.lights.after, 'Lights Energy Consumption');
    createChart('pcsChart', data.pcs.labels, data.pcs.before, data.pcs.after, 'PCs Energy Consumption');
    createChart('acsChart', data.acs.labels, data.acs.before, data.acs.after, 'ACs Energy Consumption');
});
