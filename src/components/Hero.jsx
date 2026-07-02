import foto from "../assets/img/una.jpg";

function Hero() {
  return (
    <header className="hero-profile">
      <h1>Profile - Lailatul Chusna</h1>

      <img
        src={foto}
        alt="Foto Profil"
        width="150"
        className="foto"
      />

      <p>
        Halo, perkenalkan nama saya Lailatul Chusna, biasa dipanggil Una.
        Saya berusia 20 tahun dan berasal dari Cilacap.
        Saat ini saya merupakan mahasiswa Matematika semester 4 di UNUGHA Cilacap.
      </p>
    </header>
  );
}

export default Hero;