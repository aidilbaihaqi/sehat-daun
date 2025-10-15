'use client';

import { useState } from 'react';
import Link from 'next/link';

// Dummy data untuk prototype
const analysisResult = {
  healthStatus: 'Terdeteksi Masalah',
  confidence: 87,
  disease: 'Bercak Daun (Leaf Spot)',
  severity: 'Sedang',
  healthScore: 65,
  recommendations: [
    {
      title: 'Tindakan Segera',
      actions: [
        'Buang daun yang terinfeksi dan musnahkan',
        'Semprot dengan fungisida berbahan aktif mankozeb',
        'Tingkatkan sirkulasi udara di sekitar tanaman'
      ]
    },
    {
      title: 'Pencegahan',
      actions: [
        'Siram tanaman di pagi hari, hindari menyiram daun',
        'Jaga jarak tanam yang cukup',
        'Aplikasi pupuk seimbang untuk meningkatkan daya tahan'
      ]
    },
    {
      title: 'Monitoring',
      actions: [
        'Periksa tanaman setiap 2-3 hari',
        'Foto ulang daun dalam 1 minggu untuk melihat perkembangan',
        'Konsultasi dengan penyuluh pertanian jika kondisi memburuk'
      ]
    }
  ],
  symptoms: [
    'Bercak coklat pada permukaan daun',
    'Tepi daun mulai menguning',
    'Beberapa area daun mengering'
  ],
  causes: [
    'Kelembaban tinggi',
    'Sirkulasi udara kurang baik',
    'Infeksi jamur patogen'
  ]
};

