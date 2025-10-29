document.getElementById('dataForm').addEventListener('submit', function(event) {

    event.preventDefault();


    const namaLengkap = document.getElementById('namaLengkap').value;
    const nim = document.getElementById('nim').value;
    const semester = document.getElementById('semester').value;
    const programStudi = document.getElementById('programStudi').value;
    const email = document.getElementById('email').value;

    if (!namaLengkap || !nim || !semester || !programStudi || !email) {
        alert('Mohon lengkapi semua data sebelum mengirim!');
        return;
    }

    console.log('--- Data Baru Dikirim ---');
    console.log('Nama Lengkap:', namaLengkap);
    console.log('NIM:', nim);
    console.log('Semester:', semester);
    console.log('Program Studi:', programStudi);
    console.log('Email:', email);
    console.log('-------------------------');
  

    const tableBody = document.getElementById('mahasiswaTable').getElementsByTagName('tbody')[0];

    const newRow = tableBody.insertRow();

    newRow.insertCell(0).textContent = namaLengkap;
    newRow.insertCell(1).textContent = nim;
    newRow.insertCell(2).textContent = semester;
    newRow.insertCell(3).textContent = programStudi;
    newRow.insertCell(4).textContent = email;

    document.getElementById('dataForm').reset();
    
    alert('Data berhasil dikirim dan ditambahkan ke tabel! Cek Console Browser Anda.');
});