/**
 * Master TV devices utility
 * Memastikan daftar TV selalu bersumber langsung dari database MySQL (tabel tv_devices)
 * tanpa fallback data dummy/hardcode agar sinkron dengan Manajemen Perangkat TV.
 */

export const DEFAULT_CAMPUS_TVS = [];

export const fetchCampusTvDevices = async (facultyPrefix = 'main') => {
  const targetFaculty = facultyPrefix || 'main';
  try {
    const url = targetFaculty === 'all'
      ? `/api/tv-devices?_t=${Date.now()}`
      : `/api/tv-devices?faculty=${encodeURIComponent(targetFaculty)}&_t=${Date.now()}`;

    const res = await fetch(url, {
      cache: 'no-store',
      headers: { Pragma: 'no-cache', 'Cache-Control': 'no-cache' }
    });

    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.warn('Gagal memuat tv-devices dari database:', err);
    return [];
  }
};
