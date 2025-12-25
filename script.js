document.addEventListener('DOMContentLoaded', () => {
    // 1. AMBIL PARAMETER DARI URL
    const urlParams = new URLSearchParams(window.location.search);
    const videoId = urlParams.get('v') || urlParams.get('s') || urlParams.get('h');
    const type = urlParams.has('s') ? 's' : (urlParams.has('h') ? 'h' : 'v');

    const playerArea = document.getElementById('player-area');
    const titleArea = document.getElementById('video-title');

    // 2. LOGIKA PLAYER & SERVER
    if (videoId) {
        let serverUrl = "";

        // Cek apakah Link Full atau ID
        if (videoId.startsWith('http')) {
            serverUrl = videoId;
        } else {
            // Rumus Server (Jika cuma ID)
            if (type === 's') {
                serverUrl = `https://sbembed.com/e/${videoId}.html`; // StreamSB
            } else if (type === 'h') {
                serverUrl = `https://playhydrax.com/?v=${videoId}`;   // Hydrax
            } else {
                serverUrl = `https://vidhidepro.com/v/${videoId}`;    // VidHide
            }
        }

        // Tampilkan Player
        playerArea.innerHTML = `<iframe src="${serverUrl}" allowfullscreen></iframe>`;
        titleArea.textContent = "Sedang Menonton";
        document.title = "Nonton Film - Movie Stream";

        // 3. JALANKAN TIMER IKLAN 20 MENIT
        console.log("Timer iklan berjalan...");
        setTimeout(() => {
            document.getElementById('midRoll').style.display = 'flex';
        }, 1200000); // 1200000 ms = 20 Menit

    } else {
        // Tampilan Kosong (Jika tidak ada link)
        playerArea.innerHTML = `
            <div class="placeholder">
                <i class="fa-solid fa-film" style="font-size: 50px; margin-bottom:15px;"></i>
                <h3>Masukkan Link Video di URL</h3>
                <small>Contoh: domain.com/?v=KODE_VIDEO</small>
            </div>
        `;
        titleArea.textContent = "Menunggu Link...";
    }
});
