import Alpine from 'alpinejs'
import './style.css'

window.Alpine = Alpine

window.dashboardState = function dashboardState() {
  return {
    profile: {
      name: 'Sutopo, S.Pd',
      role: 'Guru Informatika',
    },
    stats: [
      { label: 'Jumlah Siswa', value: 5 },
      { label: 'Jumlah Kelas', value: 6 },
    ],
    menus: [
      { label: 'Absensi', icon: '📝' },
      { label: 'Penilaian', icon: '📊' },
      { label: 'Kelas', icon: '🏫' },
      { label: 'Jurnal', icon: '📘' },
      { label: 'Siswa', icon: '🎓' },
      { label: 'Absensi Siswa', icon: '📷' },
      { label: 'Materi', icon: '☁️' },
      { label: 'Raport', icon: '☑️' },
    ],
  }
}

Alpine.start()
