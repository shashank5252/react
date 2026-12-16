const STORAGE_KEY = 'studentbook-students';

// localStorage stores text, so student arrays are saved as JSON.
export function loadStudents() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const students = saved ? JSON.parse(saved) : [];
    const fields = ['id', 'name', 'rollNumber', 'email', 'course', 'year'];

    if (
      !Array.isArray(students) ||
      students.some((student) =>
        !student || fields.some((field) => typeof student[field] !== 'string'),
      )
    ) {
      throw new Error('Invalid student data');
    }

    return { students, error: '' };
  } catch {
    return {
      students: [],
      error: 'Saved students could not be loaded. Check your browser storage settings and reload the page. Your saved data has not been changed.',
    };
  }
}

export function saveStudents(students) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}
