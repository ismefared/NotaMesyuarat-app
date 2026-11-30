#!/usr/bin/env python3
"""Jana audio sintetik + transkrip ber-timestamp untuk ujian NotaMesyuarat.

Guna: python3 -I jana_audio.py
Output: test-samples/audio/*.wav|m4a, test-samples/transkrip/*.md
"""

import json
import math
import random
import subprocess
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
AUDIO, TRANSKrip, SKRIP = ROOT / "audio", ROOT / "transkrip", ROOT / "skrip"
WORK = ROOT / ".work"
for d in (AUDIO, TRANSKrip, SKRIP, WORK):
    d.mkdir(parents=True, exist_ok=True)

SR = 22050
PAUSE_TURN = 0.55
PAUSE_TOPIC = 1.20

VOICE = {
    "Azlan": ("Amira", 165),
    "Nurul": ("Amira", 186),
    "Mei Ling": ("Amira", 200),
    "Siti Aminah": ("Amira", 150),
    "Farah": ("Amira", 176),
    "Faizal": ("Damayanti", 172),
    "Danial": ("Damayanti", 198),
    "Ravi": ("Damayanti", 150),
}

# (pembicara, teks, penanda topik baharu)
TURNS = [
    ("Azlan", "Baik, tuan-tuan dan puan-puan, kita mulakan mesyuarat. Terima kasih kerana hadir pada pagi ini. Tujuan mesyuarat ialah untuk memuktamadkan skop keperluan bagi Sistem Pengurusan Aduan Awam, atau SiPAA, sebelum kita masuk ke fasa pembangunan.", True),
    ("Azlan", "Saya minta Cik Farah catat minit. Farah, boleh sahkan kuorum?", False),
    ("Farah", "Ya, tuan. Lapan orang hadir, kuorum cukup.", False),
    ("Azlan", "Baik. Agenda kita ada empat. Pertama, skop sistem. Kedua, keperluan fungsional dan integrasi. Ketiga, keperluan bukan fungsional. Keempat, jadual pelaksanaan dan tindakan. Ada tambahan? Tiada. Kita mulakan dengan skop.", True),
    ("Nurul", "Terima kasih, tuan pengerusi. Dari Jabatan Perkhidmatan Bandar, kami terima lebih kurang seribu dua ratus aduan sebulan. Sekarang semuanya melalui WhatsApp dan buku log. Banyak aduan tercicir dan tiada rekod tindakan. Kami perlukan satu sistem yang boleh diterima oleh orang awam, dan juga oleh pegawai di lapangan.", False),
    ("Faizal", "Saya tambah sedikit. Sistem mesti ada nombor rujukan automatik, dan status aduan boleh disemak oleh pengadu. Sekarang pengadu telefon semula tiga kali seminggu semata-mata nak tahu status.", False),
    ("Mei Ling", "Dari pihak kami, Syarikat Teknologi Nusa, terima kasih atas peluang ini. Kami sudah baca kertas cadangan awal. Persoalan pertama, adakah skop termasuk aplikasi mudah alih, atau hanya laman web responsif?", False),
    ("Azlan", "Untuk fasa pertama, laman web responsif sahaja. Aplikasi mudah alih khusus kita pertimbangkan dalam fasa kedua. Itu keputusan awal, tolong catat, Farah.", True),
    ("Farah", "Baik, tuan.", False),
    ("Ravi", "Maaf, saya wakil penduduk. Ramai warga emas di kawasan kami tidak biasa guna laman web. Kalau boleh, WhatsApp itu yang mereka tahu. Boleh tak sistem ini hantar notifikasi melalui WhatsApp?", False),
    ("Faizal", "Notifikasi WhatsApp boleh, tetapi perlukan WhatsApp Business API dan kos bulanan. Saya belum ada peruntukan untuk itu tahun ini.", False),
    ("Azlan", "Baik. Jadi notifikasi WhatsApp kita letak sebagai fasa kedua. Untuk fasa satu, notifikasi melalui SMS dan emel sahaja. Ravi, kami dengar pandangan tuan, tetapi kekangan peruntukan perlu dihormati.", True),
    ("Ravi", "Boleh terima, asalkan ada notifikasi SMS.", False),
    ("Nurul", "Satu lagi perkara. Aduan ada dua jenis, aduan awam biasa dan aduan kecemasan, contohnya pokok tumbang atau lampu jalan rosak di waktu malam. Aduan kecemasan mesti dihantar kepada pegawai bertugas dalam masa tiga puluh minit.", True),
    ("Danial", "Kalau begitu kita perlukan peraturan eskalasi. Contohnya, jika aduan kecemasan tidak diambil tindakan dalam tiga puluh minit, sistem naikkan kepada penyelia, dan selepas satu jam kepada ketua jabatan. Betul?", False),
    ("Nurul", "Betul. Dan mesti ada rekod siapa yang terima tugas, pukul berapa, dan bila selesai.", False),
    ("Azlan", "Jadi kita tetapkan SLA. Aduan kecemasan tiga puluh minit untuk tindakan pertama, dua puluh empat jam untuk penyelesaian. Aduan biasa, tiga hari bekerja. Setuju semua?", True),
    ("Siti Aminah", "Setuju, tetapi Jabatan Kewangan perlukan laporan bulanan yang menunjukkan bilangan aduan mengikut kategori dan kos tindakan. Kos ini nanti kita belanjakan untuk pembaikan.", False),
    ("Faizal", "Laporan itu boleh. Data kos pula kita ambil daripada sistem kewangan melalui API. Tetapi API itu perlu didaftarkan dengan Unit IT kami, dan prosesnya ambil masa dua minggu.", False),
    ("Siti Aminah", "Dua minggu boleh. Saya akan hantar spesifikasi medan data yang diperlukan oleh Jabatan Kewangan sebelum cuti.", False),
    ("Azlan", "Baik. Seterusnya, keselamatan dan data peribadi. Encik Faizal, boleh terangkan keperluan bukan fungsional?", True),
    ("Faizal", "Kami perlukan single sign-on untuk pegawai, menggunakan akaun rasmi sedia ada. Untuk orang awam, daftar dengan nombor telefon dan pengesahan OTP. Sistem mesti ada role-based access control, jadi pegawai biasa tidak boleh melihat data aduan kawasan lain. Semua akses mesti direkod dalam audit trail yang tidak boleh dipadam.", False),
    ("Faizal", "Dari segi prestasi, halaman mesti dimuatkan dalam masa dua saat pada sambungan biasa, dan sistem mesti menyokong lima ratus pengguna serentak semasa waktu puncak. Uptime kita sasarkan sembilan puluh sembilan perpuluhan lima peratus sebulan.", False),
    ("Danial", "Untuk lima ratus pengguna serentak, kami cadangkan pelayan dua unit dengan penyeimbang beban. Itu termasuk dalam harga asal, cuma perlu tambah satu unit untuk sandaran.", False),
    ("Mei Ling", "Dan kami cadangkan load test dijalankan dua minggu sebelum go-live, menggunakan data sebenar tiga tahun.", False),
    ("Azlan", "Setuju. Migrasi data tiga tahun, termasuk aduan yang masih terbuka. Fail lampiran lama, seperti gambar, mesti ikut sekali. Ada isu saiz?", True),
    ("Faizal", "Saiz keseluruhan lebih kurang empat puluh gigabait. Kami boleh sediakan ruang dalam pusat data sedia ada, tetapi perlu semakan keselamatan oleh pihak kami sebelum data dipindahkan.", False),
    ("Mei Ling", "Baik. Kami akan hantar pelan migrasi dan senarai semak keselamatan dalam masa seminggu.", False),
    ("Nurul", "Saya nak tanya tentang UAT. Pegawai di kaunter terlibat atau tidak?", True),
    ("Mei Ling", "Ya, kami cadangkan UAT dua minggu, melibatkan sepuluh pegawai daripada Jabatan Perkhidmatan Bandar dan tiga daripada Jabatan Kewangan. Kami sediakan senario ujian, tetapi pegawai perlu mengesahkan keputusan ujian.", False),
    ("Nurul", "Boleh. Tetapi minggu pertama Disember kami sibuk dengan program kebersihan. Boleh UAT selepas lima belas Disember?", False),
    ("Mei Ling", "Boleh, tetapi itu akan mengubah jadual. Asalnya kami sasarkan go-live awal Januari. Jika UAT bermula lima belas Disember, go-live menjadi awal Februari.", False),
    ("Azlan", "Itu isu jadual. Kita perlu putuskan. Cadangan saya, UAT bermula lapan belas Disember, dan go-live pada dua Februari. Latihan pengguna pula seminggu sebelum go-live.", True),
    ("Mei Ling", "Lapan belas Disember boleh. Kami akan kemas kini jadual projek dan hantar versi baharu minggu ini.", False),
    ("Ravi", "Satu lagi, boleh tak orang awam lihat peta aduan di kawasan mereka? Contohnya, aduan yang masih terbuka.", True),
    ("Faizal", "Peta boleh, tetapi data lokasi aduan perlu disemak. Kita tak mahu mendedahkan alamat rumah individu. Cadangan saya, peta tunjuk jalan atau kawasan, bukan nombor rumah.", False),
    ("Azlan", "Setuju. Peta ikut kawasan, bukan alamat penuh. Itu masuk keperluan fungsional. Ada apa-apa lagi?", True),
    ("Siti Aminah", "Tentang bayaran. Ada aduan yang melibatkan bayaran, contohnya sewa dewan. Sistem ini perlu uruskan bayaran atau tidak?", False),
    ("Azlan", "Untuk fasa satu, tidak. Bayaran kekal dalam sistem kewangan sedia ada. Kita hanya pautkan nombor rujukan.", False),
    ("Siti Aminah", "Baik, itu lebih selamat dari sudut kawalan kewangan.", False),
    ("Danial", "Saya nak sahkan satu perkara. Adakah sistem perlu menyokong dua bahasa, Bahasa Melayu dan Bahasa Inggeris?", False),
    ("Nurul", "Antara muka orang awam perlu dua bahasa. Antara muka pegawai, Bahasa Melayu sahaja cukup.", False),
    ("Danial", "Baik, itu boleh. Kami akan gunakan fail terjemahan berasingan supaya mudah dikemas kini.", False),
    ("Azlan", "Baik. Kita dah bincang skop, keperluan, integrasi, keselamatan, migrasi, UAT dan jadual. Saya minta Cik Farah baca draf keputusan dan tindakan sebelum kita tutup.", True),
    ("Farah", "Keputusan pertama, fasa satu laman web responsif sahaja, aplikasi mudah alih dalam fasa dua. Kedua, notifikasi WhatsApp dalam fasa dua, SMS dan emel untuk fasa satu. Ketiga, SLA aduan kecemasan tiga puluh minit tindakan pertama dan dua puluh empat jam penyelesaian, aduan biasa tiga hari bekerja.", False),
    ("Farah", "Keempat, UAT bermula lapan belas Disember, latihan seminggu sebelum go-live, go-live dua Februari. Kelima, peta aduan ikut kawasan, bukan alamat penuh. Keenam, bayaran kekal dalam sistem kewangan sedia ada.", False),
    ("Azlan", "Terima kasih, Farah. Tindakan pula?", False),
    ("Farah", "Tindakan satu, Puan Siti Aminah hantar spesifikasi medan data kewangan sebelum sembilan Disember. Tindakan dua, Encik Faizal daftar API sistem kewangan dalam tempoh dua minggu, sebelum sembilan Disember. Tindakan tiga, pihak vendor hantar pelan migrasi dan senarai semak keselamatan sebelum dua Disember.", False),
    ("Farah", "Tindakan empat, pihak vendor kemas kini jadual projek sebelum dua Disember. Tindakan lima, Puan Nurul sahkan senarai sepuluh pegawai UAT sebelum sebelas Disember. Tindakan enam, Encik Faizal sediakan ruang pelayan dan semakan keselamatan sebelum lima belas Disember.", False),
    ("Azlan", "Baik. Semua tindakan ada pemilik dan tarikh. Mesyuarat ditangguhkan pada pukul sebelas empat puluh lima. Terima kasih semua.", True),
]

