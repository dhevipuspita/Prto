import DataImage from "./data";
import {listTools, listProyek} from "./data";

function App() {
  return (
    <>
    {/* Hero */}
        <div className="hero grid md:grid-cols-2 grid-cols-1 pt-20 px-0 xl:gap-0 gap-9">
          <div className="animate__animated animate__fadeInUp animate__delay-2s">
            <h1 className="text-5xl/tight font-medium mb-6">Hai, Saya Dhevi Puspitasari</h1>
            <p className="mb-6 opacity-50">Saya adalah lulusan baru dari program studi Informatika UPN "Veteran" Jawa Timur 
              yang memiliki ketertarikan dalam website developer, khususnya frontend dan backend. 
            </p>
            <div className="flex items-center sm:gap-4 gap-2">
              <a href="https://drive.google.com/file/d/1wPjv-LvoYlaaY9RokSZi2c4mjppX5PAu/view?usp=sharing" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-violet-700 p-3 hover:bg-violet-600 rounded-2xl">
                Download CV <i className="ri-download-line ri-lg"></i>
              </a>
              <a href="#proyek" className="bg-zinc-700 p-3 hover:bg-zinc-600 rounded-2xl">
                Lihat Proyek <i class="ri-arrow-down-line ri-lg"></i>
              </a>
            </div>
          </div>
          <img src={DataImage.HeroImage} alt="Hero Image" className="w-[450px] md:ml-auto animate__animated animate__fadeInUp animate__delay-2s" loading="lazy"/>
        </div>
    {/* Hero */}

    {/* Tentang Saya */}
    {/* sm: small md: medium lg:large xl:extra large 2xl*/}
    <div id="tentang" className="tentang mt-30 py-10">
      <div className="xl:w-300 lg:w-250 w-full mx-auto p-8 bg-zinc-800 rounded-lg" data-aos="fade-up" data-aos-duration="1000" >
        <h2>
          Hai, saya Dhevi Puspitasari
        </h2>
        <p className="text-base/loose mb-6 text-justify">
          Saya adalah lulusan baru program studi Informatika UPN "Veteran" Jawa Timur yang memiliki ketertarikan dalam pengembangan aplikasi website, khususnya di backend. Selama kuliah, saya aktif menegerjakan beberapa proyek dari tugas kuliah maupun dari beberapa magang yang saya ikuti.
        </p>
        <div className="flex items-center justify-between">
          <img src={DataImage.HeroImage} alt="image" className="w-12 rounded-md sm:block hidden" loading="lazy"/>
          <div className="flex items-center gap-6">
            <div>
              <h1 className="text-4xl mb-1">
                10 <span className="text-violet-500">+</span>
              </h1>
              <p>Proyek Selesai </p>
            </div>
            <div>
              <h1 className="text-4xl mb-1">
                3 <span className="text-violet-500">+</span>
              </h1>
              <p>Tahun Pengalaman</p>
            </div>
          </div>
        </div>
      </div>

      <div className="tools mt-30">
        <h1 className="text-4xl/snug font-bold mb-2" data-aos="fade-up" data-aos-duration="1000">Tools yang dipakai</h1>
        <p className="w-3/4 text-base/loose opacity-50" data-aos="fade-up" data-aos-duration="1000">Berikut adalah beberapa tools yang biasa saya pakai: </p>
        <div className="tools-box mt-14 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
          {listTools.map((tool) => (
            <div className="flex items-center gap-2 p-3 border border-zinc-600 rounded-md hover:bg-zinc-800 group" 
              key={tool.id} data-aos="fade-up" data-aos-duration="1000" data-aos-delay="{tool.dad}">
              <img src={tool.gambar} alt="Tools Image" className="w-14 bg-zinc-800 p-1 group-hover:bg-zinc-900" />
              <div>
                <h4 className="font-bold">{tool.nama}</h4>
                <p className="opacity-50">{tool.ket}</p>
              </div>
            </div>
          ))}
          
        </div>
      </div>
    </div>
    {/* Tentang Saya */}

    {/* Proyek */}
    <div id="proyek" className="proyek mt-30 py-10">
      <h1 className="text-center text-4xl font-bold mb-2" data-aos="fade-up" data-aos-duration="1000">Proyek</h1>
      <p className="text-base/loose text-center opacity-50" data-aos="fade-up" data-aos-duration="1000">Berikut adalah beberapa proyek yang telah saya buat: </p>
      <div className="proyek-box mt-14 grid lg:grid-cols-2 grid-cols-1 gap-4">
        {listProyek.map((proyek) => (
          <div key={proyek.id} className="p-4 bg-zinc-800 rounded-md" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="{proyek.dad}">
            <img src={proyek.gambar} alt="Proyek Image" loading="lazy" />
            <div>
              <h1 className="text-2xl font-bold my-4">{proyek.nama}</h1>
              <p className="text-base/loose mb-4">{proyek.desk}</p>
              <div className="flex flex-wrap gap-2">
                {proyek.tools.map((tool, index) => (
                  <p className="py-1 px-3 border border-zinc-500 bg-zinc-600 rounded-md font-semibold" key={index}>{tool}</p>
                ))}
              </div>
              <div className="mt-8 text-center">
                <a href="#" className="bg-violet-700 p-3 rounded-lg block border border-zinc-600 hover:bg-violet-600">Lihat Website</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
    {/* Proyek */}

    {/* Kontak */}
    <div id="kontak" className="kontak mt-30 p-10">
      <h1 className="text-4xl mb-2 font-bold text-center" data-aos="fade-up" data-aos-duration="1000">Kontak</h1>
      <p className="text-base/loose text-center mb-10 opacity-50" data-aos="fade-up" data-aos-duration="1000">Mari terhubung dengan saya: </p>
      <form action="https://formsubmit.co/dhevipuspita812@gmail.com" method="POST" className="bg-zinc-800 p-10 w-fit mx-auto rounded-md" autoComplete="off">
        <div className="flex flex-col gap-6" data-aos="fade-up" data-aos-duration="1000">
          <div className="flex flex-col gap-2">
            <label className="font-semibold">Nama Lengkap</label>
            <input type="text" name="nama" placeholder="Masukkan Nama..." className="border border-zinc-500 p-2 rounded-md" required />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-semibold">Email</label>
            <input type="email" name="email" placeholder="Masukkan Email..." className="border border-zinc-500 p-2 rounded-md" required />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="pesan" className="font-semibold">Pesan</label>
            <textarea name="pesan" id="pesan" cols="40" rows="5" placeholder="Pesan..." className="border border-zinc-500 p-2 rounded-md"></textarea>
          </div>
          <div className="flex flex-col gap-2">
            <button type="submit" className="bg-violet-700 p-3 rounded-lg w-full cursor-pointer block border border-zinc-600 hover:bg-violet-600">
              Kirim Pesan</button>
          </div>
        </div>
      </form>
    </div>
    {/* Kontak */}


    </>
  );
}

export default App;
