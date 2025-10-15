import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-green-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">🌱</span>
              </div>
              <h1 className="text-2xl font-bold text-green-800">Sehat Daun</h1>
            </div>
            <nav className="hidden md:flex space-x-6">
              <Link href="#tentang" className="text-gray-600 hover:text-green-600">Tentang</Link>
              <Link href="#cara-kerja" className="text-gray-600 hover:text-green-600">Cara Kerja</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-green-800 mb-6">
            Deteksi Kesehatan Tanaman
            <br />
            <span className="text-green-600">dalam Sekali Foto</span>
          </h2>
          <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
            Teknologi AI canggih yang membantu petani di Kp Sei Ladi mendeteksi hama dan penyakit tanaman 
            lebih cepat dan akurat. Cukup foto daun, dapatkan hasil analisis lengkap!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/scan" 
              className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors shadow-lg"
            >
              📸 Mulai Scan Sekarang
            </Link>
            <Link 
              href="#cara-kerja" 
              className="border-2 border-green-600 text-green-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-50 transition-colors"
            >
              Pelajari Cara Kerja
            </Link>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section id="tentang" className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-800 mb-4">Masalah yang Sering Dihadapi Petani</h3>
            <p className="text-lg text-gray-600">Kenali tantangan yang dialami petani setiap hari</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-red-50 rounded-lg">
              <div className="text-4xl mb-4">⚠️</div>
              <h4 className="text-xl font-semibold text-red-800 mb-3">Deteksi Terlambat</h4>
              <p className="text-gray-700">
                Hama dan penyakit sering terdeteksi ketika sudah menyebar luas, 
                menyebabkan kerugian besar pada hasil panen.
              </p>
            </div>
            
            <div className="text-center p-6 bg-orange-50 rounded-lg">
              <div className="text-4xl mb-4">❓</div>
              <h4 className="text-xl font-semibold text-orange-800 mb-3">Sulit Identifikasi</h4>
              <p className="text-gray-700">
                Tidak semua petani memiliki pengetahuan mendalam tentang 
                berbagai jenis hama dan penyakit tanaman.
              </p>
            </div>
            
            <div className="text-center p-6 bg-yellow-50 rounded-lg">
              <div className="text-4xl mb-4">💰</div>
              <h4 className="text-xl font-semibold text-yellow-800 mb-3">Kerugian Finansial</h4>
              <p className="text-gray-700">
                Penanganan yang tidak tepat waktu dapat mengurangi 
                kualitas dan kuantitas hasil panen secara signifikan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution */}
      <section className="bg-green-50 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-green-800 mb-4">Solusi Cerdas dengan Teknologi AI</h3>
            <p className="text-lg text-gray-600">Sehat Daun hadir untuk membantu petani dengan teknologi terdepan</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-green-800 mb-2">Foto Daun Tanaman</h4>
                    <p className="text-gray-700">Ambil foto daun yang menunjukkan gejala atau kondisi tanaman dengan jelas</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-green-800 mb-2">Analisis AI Otomatis</h4>
                    <p className="text-gray-700">Sistem AI akan menganalisis foto dan mendeteksi potensi masalah kesehatan tanaman</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-green-800 mb-2">Rekomendasi Tindakan</h4>
                    <p className="text-gray-700">Dapatkan saran penanganan yang tepat dan mudah dipahami untuk mengatasi masalah</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="text-center">
                <div className="w-32 h-32 bg-green-100 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-6xl">🔍</span>
                </div>
                <h4 className="text-2xl font-bold text-green-800 mb-4">Akurasi Tinggi</h4>
                <p className="text-gray-700 mb-6">
                  Teknologi AI kami telah dilatih dengan ribuan gambar daun untuk memberikan 
                  hasil deteksi yang akurat dan dapat diandalkan.
                </p>
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-green-800 font-semibold">✅ Deteksi Cepat dalam Hitungan Detik</p>
                  <p className="text-green-800 font-semibold">✅ Mudah Digunakan untuk Semua Kalangan</p>
                  <p className="text-green-800 font-semibold">✅ Rekomendasi Praktis dan Actionable</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="cara-kerja" className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-800 mb-4">Cara Menggunakan Sehat Daun</h3>
            <p className="text-lg text-gray-600">Proses sederhana yang bisa dilakukan siapa saja</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-3xl">📱</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Buka Aplikasi</h4>
              <p className="text-sm text-gray-600">Akses Sehat Daun melalui browser smartphone Anda</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-3xl">📸</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Ambil Foto</h4>
              <p className="text-sm text-gray-600">Foto daun tanaman yang ingin diperiksa kesehatannya</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-3xl">🤖</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">AI Menganalisis</h4>
              <p className="text-sm text-gray-600">Sistem AI memproses dan menganalisis kondisi daun</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-orange-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-3xl">📋</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Lihat Hasil</h4>
              <p className="text-sm text-gray-600">Dapatkan diagnosis dan rekomendasi penanganan</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-green-600 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">
            Siap Meningkatkan Kesehatan Tanaman Anda?
          </h3>
          <p className="text-xl text-green-100 mb-8">
            Bergabunglah dengan petani lain di Kp Sei Ladi yang sudah merasakan manfaat teknologi AI 
            untuk pertanian yang lebih produktif dan berkelanjutan.
          </p>
          <Link 
            href="/scan" 
            className="bg-white text-green-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg inline-block"
          >
            🚀 Mulai Deteksi Sekarang - GRATIS!
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">🌱</span>
              </div>
              <h4 className="text-xl font-bold">Sehat Daun</h4>
            </div>
            <p className="text-gray-400 mb-4">
              Membantu petani Kp Sei Ladi, Tanjungpinang untuk pertanian yang lebih cerdas dan produktif
            </p>
            <p className="text-sm text-gray-500">
              © 2024 Sehat Daun. Dikembangkan dengan ❤️ untuk petani Indonesia.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
