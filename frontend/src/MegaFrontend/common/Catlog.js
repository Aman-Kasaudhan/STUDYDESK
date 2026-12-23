
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import "./Catlog.css";
import { showLoader, hideLoader } from "../slice/loaderSlice";
import { useDispatch } from "react-redux";

function CatalogPage() {
  const { id } = useParams();
  const [courses, setCourses] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        dispatch(showLoader());

        const res = await axios.post(
          `${process.env.REACT_APP_BASE_URL}/course/getCourseDetail`,
          { courseID: id }
        );

        setCourses(res.data?.courseDetail || []);
      } catch (error) {
        toast.error("Unable to load courses");
      } finally {
        dispatch(hideLoader());
      }
    };

    if (id) fetchCourses();
  }, [id, dispatch]);

  const courseTypes = [
    ...new Set(
      courses.map(course => course.category?.name).filter(Boolean)
    )
  ];

  return (
    <div className="catalog-container">
      <h1>Explore Course Categories</h1>

      <div className="category-grid">
        {courseTypes.map((type, index) => (
          <div className="category-card" key={index}>
            <h2>{type}</h2>
          </div>
        ))}
      </div>

      {courseTypes.length === 0 && (
        <p>No course categories found.</p>
      )}
    </div>
  );
}

export default CatalogPage;
