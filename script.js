document.addEventListener('DOMContentLoaded', () => {
    const assetsList = document.getElementById('assets-list');
    const liabilitiesList = document.getElementById('liabilities-list');
    const totalAssetsDisplay = document.getElementById('total-assets');
    const totalLiabilitiesDisplay = document.getElementById('total-liabilities');
    const netWorthDisplay = document.getElementById('net-worth');
    const togglePrivacyBtn = document.getElementById('toggle-privacy');
    const modal = document.getElementById('modal');
    const closeModalBtn = document.querySelector('.close-btn');
    const itemForm = document.getElementById('item-form');
    const itemNameInput = document.getElementById('item-name');
    const itemValueInput = document.getElementById('item-value');
    const itemTypeInput = document.getElementById('item-type');
    const modalTitle = document.getElementById('modal-title');

    let assets = JSON.parse(localStorage.getItem('assets')) || [];
    let liabilities = JSON.parse(localStorage.getItem('liabilities')) || [];
    let isPrivacyMode = false;

    // Load Data
    function render() {
        renderList(assets, assetsList, 'asset');
        renderList(liabilities, liabilitiesList, 'liability');
        calculateTotals();
    }

    function renderList(items, listElement, type) {
        listElement.innerHTML = '';
        items.forEach((item, index) => {
            const li = document.createElement('li');
            li.className = 'item';
            li.innerHTML = `
                <span class="item-name">${item.name}</span>
                <span class="item-value">$${parseFloat(item.value).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                <button class="item-delete" onclick="deleteItem('${type}', ${index})">×</button>
            `;
            listElement.appendChild(li);
        });
    }

    function calculateTotals() {
        const totalAssets = assets.reduce((sum, item) => sum + parseFloat(item.value), 0);
        const totalLiabilities = liabilities.reduce((sum, item) => sum + parseFloat(item.value), 0);
        const netWorth = totalAssets - totalLiabilities;

        totalAssetsDisplay.textContent = `$${totalAssets.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        totalLiabilitiesDisplay.textContent = `$${totalLiabilities.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        netWorthDisplay.textContent = `$${netWorth.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

        // Update colors
        netWorthDisplay.style.color = netWorth >= 0 ? 'var(--success-color)' : 'var(--danger-color)';
    }

    // Handlers
    window.openModal = (type) => {
        itemTypeInput.value = type;
        modalTitle.textContent = type === 'asset' ? 'Add Asset' : 'Add Liability';
        itemNameInput.value = '';
        itemValueInput.value = '';
        modal.classList.add('visible');
        modal.style.display = 'flex';
        itemNameInput.focus();
    };

    window.closeModal = () => {
        modal.classList.remove('visible');
        modal.style.display = 'none';
    };

    window.deleteItem = (type, index) => {
        if (type === 'asset') {
            assets.splice(index, 1);
            localStorage.setItem('assets', JSON.stringify(assets));
        } else {
            liabilities.splice(index, 1);
            localStorage.setItem('liabilities', JSON.stringify(liabilities));
        }
        render();
    };

    itemForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const type = itemTypeInput.value;
        const name = itemNameInput.value;
        const value = parseFloat(itemValueInput.value);

        if (name && !isNaN(value)) {
            const newItem = { name, value };
            if (type === 'asset') {
                assets.push(newItem);
                localStorage.setItem('assets', JSON.stringify(assets));
            } else {
                liabilities.push(newItem);
                localStorage.setItem('liabilities', JSON.stringify(liabilities));
            }
            render();
            closeModal();
        }
    });

    togglePrivacyBtn.addEventListener('click', () => {
        isPrivacyMode = !isPrivacyMode;
        document.body.classList.toggle('privacy-mode', isPrivacyMode);
        togglePrivacyBtn.textContent = isPrivacyMode ? '🔒' : '👁️';
    });

    // Close modal on outside click
    window.onclick = (event) => {
        if (event.target == modal) {
            closeModal();
        }
    };

    render();
});