export default function HasilPage() {
  const [activeTab, setActiveTab] = useState('diagnosis');

  const getHealthColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getHealthBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-100';
    if (score >= 60) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'ringan': return 'bg-yellow-100 text-yellow-800';
      case 'sedang': return 'bg-orange-100 text-orange-800';
      case 'berat': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-green-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">🌱</span>
              </div>
              <h1 className="text-2xl font-bold text-green-800">Sehat Daun</h1>
            </Link>
            <div className="flex space-x-4">
              <Link href="/scan" className="text-green-600 hover:text-green-700">
                🔄 Scan Lagi
              </Link>
              <Link href="/" className="text-gray-600 hover:text-green-600">
                🏠 Beranda
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Results Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-green-800 mb-2">
            Hasil Analisis Kesehatan Daun
          </h2>
          <p className="text-gray-600">
            Analisis selesai pada {new Date().toLocaleDateString('id-ID', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </p>
        </div>

        {/* Main Results Card */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Health Status */}
            <div className="text-center">
              <div className={`w-32 h-32 rounded-full mx-auto mb-6 flex items-center justify-center ${getHealthBgColor(analysisResult.healthScore)}`}>
                <div className="text-center">
                  <div className="text-3xl mb-2">
                    {analysisResult.healthScore >= 80 ? '✅' : analysisResult.healthScore >= 60 ? '⚠️' : '❌'}
                  </div>
                  <div className={`text-2xl font-bold ${getHealthColor(analysisResult.healthScore)}`}>
                    {analysisResult.healthScore}%
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Status: {analysisResult.healthStatus}
              </h3>
              <p className="text-gray-600">
                Tingkat Keyakinan: {analysisResult.confidence}%
              </p>
            </div>

            {/* Disease Info */}
            <div className="space-y-4">
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-2">Diagnosis</h4>
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-red-800">{analysisResult.disease}</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getSeverityColor(analysisResult.severity)}`}>
                      {analysisResult.severity}
                    </span>
                  </div>
                  <p className="text-red-700 text-sm">
                    Penyakit jamur yang menyerang daun dan dapat menyebar ke seluruh tanaman jika tidak ditangani.
                  </p>
                </div>
              </div>

              {/* Health Score Bar */}
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-2">Skor Kesehatan</h4>
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div 
                    className={`h-4 rounded-full transition-all duration-1000 ${
                      analysisResult.healthScore >= 80 ? 'bg-green-500' : 
                      analysisResult.healthScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${analysisResult.healthScore}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-sm text-gray-600 mt-1">
                  <span>Buruk</span>
                  <span>Sedang</span>
                  <span>Baik</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="border-b border-gray-200">
            <nav className="flex">
              {[
                { id: 'diagnosis', label: '🔍 Diagnosis', icon: '🔍' },
                { id: 'recommendations', label: '💡 Rekomendasi', icon: '💡' },
                { id: 'details', label: '📋 Detail', icon: '📋' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-green-50 text-green-600 border-b-2 border-green-600'
                      : 'text-gray-600 hover:text-green-600 hover:bg-gray-50'
                  }`}
                >
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className="sm:hidden text-2xl">{tab.icon}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="p-8">
            {/* Diagnosis Tab */}
            {activeTab === 'diagnosis' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">
                    Gejala yang Terdeteksi
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-red-50 rounded-lg p-4">
                      <h4 className="font-semibold text-red-800 mb-3">Gejala Visual</h4>
                      <ul className="space-y-2">
                        {analysisResult.symptoms.map((symptom, index) => (
                          <li key={index} className="flex items-start space-x-2 text-red-700">
                            <span className="text-red-500 mt-1">•</span>
                            <span className="text-sm">{symptom}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="bg-orange-50 rounded-lg p-4">
                      <h4 className="font-semibold text-orange-800 mb-3">Kemungkinan Penyebab</h4>
                      <ul className="space-y-2">
                        {analysisResult.causes.map((cause, index) => (
                          <li key={index} className="flex items-start space-x-2 text-orange-700">
                            <span className="text-orange-500 mt-1">•</span>
                            <span className="text-sm">{cause}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <h4 className="font-semibold text-blue-800 mb-2">ℹ️ Informasi Penyakit</h4>
                  <p className="text-blue-700 text-sm">
                    Bercak daun adalah penyakit jamur yang umum menyerang berbagai jenis tanaman. 
                    Penyakit ini berkembang pesat dalam kondisi lembab dan dapat menyebar melalui 
                    percikan air atau angin. Penanganan dini sangat penting untuk mencegah penyebaran.
                  </p>
                </div>
              </div>
            )}

            {/* Recommendations Tab */}
            {activeTab === 'recommendations' && (
              <div className="space-y-6">
                {analysisResult.recommendations.map((rec, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center space-x-2">
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                        index === 0 ? 'bg-red-500' : index === 1 ? 'bg-yellow-500' : 'bg-blue-500'
                      }`}>
                        {index + 1}
                      </span>
                      <span>{rec.title}</span>
                    </h3>
                    <div className="space-y-3">
                      {rec.actions.map((action, actionIndex) => (
                        <div key={actionIndex} className="flex items-start space-x-3">
                          <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-green-600 text-sm">✓</span>
                          </div>
                          <p className="text-gray-700">{action}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <h4 className="font-semibold text-green-800 mb-2">🌟 Tips Tambahan</h4>
                  <p className="text-green-700 text-sm mb-3">
                    Untuk hasil terbaik, lakukan foto ulang dalam 7-10 hari untuk memantau perkembangan pengobatan.
                  </p>
                  <Link 
                    href="/scan" 
                    className="inline-block bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
                  >
                    📸 Jadwalkan Scan Ulang
                  </Link>
                </div>
              </div>
            )}

            {/* Details Tab */}
            {activeTab === 'details' && (
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Detail Analisis</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Model AI:</span>
                        <span className="font-medium">PlantHealth-v2.1</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Waktu Proses:</span>
                        <span className="font-medium">2.3 detik</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Resolusi Gambar:</span>
                        <span className="font-medium">1920x1080</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Kualitas Foto:</span>
                        <span className="font-medium text-green-600">Baik</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Statistik Deteksi</h3>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-gray-600">Area Terinfeksi:</span>
                          <span className="font-medium">~25%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-red-500 h-2 rounded-full" style={{ width: '25%' }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-gray-600">Tingkat Kerusakan:</span>
                          <span className="font-medium">Sedang</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-orange-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                  <h4 className="font-semibold text-yellow-800 mb-2">⚠️ Disclaimer</h4>
                  <p className="text-yellow-700 text-sm">
                    Hasil analisis ini adalah prediksi berdasarkan AI dan sebaiknya dikonfirmasi dengan 
                    ahli pertanian atau penyuluh setempat untuk diagnosis yang lebih akurat. Gunakan hasil 
                    ini sebagai panduan awal dalam perawatan tanaman Anda.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            href="/scan" 
            className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors text-center"
          >
            📸 Scan Tanaman Lain
          </Link>
          <button 
            onClick={() => window.print()}
            className="border-2 border-green-600 text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors"
          >
            🖨️ Cetak Hasil
          </button>
          <button 
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: 'Hasil Analisis Sehat Daun',
                  text: `Tanaman terdeteksi ${analysisResult.disease} dengan tingkat kesehatan ${analysisResult.healthScore}%`,
                  url: window.location.href
                });
              }
            }}
            className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
          >
            📤 Bagikan Hasil
          </button>
        </div>
      </div>
    </div>
  );
}