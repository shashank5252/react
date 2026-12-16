import { Link, useNavigate } from 'react-router-dom';
import PageHeading from '../components/PageHeading.jsx';
import StudentForm from '../components/StudentForm.jsx';

export default function AddStudent({ students, updateStudents, storageError }) {
  const navigate = useNavigate();

  function handleSave(details) {
    const error = updateStudents([...students, { id: crypto.randomUUID(), ...details }]);
    if (!error) navigate('/', { state: { message: `${details.name} added successfully.` } });
    return error;
  }

  return (
    <div className="form-page">
      <Link className="back-link" to="/">Back to students</Link>
      <PageHeading title="Add student" description="Create a new record for your student directory." />
      <StudentForm students={students} onSave={handleSave} disabled={Boolean(storageError)} />
    </div>
  );
}