CLIP_RANGE = (24, 34)  # indeks TURNS untuk keratan ujian


def tts(speaker: str, text: str, idx: int) -> Path:
    voice, rate = VOICE[speaker]
    aiff = WORK / f"{idx:03d}.aiff"
    wav = WORK / f"{idx:03d}.wav"
    if wav.exists() and wav.stat().st_size > 44:
        return wav
    subprocess.run(["say", "-v", voice, "-r", str(rate), "-o", str(aiff), text], check=True)
    subprocess.run(["afconvert", "-f", "WAVE", "-d", f"LEI16@{SR}", "-c", "1", str(aiff), str(wav)], check=True)
    return wav


def read_pcm(path: Path) -> bytes:
    with wave.open(str(path), "rb") as w:
        assert w.getnchannels() == 1 and w.getsampwidth() == 2
        return w.readframes(w.getnframes())


def silence(seconds: float) -> bytes:
    return b"\x00\x00" * int(SR * seconds)


def write_wav(path: Path, pcm: bytes) -> None:
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm)


def ts(seconds: float) -> str:
    m, s = divmod(seconds, 60)
    return f"{int(m):02d}:{s:05.2f}"


def build(indices):
    pcm = b""
    marks = []
    for i in indices:
        speaker, text, topic = TURNS[i]
        part = read_pcm(WORK / f"{i:03d}.wav")
        start = len(pcm) / 2 / SR
        pcm += part
        end = len(pcm) / 2 / SR
        marks.append((speaker, text, start, end))
        pcm += silence(PAUSE_TOPIC if topic else PAUSE_TURN)
    return pcm, marks


