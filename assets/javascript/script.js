document.addEventListener('DOMContentLoaded', () => {
    const artistsData = [
        { name: 'Henrique & Juliano', image: './assets/images/artista-henrique-juliano.jpg'},
        { name: 'Jorge & Mateus', image: './assets/images/artista-jorge-mateus.jpg'},
        { name: 'Zé Neto & Cristiano', image: './assets/images/artista-ze-neto.jpg'},
        { name: 'Gusttavo Lima', image: './assets/images/artista-gustavo-limma.jpg'},
        { name: 'Luan Santana', image: './assets/images/artista-luan-santana.jpg'},
        { name: 'Matheus & Kauan', image: './assets/images/artista-mateus-kauan.jpg'}
    ];
    
    const albumsData = [
        { name: 'White Noise (Sleep & Relaxation Sounds', artist: 'Sleep John', image: './assets/images/album-white-noise.jpg'},
        { name: 'O Céu Explica Tudo (Ao Vivo)', artist: 'Henrique & Juliano', image: './assets/images/album-ceu-explica.jpg'},
        { name: 'Nada Como Um Dia Após o Outro', artist: 'Racionais', image: './assets/images/album-vida-loka.jpg'},
        { name: 'Hit Me Hard and Soft', artist: 'Billie Eilish', image: './assets/images/album-hit-me.jpg'},
        { name: 'Caju', artist: 'Liniker', image: './assets/images/album-caju.jpg'},
        { name: 'Escândalo Íntimo', artist: 'Luísa Sonza', image: './assets/images/album-escandalo.jpg'}
    ];

    const artistGrid = document.querySelector('.artists-grid')
    const albumsGrid = document.querySelector('.albums-grid')

    artistsData.forEach( artist => {
        const artistCard = document.createElement('div')
        artistCard.classList.add('artist-card')

        artistCard.innerHTML = `
        <img src="${artist.image}" alt="${artist.name}">
        <h3>${artist.name}</h3>
        <p>Artista</p>
        `

        artistGrid.appendChild(artistCard)
    })

    albumsData.forEach( album => {
        const albumCard = document.createElement('div')
        albumCard.classList.add('album-card')

        albumCard.innerHTML = `
        <img src="${album.image}" alt="${album.name}">
        <h3> ${album.name}</h3>
        <p>${album.artist}</p>
        `

        albumsGrid.appendChild(albumCard)
    })
})
