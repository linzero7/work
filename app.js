const cases = [
  { id: 'A-2026-001', title: '合同纠纷（软件采购）', client: '星海科技', owner: '李律师', status: '进行中', priority: '高', nextDate: '2026-05-20' },
  { id: 'A-2026-007', title: '劳动争议仲裁', client: '王某', owner: '陈律师', status: '待开庭', priority: '中', nextDate: '2026-05-14' },
  { id: 'A-2026-012', title: '股权转让合规审查', client: '泽远资本', owner: '赵律师', status: '已结案', priority: '低', nextDate: '2026-04-26' },
  { id: 'A-2026-018', title: '知识产权侵权', client: '北辰设计', owner: '孙律师', status: '进行中', priority: '高', nextDate: '2026-05-11' },
];

const body = document.getElementById('caseTableBody');
const today = document.getElementById('today');
const searchInput = document.getElementById('searchInput');
const dialog = document.getElementById('caseDialog');
const form = document.getElementById('caseForm');

today.textContent = new Date().toLocaleDateString('zh-CN', {
  year: 'numeric', month: 'long', day: 'numeric', weekday: 'long'
});

function renderRows(list) {
  body.innerHTML = list.map(c => `
    <tr>
      <td>${c.id}</td>
      <td>${c.title}</td>
      <td>${c.client}</td>
      <td>${c.owner}</td>
      <td><span class="badge status-${c.status}">${c.status}</span></td>
      <td>${c.priority}</td>
      <td>${c.nextDate}</td>
    </tr>
  `).join('');
}

function updateStats() {
  document.getElementById('activeCount').textContent = cases.filter(c => c.status === '进行中').length;
  document.getElementById('hearingCount').textContent = cases.filter(c => c.status === '待开庭').length;
  document.getElementById('closedCount').textContent = cases.filter(c => c.status === '已结案').length;
  document.getElementById('highPriorityCount').textContent = cases.filter(c => c.priority === '高').length;
}

searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim();
  const filtered = cases.filter(c => Object.values(c).some(v => String(v).includes(q)));
  renderRows(filtered);
});

document.getElementById('newCaseBtn').addEventListener('click', () => dialog.showModal());

form.addEventListener('submit', () => {
  const data = new FormData(form);
  cases.unshift({
    id: data.get('id'),
    title: data.get('title'),
    client: data.get('client'),
    owner: data.get('owner'),
    status: data.get('status'),
    priority: data.get('priority'),
    nextDate: data.get('nextDate'),
  });
  renderRows(cases);
  updateStats();
  form.reset();
});

renderRows(cases);
updateStats();