def write_transcript(path: Path, marks, title: str, base: float):
    lines = [f"# {title}", "", f"**Durasi**: {ts(marks[-1][3] - base if marks else 0)}", ""]
    for speaker, text, start, end in marks:
        lines.append(f"**[{ts(start - base)} – {ts(end - base)}] {speaker}:** {text}")
        lines.append("")
    path.write_text("\n".join(lines), encoding="utf-8")


def add_noise(pcm: bytes, seed: int = 7) -> bytes:
    rnd = random.Random(seed)
    out = bytearray()
    n = len(pcm) // 2
    for k in range(n):
        v = int.from_bytes(pcm[2 * k:2 * k + 2], "little", signed=True)
        hum = 900 * math.sin(2 * math.pi * 50 * k / SR)
        v = int(v + rnd.gauss(0, 420) + hum)
        v = max(-32768, min(32767, v))
        out += v.to_bytes(2, "little", signed=True)
    return bytes(out)


def to_m4a(src: Path, dst: Path) -> None:
    subprocess.run(["afconvert", "-f", "mp4f", "-d", "aac", str(src), str(dst)], check=True)


def main():
    print(f"Menjana {len(TURNS)} giliran...")
    for i, (speaker, text, _) in enumerate(TURNS):
        tts(speaker, text, i)
        print(f"  {i + 1:02d}/{len(TURNS)} {speaker}", end="\r")
    print()

    full, marks = build(range(len(TURNS)))
    write_wav(AUDIO / "01-mesyuarat-penuh.wav", full)
    to_m4a(AUDIO / "01-mesyuarat-penuh.wav", AUDIO / "01-mesyuarat-penuh.m4a")
    write_transcript(TRANSKrip / "01-transkrip-penuh.md", marks,
                     "Transkrip Mesyuarat Keperluan SiPAA (penuh)", 0.0)

    clip_idx = list(range(*CLIP_RANGE))
    clip, cmarks = build(clip_idx)
    write_wav(AUDIO / "02-keratan-ujian.wav", clip)
    to_m4a(AUDIO / "02-keratan-ujian.wav", AUDIO / "02-keratan-ujian.m4a")
    write_transcript(TRANSKrip / "02-transkrip-keratan.md", cmarks,
                     "Transkrip Keratan (migrasi, UAT, jadual, keputusan)", cmarks[0][2])

    noisy = add_noise(full)
    write_wav(AUDIO / "03-mesyuarat-bising.wav", noisy)

    dur = len(full) / 2 / SR
    print(f"Siap. Penuh {ts(dur)}, keratan {ts(len(clip) / 2 / SR)}")
    print(f"Fail: {AUDIO}")


if __name__ == "__main__":
    main()
