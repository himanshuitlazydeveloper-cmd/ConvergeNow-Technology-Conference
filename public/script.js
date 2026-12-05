const form = document.getElementById('citeForm');
const btn = document.getElementById('submitBtn');
const status = document.getElementById('formStatus');
const receipt = document.getElementById('receipt');
const receiptText = document.getElementById('receiptText');

let chartInstance = null;

async function loadDashboard() {
  try {
    const [metricsRes, notesRes] = await Promise.all([
      fetch('/api/metrics').then(r => r.json()),
      fetch('/api/source-notes').then(r => r.json())
    ]);
    if (metricsRes.success) {
      document.getElementById('kpiTotal').textContent = metricsRes.total;
      document.getElementById('kpiDistinct').textContent = metricsRes.distinctUrls;
      const labels = metricsRes.perDataset.map(x => x.dataset_key);
      const data = metricsRes.perDataset.map(x => x.count);
      const ctx = document.getElementById('chart').getContext('2d');
      if (chartInstance) chartInstance.destroy();
      chartInstance = new Chart(ctx, {
        type: 'bar',
        data: { labels, datasets: [{ label: 'Submissions', data, backgroundColor: '#2563eb' }] },
        options: { responsive: true, plugins: { legend: { display: false } } }
      });
    }
    if (notesRes.success) {
      const tbody = document.getElementById('tableBody');
      tbody.innerHTML = '';
      notesRes.records.forEach(r => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td class="py-2">${r.id}</td><td>${r.dataset_key}</td><td>${r.publisher_url}</td><td>${new Date(r.created_at).toLocaleString()}</td>`;
        tbody.appendChild(tr);
      });
    }
  } catch (e) {
    console.error(e);
  }
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  status.textContent = '';
  receipt.classList.add('hidden');
  const dataset_key = document.getElementById('datasetKey').value.trim();
  const publisher_url = document.getElementById('publisherUrl').value.trim();

  btn.disabled = true;
  btn.innerHTML = '<span class="spinner"></span><span>Saving your citation...</span>';

  try {
    const res = await fetch('/api/source-notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dataset_key, publisher_url })
    });
    const data = await res.json();
    if (data.success) {
      receipt.classList.remove('hidden');
      receiptText.textContent = `Record #${data.record.id} saved for ${data.record.dataset_key} -> ${data.record.publisher_url}`;
      form.reset();
      await loadDashboard();
    } else {
      status.innerHTML = `<span class="text-red-600">${data.message}</span>`;
    }
  } catch (err) {
    status.innerHTML = `<span class="text-red-600">Network error. <button onclick="retrySubmit()" class="underline">Retry</button></span>`;
  } finally {
    btn.disabled = false;
    btn.innerHTML = '<span>Cite the dataset source</span>';
  }
});

window.retrySubmit = () => form.requestSubmit();

loadDashboard();