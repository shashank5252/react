import { Link, useNavigate, useParams } from 'react-router-dom';
import PageHeading from '../components/PageHeading.jsx';
import StudentForm from '../components/StudentForm.jsx';
import NotFound from './NotFound.jsx';

export default function EditStudent({ students, updateStudents, storageError }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const student = students.find((savedStudent) => savedStudent.id === id);

  if (!student) {
    return <NotFound title="Student not found" description="This student may have been deleted or is not saved in this browser." />;
  }

  function handleSave(details) {
    const nextStudents = students.map((savedStudent) =>
      savedStudent.id === id ? { ...savedStudent, ...details } : savedStudent,
    );
    const error = updateStudents(nextStudents);
    if (!error) navigate('/', { state: { message: `${details.name} updated successfully.` } });
    return error;
  }

  return (
    <div className="form-page">
      <Link className="back-link" to="/">Back to students</Link>
      <PageHeading title="Edit student" description="Make changes to an existing student record." />
      <StudentForm key={student.id} student={student} students={students} onSave={handleSave} disabled={Boolean(storageError)} />
    </div>
  );
}
