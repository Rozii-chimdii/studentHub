function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('LoginEmail').value;
    const pass = document.getElementById('LoginPassword').value;

    if (email && password) {
        window.location.href = 'dashboard.html';
    } else {
        alert('Please enter email and password');

    }
}

function openModal() { document.getElementById('uploadModal').classList.add('show'); }

function closeModal() { document.getElementById('uploadModal').classList.remove('show'); }

function openCameraDirect() { document.getElementById('cameraInput').click(); }
