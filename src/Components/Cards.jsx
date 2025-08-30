import Card from "./Card";
import React, { useState } from "react";

const Cards = (props) => {
  const { category, courses } = props;
  const [likedCourses, setLikedCourses] = useState([]);

  function getCourses() {
    if (!courses) return []; // safety check

    if (category === "All") {
      let allCourses = [];
      Object.values(courses).forEach((array) => {
        array.forEach((courseData) => {
          allCourses.push(courseData);
        });
      });
      return allCourses;
    } else {
      return courses[category] || []; // agar category undefined hai to empty array
    }
  }

  return (
    <div className="flex flex-wrap justify-center gap-4 mb-4">
      {getCourses().map((course) => (
        <Card
          key={course.id} // ✅ use each course ka id
          course={course}
          likedCourses={likedCourses}
          setLikedCourses={setLikedCourses}
        />
      ))}
    </div>
  );
};

export default Cards;
