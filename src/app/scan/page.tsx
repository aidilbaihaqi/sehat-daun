'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function ScanPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleImageSelect = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleImageSelect(file);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleImageSelect(file);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage) return;
    
    setIsAnalyzing(true);
    
    // Simulate AI processing time
    setTimeout(() => {
      // Navigate to results page with dummy data
      router.push('/hasil');
    }, 3000);
  };

  const handleCameraCapture = () => {
    if (fileInputRef.current) {
      fileInputRef.current.setAttribute('capture', 'environment');
      fileInputRef.current.click();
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
            <Link href="/" className="text-gray-600 hover:text-green-600">
              ← Kembali ke Beranda
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Instructions */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-green-800 mb-4">
            Scan Kesehatan Daun Tanaman
          </h2>
          <p className="text-lg text-gray-700 mb-6">
            Ambil atau upload foto daun tanaman untuk mendapatkan analisis kesehatan secara instan
          </p>
          
          {/* Tips for better photos */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
            <h3 className="text-lg font-semibold text-blue-800 mb-4">💡 Tips Foto yang Baik:</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-700">
              <div className="flex items-center space-x-2">
                <span>✅</span>
                <span>Pastikan daun terlihat jelas dan fokus</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>✅</span>
                <span>Gunakan pencahayaan yang cukup</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>✅</span>
                <span>Foto dari jarak yang tidak terlalu jauh</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>✅</span>
                <span>Hindari bayangan yang menutupi daun</span>
              </div>
            </div>
          </div>
        </div>

        {/* Upload Area */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          {!selectedImage ? (
            <div
              className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
                dragActive 
                  ? 'border-green-500 bg-green-50' 
                  : 'border-gray-300 hover:border-green-400'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <div className="space-y-6">
                <div className="text-6xl">📸</div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    Pilih Cara Upload Foto
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Drag & drop foto ke sini, atau pilih salah satu opsi di bawah
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={handleCameraCapture}
                    className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
                  >
                    <span>📷</span>
                    <span>Ambil Foto</span>
                  </button>
                  
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-green-600 text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors flex items-center justify-center space-x-2"
                  >
                    <span>📁</span>
                    <span>Pilih dari Galeri</span>
                  </button>
                </div>
                
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileInput}
                  className="hidden"
                />
                
                <p className="text-sm text-gray-500">
                  Format yang didukung: JPG, PNG, JPEG (Maksimal 10MB)
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Image Preview */}
              <div className="text-center">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  Preview Foto Daun
                </h3>
                <div className="relative inline-block">
                  <img
                    src={selectedImage}
                    alt="Preview daun"
                    className="max-w-full max-h-96 rounded-lg shadow-md"
                  />
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-600 transition-colors"
                  >
                    ✕
                  </button>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setSelectedImage(null)}
                  className="border-2 border-gray-400 text-gray-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
                >
                  🔄 Ganti Foto
                </button>
                
                <button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  className={`px-8 py-3 rounded-lg font-semibold transition-colors ${
                    isAnalyzing
                      ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
                      : 'bg-green-600 text-white hover:bg-green-700'
                  }`}
                >
                  {isAnalyzing ? (
                    <span className="flex items-center justify-center space-x-2">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Menganalisis...</span>
                    </span>
                  ) : (
                    '🔍 Analisis Sekarang'
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Processing Info */}
        {isAnalyzing && (
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
            <div className="text-center">
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="text-lg font-semibold text-blue-800 mb-2">
                AI Sedang Menganalisis Foto Anda
              </h3>
              <p className="text-blue-700 mb-4">
                Sistem AI kami sedang memproses gambar dan mendeteksi kondisi kesehatan daun...
              </p>
              <div className="flex justify-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"></div>
                <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
              </div>
            </div>
          </div>
        )}

        {/* Help Section */}
        <div className="mt-12 bg-gray-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            ❓ Butuh Bantuan?
          </h3>
          <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-700">
            <div>
              <h4 className="font-semibold mb-2">Foto Tidak Jelas?</h4>
              <p>Pastikan kamera fokus dan pencahayaan cukup. Bersihkan lensa kamera jika perlu.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Hasil Tidak Akurat?</h4>
              <p>Coba ambil foto dari sudut yang berbeda atau dengan pencahayaan yang lebih baik.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Ukuran File Terlalu Besar?</h4>
              <p>Kompres foto atau gunakan kualitas yang lebih rendah pada kamera.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Aplikasi Lambat?</h4>
              <p>Pastikan koneksi internet stabil untuk proses analisis yang optimal.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}