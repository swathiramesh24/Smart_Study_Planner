import React, { useState } from "react";

export default function PlannerForm({ onGenerate, initialData }) {
  const [examDate, setExamDate] = useState(initialData?.examDate || '');
  const [hours, setHours] = useState(initialData?.hoursPerDay || '');
  const [subjects, setSubjects] = useState(initialData?.subjects || [
    { id: Date.now(), name: '', difficulty: '3', topicsRemaining: '' }
  ]);
  const [errors, setErrors] = useState({});

  const addSubject = () => {
    setSubjects([...subjects, { 
      id: Date.now(), 
      name: '', 
      difficulty: '3', 
      topicsRemaining: '' 
    }]);
  };

  const removeSubject = (id) => {
    if (subjects.length > 1) {
      setSubjects(subjects.filter(s => s.id !== id));

      const newErrors = { ...errors };
      Object.keys(newErrors).forEach(key => {
        if (key.includes(id)) {
          delete newErrors[key];
        }
      });
      setErrors(newErrors);
    }
  };

  const handleChange = (id, field, value) => {
    setSubjects(subjects.map(s => 
      s.id === id ? { ...s, [field]: value } : s
    ));

    const errorKey = `subject_${id}_${field}`;
    if (errors[errorKey]) {
      const newErrors = { ...errors };
      delete newErrors[errorKey];
      setErrors(newErrors);
    }
  };

  const validate = () => {
    const newErrors = {};
    
    if (!examDate) {
      newErrors.examDate = 'Exam date is required';
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const exam = new Date(examDate);
      if (exam <= today) {
        newErrors.examDate = 'Exam date must be in the future';
      }
    }

    if (!hours || hours <= 0) {
      newErrors.hours = 'Please enter study hours per day';
    } else if (hours > 24) {
      newErrors.hours = 'Hours cannot exceed 24';
    } else if (hours < 0.5) {
      newErrors.hours = 'Minimum 0.5 hours required';
    }

    subjects.forEach((sub) => {
      if (!sub.name.trim()) {
        newErrors[`subject_${sub.id}_name`] = 'Subject name required';
      }
      if (!sub.topicsRemaining || sub.topicsRemaining <= 0) {
        newErrors[`subject_${sub.id}_topics`] = 'Topics must be greater than 0';
      }
      if (!sub.difficulty || sub.difficulty < 1 || sub.difficulty > 5) {
        newErrors[`subject_${sub.id}_difficulty`] = 'Select difficulty level';
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validate()) {
      const firstError = document.querySelector('.error-message');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const exam = new Date(examDate);
    const daysLeft = Math.ceil((exam - today) / (1000 * 60 * 60 * 24));

    const formattedSubjects = subjects.map(s => ({
      id: s.id,
      name: s.name.trim(),
      difficulty: Number(s.difficulty),
      topicsRemaining: Number(s.topicsRemaining)
    }));

    onGenerate({
      subjects: formattedSubjects,
      daysLeft,
      hoursPerDay: Number(hours),
      examDate
    });

    
    setTimeout(() => {
      const schedule = document.querySelector('.schedule-container');
      if (schedule) {
        schedule.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const getTodayDate = () => {
    const today = new Date();
    today.setDate(today.getDate() + 1); 
    return today.toISOString().split('T')[0];
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h1 style={styles.title}>📚 Smart Study Planner</h1>
      <p style={styles.subtitle}>Plan your study schedule efficiently</p>

      <div style={styles.inputGroup}>
        <label htmlFor="exam-date" style={styles.label}>
          Exam Date <span style={styles.required}>*</span>
        </label>
        <input
          id="exam-date"
          type="date"
          value={examDate}
          onChange={e => {
            setExamDate(e.target.value);
            if (errors.examDate) {
              const newErrors = { ...errors };
              delete newErrors.examDate;
              setErrors(newErrors);
            }
          }}
          style={{
            ...styles.input,
            borderColor: errors.examDate ? '#ef4444' : '#d1d5db'
          }}
          min={getTodayDate()}
        />
        {errors.examDate && (
          <span className="error-message" style={styles.error}>
            {errors.examDate}
          </span>
        )}
      </div>

      <div style={styles.inputGroup}>
        <label htmlFor="hours-per-day" style={styles.label}>
          Study Hours per Day <span style={styles.required}>*</span>
        </label>
        <input
          id="hours-per-day"
          type="number"
          value={hours}
          onChange={e => {
            setHours(e.target.value);
            if (errors.hours) {
              const newErrors = { ...errors };
              delete newErrors.hours;
              setErrors(newErrors);
            }
          }}
          min="0.5"
          max="24"
          step="0.5"
          style={{
            ...styles.input,
            borderColor: errors.hours ? '#ef4444' : '#d1d5db'
          }}
          placeholder="e.g., 4"
        />
        {errors.hours && (
          <span className="error-message" style={styles.error}>
            {errors.hours}
          </span>
        )}
        <small style={styles.hint}>Recommended: 2-8 hours per day</small>
      </div>

      <div style={styles.subjectsSection}>
        <h3 style={styles.sectionTitle}>Subjects</h3>
        {subjects.map((sub, idx) => (
          <div key={sub.id} style={styles.subjectRow}>
            <div style={styles.subjectInputs}>
              <div style={{ flex: 2 }}>
                <input
                  placeholder="Subject name (e.g., Mathematics)"
                  value={sub.name}
                  onChange={e => handleChange(sub.id, 'name', e.target.value)}
                  style={{
                    ...styles.input,
                    borderColor: errors[`subject_${sub.id}_name`] ? '#ef4444' : '#d1d5db'
                  }}
                  aria-label={`Subject ${idx + 1} name`}
                />
                {errors[`subject_${sub.id}_name`] && (
                  <span className="error-message" style={styles.errorSmall}>
                    {errors[`subject_${sub.id}_name`]}
                  </span>
                )}
              </div>

              <div style={{ flex: 1 }}>
                <select
                  value={sub.difficulty}
                  onChange={e => handleChange(sub.id, 'difficulty', e.target.value)}
                  style={{
                    ...styles.input,
                    borderColor: errors[`subject_${sub.id}_difficulty`] ? '#ef4444' : '#d1d5db'
                  }}
                  aria-label={`Subject ${idx + 1} difficulty`}
                >
                  <option value="1">⭐ Easy</option>
                  <option value="2">⭐⭐ Below Avg</option>
                  <option value="3">⭐⭐⭐ Average</option>
                  <option value="4">⭐⭐⭐⭐ Hard</option>
                  <option value="5">⭐⭐⭐⭐⭐ Very Hard</option>
                </select>
              </div>

              <div style={{ flex: 1 }}>
                <input
                  type="number"
                  placeholder="Topics"
                  value={sub.topicsRemaining}
                  onChange={e => handleChange(sub.id, 'topicsRemaining', e.target.value)}
                  min="1"
                  style={{
                    ...styles.input,
                    borderColor: errors[`subject_${sub.id}_topics`] ? '#ef4444' : '#d1d5db'
                  }}
                  aria-label={`Subject ${idx + 1} topics remaining`}
                />
                {errors[`subject_${sub.id}_topics`] && (
                  <span className="error-message" style={styles.errorSmall}>
                    {errors[`subject_${sub.id}_topics`]}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => removeSubject(sub.id)}
                style={{
                  ...styles.removeBtn,
                  opacity: subjects.length === 1 ? 0.5 : 1,
                  cursor: subjects.length === 1 ? 'not-allowed' : 'pointer'
                }}
                disabled={subjects.length === 1}
                title={subjects.length === 1 ? "Cannot remove last subject" : "Remove subject"}
                aria-label={`Remove subject ${idx + 1}`}
              >
                ✕
              </button>
            </div>
          </div>
        ))}
        
        <button 
          type="button" 
          onClick={addSubject} 
          style={styles.addBtn}
          aria-label="Add another subject"
        >
          ➕ Add Subject
        </button>
      </div>

      <button type="submit" style={styles.generateBtn}>
        🎯 Generate Study Plan
      </button>
    </form>
  );
}

const styles = {
  form: {
    background: '#ffffff',
    padding: '32px',
    borderRadius: '16px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    marginBottom: '24px'
  },
  title: {
    fontSize: '32px',
    fontWeight: '700',
    marginBottom: '8px',
    color: '#111827',
    textAlign: 'center'
  },
  subtitle: {
    fontSize: '16px',
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: '32px'
  },
  inputGroup: {
    marginBottom: '24px'
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontWeight: '600',
    color: '#374151',
    fontSize: '14px'
  },
  required: {
    color: '#ef4444'
  },
  input: {
    width: '100%',
    padding: '12px 16px',
    border: '2px solid #d1d5db',
    borderRadius: '8px',
    fontSize: '15px',
    boxSizing: 'border-box',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    outline: 'none',
    fontFamily: 'inherit'
  },
  error: {
    display: 'block',
    color: '#ef4444',
    fontSize: '13px',
    marginTop: '6px',
    fontWeight: '500'
  },
  errorSmall: {
    display: 'block',
    color: '#ef4444',
    fontSize: '12px',
    marginTop: '4px'
  },
  hint: {
    display: 'block',
    color: '#9ca3af',
    fontSize: '12px',
    marginTop: '6px',
    fontStyle: 'italic'
  },
  subjectsSection: {
    marginTop: '32px',
    padding: '20px',
    background: '#f9fafb',
    borderRadius: '12px',
    border: '1px solid #e5e7eb'
  },
  sectionTitle: {
    fontSize: '18px',
    fontWeight: '600',
    marginBottom: '16px',
    color: '#374151'
  },
  subjectRow: {
    marginBottom: '16px'
  },
  subjectInputs: {
    display: 'flex',
    gap: '12px',
    alignItems: 'flex-start',
    flexWrap: 'wrap'
  },
  removeBtn: {
    padding: '12px 16px',
    background: '#ef4444',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '18px',
    fontWeight: 'bold',
    transition: 'background 0.2s'
  },
  addBtn: {
    padding: '12px 20px',
    background: '#e5e7eb',
    color: '#374151',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
    marginTop: '8px',
    transition: 'background 0.2s',
    width: '100%'
  },
  generateBtn: {
    width: '100%',
    padding: '16px',
    background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '18px',
    fontWeight: '700',
    cursor: 'pointer',
    marginTop: '32px',
    transition: 'transform 0.2s, box-shadow 0.2s',
    boxShadow: '0 4px 6px -1px rgba(59, 130, 246, 0.3)'
  }
};