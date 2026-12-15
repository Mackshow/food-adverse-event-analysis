var selectedYear = '';

const selectBrandElement = document.getElementById('topBrandsChartSelector'); //get dropdown menu for brands chart from html page
console.log("selectBrandElement:", selectBrandElement)
// Populate brand menu with options starting from count 5
for (var i = 5; i <= 24; i++) {
    var option = document.createElement('option');
    option.value = i;
    option.text = i;
    selectBrandElement.appendChild(option);
}

function handleBrandSelection() {
    console.log("handleBrandSelection >> called") //debugging
    brands_chart()
}

//--------------------------------------------------------------

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// Your input handler, wrapped in the debounce function
const debouncedInputHandler = debounce(function (event) {
    console.log(event.target.value);
    update(event.target.value)
}, 500); // 500 ms wait time

// Event listener

//----------------------------------------------------------
//----------------------------------------------------------
const input = document.getElementById('play-range');
let ageRequest = 0;
input.addEventListener('input', debouncedInputHandler);

function update() {
    reactionsPerIndustryChart();
}

async function reactionsPerIndustryChart() {
    const year = selectedYear;
    const age = input.value;
    const requestId = ++ageRequest;
    try {
        const response = await fetch(`/select_ages_by_year?year=${encodeURIComponent(year)}&age=${encodeURIComponent(age)}`);
        if (!response.ok) throw new Error('Could not load industry reports.');
        const data = await response.json();
        if (requestId !== ageRequest) return;
        Highcharts.chart('container_ages_by_year', {
            chart: { type: 'column' },
            title: { text: `Reports by industry | Age ${age}, ${year}` },
            subtitle: { text: data.length ? 'One count per report per industry' : 'No reports match these filters' },
            xAxis: { categories: data.map(item => item[1]), crosshair: true },
            yAxis: { min: 0, title: { text: 'Distinct reports' } },
            tooltip: { valueDecimals: 0 },
            plotOptions: { column: { colorByPoint: true } },
            colors: ['#FCE700', '#F8C4B4', '#f6e1ea', '#B8E8FC', '#BCE29E'],
            series: [{ name: 'Reports', data: data.map(item => item[0]) }]
        });
    } catch (error) {
        if (requestId === ageRequest) {
            document.getElementById('container_ages_by_year').textContent = error.message;
        }
    }
}

function refresh_charts() {
    selectedYear = document.getElementById('yearDropdown').value;
    console.log("--selectedYear -->", selectedYear);
    //updateChart();
    reactionsPerIndustryChart()
    createDiarrheaGenderChart()
    outcomesChart()
    brands_chart();

}
//----------------------------------------------------------------------

// Fetch data from the select_years endpoint to populate the dropdown
function load_years() {
    fetch('/select_years')
        .then(response => response.json())
        .then(data => {
            var yearDropdown = document.getElementById('yearDropdown');

            // Populate the dropdown with options
            data.forEach(year => {
                let option = document.createElement('option');
                option.value = year;
                option.text = year;
                yearDropdown.appendChild(option);
            });

            // Add event listener to the dropdown to update the chart
            if (data.length) refresh_charts();

        })
        .catch(error => console.error('Error fetching years:', error));
}

document.addEventListener('DOMContentLoaded', function() {
    console.log("Document is ready!");
    load_years();
});
