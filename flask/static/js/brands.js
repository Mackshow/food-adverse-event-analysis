let productRequest = 0;

async function brands_chart() {
    const year = selectedYear;
    const limit = selectBrandElement.value;
    const requestId = ++productRequest;
    try {
        const response = await fetch(`/select_brands_by_year?year=${encodeURIComponent(year)}&limit=${encodeURIComponent(limit)}`);
        if (!response.ok) throw new Error('Could not load product reports.');
        const data = await response.json();
        if (requestId !== productRequest) return;
        Highcharts.chart('topBrandsChart', {
            chart: { type: 'bar' },
            title: { text: `Top ${limit} products listed in reports | ${year}` },
            subtitle: { text: data.length ? 'One count per report per product. Counts do not measure risk.' : 'No products match these filters' },
            xAxis: { categories: data.map(item => item[1]) },
            yAxis: { min: 0, title: { text: 'Distinct reports' } },
            tooltip: { valueDecimals: 0 },
            series: [{ name: 'Reports', data: data.map(item => item[0]), color: '#32736f' }]
        });
    } catch (error) {
        if (requestId === productRequest) {
            document.getElementById('topBrandsChart').textContent = error.message;
        }
    }
}
