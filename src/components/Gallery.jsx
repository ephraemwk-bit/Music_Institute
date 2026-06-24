function Gallery() {
  return (
    <section id="gallery" className="section">
      <h2 className="section-title">Gallery</h2>
      <div className="gallery-grid">
        <div className="img-wrapper">
          <img src="https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=800&q=80" alt="Music Class" />
        </div>
        <div className="img-wrapper">
          <img src="https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=800&q=80" alt="Performance" />
        </div>
        <div className="img-wrapper">
          <img src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800&q=80" alt="Students" />
        </div>
      </div>
    </section>
  );
}

export default Gallery;