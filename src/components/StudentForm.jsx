import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';

const emptyForm = { name: '', rollNumber: '', email: '', course: '', year: '1' };

export default function StudentForm({ student, students, onSave, disabled }) {
  const [form, setForm] = useState(student ? {
    name: student.name,
    rollNumber: student.rollNumber,
    email: student.email,
    course: student.course,
    year: student.year,
  } : emptyForm);
  const [error, setError] = useState('');

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const details = Object.fromEntries(
      Object.entries(form).map(([key, value]) => [key, value.trim()]),
    );
    if (Object.values(details).some((value) => !value)) {
      setError('Please fill in every field. Spaces alone do not count.');
      return;
    }
    const duplicate = students.some((savedStudent) =>
      savedStudent.id !== student?.id &&
      savedStudent.rollNumber.toLowerCase() === details.rollNumber.toLowerCase(),
    );
    if (duplicate) {
      setError('That roll number is already in use. Please enter a unique roll number.');
      return;
    }
    setError(onSave(details));
  }

  return (
    <section className="panel form-panel" aria-labelledby="form-title">
      <div className="panel-heading">
        <span className="section-icon"><Icon name={student ? 'edit' : 'plus'} /></span>
        <div><h2 id="form-title">Student details</h2><p>{student ? 'Update the details below and save your changes.' : 'Fill in the details to create a student record.'}</p></div>
      </div>
      {error && <p className="error-message" role="alert">{error}</p>}
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Full name <span>*</span></label>
        <input id="name" name="name" value={form.name} onChange={handleChange} placeholder="e.g. Alex Morgan" autoComplete="name" maxLength={100} required />
        <label htmlFor="rollNumber">Roll number <span>*</span></label>
        <input id="rollNumber" name="rollNumber" value={form.rollNumber} onChange={handleChange} placeholder="e.g. STU-001" maxLength={30} required />
        <label htmlFor="email">Email address <span>*</span></label>
        <input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="alex@example.com" autoComplete="email" maxLength={150} required />
        <label htmlFor="course">Course <span>*</span></label>
        <input id="course" name="course" value={form.course} onChange={handleChange} placeholder="e.g. Computer Science" maxLength={100} required />
        <label htmlFor="year">Year of study <span>*</span></label>
        <select id="year" name="year" value={form.year} onChange={handleChange} required>
          {[1, 2, 3, 4, 5, 6].map((year) => <option key={year} value={year}>Year {year}</option>)}
        </select>
        <div className="form-actions">
          <button className="button primary-button" type="submit" disabled={disabled}><Icon name={student ? 'check' : 'plus'} size={18} />{student ? 'Save changes' : 'Add student'}</button>
          <Link className="button secondary-button" to="/">Cancel</Link>
        </div>
        <p className="required-note">All fields are required.</p>
      </form>
    </section>
  );
}
