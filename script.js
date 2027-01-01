const btnPlay = document.querySelector('#button .mulai')
const messege = document.querySelector('.messege-box')
const messege1 = document.querySelector('.messege-box1')
const messege2 = document.querySelector('.messege-box2')
const messege2P = document.querySelector('.messege-box2 .pesan p')
const hilang1 = document.querySelector('.hilang1')
const hilang2 = document.querySelector('.hilang2')
const nama = document.querySelectorAll('.nama h2')[0]
const nama1 = document.querySelectorAll('.nama h2')[1]
const waktu = document.getElementById('waktu')
const jam = waktu.querySelector('h1')
const hari = waktu.querySelector('p')
const bg1 = document.querySelector('.background1')
const bg2 = document.querySelector('.background2')
const body = document.querySelector('.body')
const audio = document.querySelector('.audio')

body.classList.add('background1')

const date = new Date()
const hour = String(date.getHours()).padStart(2, '0')
const minutes = String(date.getMinutes()).padStart(2, '0')
const day = date.getDay()
const tgl = date.getDate()
const month = date.getMonth()
const year = date.getFullYear()

hari.innerHTML = `${dayID()}, ${tgl} ${monthID()} ${year}`
jam.innerHTML = `${hour}:${minutes}`


// ================================
// ISI PESAN
// ================================

const pengirim = "Januastra, Ji"

const pesan = `dear Jemima G

i’m sorry we didn’t get to talk much today, maaf yaaa hari ini aku cuma bisa ngobrol sebentar sama kamu. i wish we had more time to talk, because honestly, talking to u is one of my favorite parts of the day.

i hope u know that even when we don’t talk much, i still think about u and love u just as much. jangan pernah mikir kalau aku bosen sama kamu, okay sayang?

I miss u already. stay with me, sayang. I love you, always sayanggg`


if (pengirim) {
  nama.innerHTML = pengirim
  nama1.innerHTML = pengirim
} else {
  nama.innerHTML = "Nama Kamu"
  nama1.innerHTML = "Nama Kamu"
}


// ================================
// TOMBOL MULAI
// ================================

btnPlay.addEventListener('click', () => {

  audio.play()

  messege1.style.display = "block"
  messege1.style.transform = "translateX(0)"

  btnPlay.style.display = "none"
  hilang1.style.display = "block"

})


// ================================
// TOMBOL LANJUT
// ================================

hilang1.addEventListener('click', () => {

  messege1.style.display = "none"

  messege2.style.transform = "translateX(0)"

  hilang1.style.display = "none"
  hilang2.style.display = "block"


  Swal.fire({
    imageUrl: "stiker_mylove.gif",
    imageHeight: 120,

    title: 'Tulis nama kamu di sini sayangg',

    html: `
      <input 
        type="text" 
        id="login" 
        class="swal2-input" 
        placeholder="Nama Kamu"
      >
    `,

    confirmButtonText: 'Kirim',
    focusConfirm: false,

    preConfirm: () => {

      const login = Swal
        .getPopup()
        .querySelector('#login')
        .value

      if (!login) {
        Swal.showValidationMessage(
          `Masukin nama kamu sayanggg :(`
        )
      }

      return {
        login
      }
    }

  }).then((result) => {

    // Pastikan user benar-benar memasukkan nama
    if (!result.value || !result.value.login) {
      return
    }

    let i = 0
    const speed = 50

    // ================================
    // PESAN YANG AKAN DIKETIK
    // ================================

    const txt = pesan


    // ================================
    // TYPEWRITER
    // ================================

    const typeWriter = () => {

      if (i < txt.length) {

        const kotak = messege2P.parentElement
        const diBawah = kotak.scrollHeight - kotak.scrollTop - kotak.clientHeight < 30

        messege2P.textContent += txt.charAt(i)

        // ikut scroll, kecuali lagi dibaca ke atas
        if (diBawah) kotak.scrollTop = kotak.scrollHeight

        i++

        messege2.classList.remove('kelip')

        hilang2.style.display = "none"

        setTimeout(typeWriter, speed)

      } else {

        messege2.classList.add('kelip')

        body.classList.replace(
          'background1',
          'background2'
        )

        body.classList.add('muncul')

        hilang2.style.display = "block"
      }
    }

    typeWriter()

  })
})


// ================================
// TOMBOL AKHIR
// ================================

hilang2.addEventListener('click', () => {

})
