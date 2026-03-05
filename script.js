async function convert() {
    const amount = parseFloat(document.getElementById('amount').value);
    const to = document.getElementById('toCurrency').value;
    const resultEl = document.getElementById('result');

    if (isNaN(amount) || amount <= 0) {
        resultEl.textContent = 'Adj meg érvényes összeget!';
        resultEl.classList.add('visible');
        return;
    }

    resultEl.textContent = 'Betöltés...';
    resultEl.classList.add('visible');

    try {
        const res = await fetch(`https://hexarate.paikama.co/api/rates/latest/HUF?target=${to}`);
        const data = await res.json();
        const rate = data?.data?.mid ?? data?.data?.rate;

        if (!rate) throw new Error('Nincs árfolyam adat');

        const converted = (amount * rate).toFixed(2);
        resultEl.textContent = `${amount} HUF = ${converted} ${to}`;
    } catch (e) {
        resultEl.textContent = 'Hiba: ' + e.message;
    }
}