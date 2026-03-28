function setImg(el, src) {
    document.getElementById('main-img').src = src;
    document.querySelectorAll('[onclick^="setImg"]').forEach(t => {
        t.classList.remove('thumb-active');
        t.classList.add('border', 'border-gray-200');
    });
    el.classList.add('thumb-active');
    el.classList.remove('border-gray-200');
}

function selectSize(el) {
    document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
    el.classList.add('active');
}

function toggleGamertag() {
    const input = document.getElementById('gamertag-input');
    input.disabled = !document.getElementById('gamertag-check').checked;
    if (!input.disabled) input.focus();
}