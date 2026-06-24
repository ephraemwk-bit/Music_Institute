function Courses() {
  const courses = [
    { icon: "🎹", title: "Piano" },
    { icon: "🎼", title: "Keyboard", type: "Online & Offline" },
    { icon: "🎸", title: "Guitar", type: "Online & Offline" },
    { icon: "🎻", title: "Violin", type: "Online & Offline" },
    { icon: "🥁", title: "Drums" },
    { icon: "🪈", title: "Flute" },
    { icon: "🎤", title: "Carnatic Vocal" }
  ];

  return (
    <section id="courses" className="section bg-dark">
      <h2 className="section-title">Courses Offered</h2>
      <div className="course-container">
        {courses.map((course, index) => (
          <div className="card" key={index}>
            <div className="card-icon">{course.icon}</div>
            <h3>{course.title}</h3>
            {course.type && <span className="badge">{course.type}</span>}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Courses;