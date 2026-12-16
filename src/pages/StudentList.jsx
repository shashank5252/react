import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import PageHeading from '../components/PageHeading.jsx';

export default function StudentList({ students, updateStudents, storageError }) {
  const location = useLocation();
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState(location.state?.message || '');
  const [error, setError] = useState('');
  const [studentToDelete, setStudentToDelete] = useState(null);
  const deleteDialog = useRef(null);

  useEffect(() => {
    if (studentToDelete) deleteDialog.current.showModal();
    else deleteDialog.current.close();
  }, [studentToDelete]);

  function handleDelete() {
    const saveError = updateStudents(students.filter((student) => student.id !== studentToDelete.id));
    setError(saveError);
    setMessage(saveError ? '' : `${studentToDelete.name} deleted successfully.`);
    setStudentToDelete(null);
  }

  const query = search.trim().toLowerCase();
  const filteredStudents = students.filter((student) =>
    [student.name, student.rollNumber, student.email, student.course]
      .some((value) => value.toLowerCase().includes(query)),
  );

  return (
    <>
      <PageHeading title="Student directory" description="Keep student details organized, all in one place.">
        <div className="heading-actions">
          <div className="student-total">
            <span className="total-icon"><Icon name="users" size={25} /></span>
            <div><strong>{students.length}</strong><span>Total students</span></div>
          </div>
          <Link className="button primary-button" to="/students/add"><Icon name="plus" size={18} />Add student</Link>
        </div>
      </PageHeading>

      <div className="feedback" aria-live="polite" role="status">
        {message && <p className="success-message"><Icon name="check" size={18} />{message}</p>}
      </div>
      {error && <p className="error-message" role="alert">{error}</p>}

      <section className="panel directory-panel" aria-labelledby="directory-title">
        <div className="directory-heading">
          <div><h2 id="directory-title">All students <span className="count-badge">{students.length}</span></h2><p>Your records, neatly in order.</p></div>
        </div>
        <div className="search-wrapper">
          <Icon name="search" size={19} />
          <label className="sr-only" htmlFor="search">Search students</label>
          <input id="search" type="search" placeholder="Search by name, roll number, email or course…" value={search} onChange={(event) => setSearch(event.target.value)} />
        </div>

        {filteredStudents.length > 0 ? (
          <div className="table-wrapper">
            <table>
              <thead><tr><th scope="col">Student</th><th scope="col">Roll number</th><th scope="col">Course / year</th><th scope="col" className="actions-heading">Actions</th></tr></thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>
                      <div className="student-info">
                        <span className="avatar">{student.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()}</span>
                        <div><span className="student-name">{student.name}</span><span className="student-email">{student.email}</span></div>
                      </div>



                      
                    </td>
                    <td><span className="roll-number">{student.rollNumber}</span></td>
                    <td><span className="course-name">{student.course}</span><span className="year-label">Year {student.year}</span></td>
                    <td>
                      <div className="row-actions">
                        <Link className="icon-button edit-button" to={`/students/${encodeURIComponent(student.id)}/edit`} aria-label={`Edit ${student.name}`} title="Edit student"><Icon name="edit" size={18} /></Link>
                        <button className="icon-button delete-button" type="button" disabled={Boolean(storageError)} onClick={() => setStudentToDelete(student)} aria-label={`Delete ${student.name}`} title="Delete student"><Icon name="trash" size={18} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-illustration"><span className="empty-ring" /><span className="empty-icon"><Icon name={query ? 'search' : 'users'} size={36} /></span><span className="empty-plus"><Icon name={query ? 'search' : 'plus'} size={16} /></span></div>
            <h3>{query ? 'No matching students' : 'Your directory starts here'}</h3>
            <p>{query ? 'Try a different name, roll number, email or course.' : 'Add your first student to start building your directory.'}</p>
            {query
              ? <button className="empty-action" type="button" onClick={() => setSearch('')}>Clear search</button>
              : <Link className="empty-action" to="/students/add">Add your first student</Link>}
          </div>
        )}

        <div className="directory-footer">
          <span>{query ? `Showing ${filteredStudents.length} of ${students.length}` : `${students.length} ${students.length === 1 ? 'student' : 'students'}`} in your directory</span>
          <span><Icon name="device" size={15} /> Stored locally</span>
        </div>
      </section>

      <dialog ref={deleteDialog} className="delete-dialog" aria-labelledby="delete-title" aria-describedby="delete-description" onCancel={(event) => { event.preventDefault(); setStudentToDelete(null); }}>
        <span className="dialog-icon"><Icon name="trash" size={24} /></span>
        <h2 id="delete-title">Delete student?</h2>
        <p id="delete-description">This will remove <strong>{studentToDelete?.name}</strong> from your directory. This action cannot be undone.</p>
        <div className="dialog-actions">
          <button className="button secondary-button" type="button" autoFocus onClick={() => setStudentToDelete(null)}>Cancel</button>
          <button className="button danger-button" type="button" onClick={handleDelete}>Delete student</button>
        </div>
      </dialog>
    </>
  );
}
