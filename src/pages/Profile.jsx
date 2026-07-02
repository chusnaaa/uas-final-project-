import Hero from "../components/Hero";

function Profile() {
  return (
    <main>
      <Hero />

      <section className="card">
        <h2>Tentang Saya</h2>

        <p>
          Saya adalah pribadi yang <strong>rajin</strong> tapi agak malesan dan
          suka belajar hal baru tapi nunggu <strong>mood</strong> dulu.
          <br />
          Saya memiliki minat di bidang <em>technology</em> dan juga di bidang
          pendidikan, <em>specifically</em> Matematika.
        </p>
      </section>

      <section className="card">
        <h2>Hobi Saya</h2>

        <ul>
          <li>Mendengarkan lagu</li>
          <li>Main game ML</li>
          <li>Menonton film</li>
          <li>Scroll TikTok</li>
        </ul>
      </section>

      <section className="card">
        <h2>My Top 3 Goals</h2>

        <ol>
          <li>Lulus tepat waktu</li>
          <li>Menjadi guru bimbel Matematika</li>
          <li>Mahir di bidang teknologi</li>
        </ol>
      </section>

      <section className="card">
        <h2>Favourite Things</h2>

        <table>
          <thead>
            <tr>
              <th>Kategori</th>
              <th>Favorit</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Makanan</td>
              <td>Mie Ayam</td>
            </tr>
            <tr>
              <td>Warna</td>
              <td>Pink</td>
            </tr>
            <tr>
              <td>Film</td>
              <td>Horor</td>
            </tr>
            <tr>
              <td>Lagu</td>
              <td>Tulus</td>
            </tr>
          </tbody>
        </table>
      </section>

    </main>
  );
}

export default Profile;