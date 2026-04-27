import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Smile, Image, Video, UserPlus, CalendarDays } from 'lucide-react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import styles from './CreatePostModal.module.css';

const validationSchema = Yup.object({
  fullName: Yup.string().trim().required('Full name is required').max(100),
  photo:    Yup.string().trim().url('Must be a valid URL').nullable(),
  body:     Yup.string().trim().required('Body is required').max(2000),
});

const initialValues = { fullName: '', photo: '', body: '' };

export default function CreatePostModal({ open, onClose, onSubmit, submitting = false }) {
  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      await onSubmit?.({
        title: values.fullName.trim(),
        body:  values.body.trim(),
        image: values.photo.trim() || null,
      });
      resetForm();
    },
  });

  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => { if (e.key === 'Escape') handleClose(); };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open]);

  const handleClose = () => {
    if (submitting) return;
    formik.resetForm();
    onClose?.();
  };

  if (!open) return null;

  const { values, errors, touched, handleChange, handleBlur, handleSubmit, isValid, dirty } = formik;

  return createPortal(
    <div className={styles.backdrop} onClick={handleClose}>
      <div className={styles.dialog} onClick={(e) => e.stopPropagation()}>

        <div className={styles.header}>
          <h3 className={styles.title}>Create post</h3>
          <button className={styles.closeBtn} onClick={handleClose} disabled={submitting}>
            <X size={20} />
          </button>
        </div>

        <form className={styles.body} onSubmit={handleSubmit} noValidate>

          <div className={styles.fieldWrap}>
            <input
              className={`${styles.flatInput} ${touched.fullName && errors.fullName ? styles.inputError : ''}`}
              name="fullName"
              placeholder="FullName"
              value={values.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              maxLength={100}
              autoFocus
            />
            {touched.fullName && errors.fullName && (
              <span className={styles.errorMsg}>{errors.fullName}</span>
            )}
          </div>

          <div className={styles.fieldWrap}>
            <input
              className={`${styles.flatInput} ${touched.photo && errors.photo ? styles.inputError : ''}`}
              name="photo"
              placeholder="Photo"
              value={values.photo}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.photo && errors.photo && (
              <span className={styles.errorMsg}>{errors.photo}</span>
            )}
          </div>

          <div className={styles.fieldWrap}>
            <textarea
              className={`${styles.flatTextarea} ${touched.body && errors.body ? styles.inputError : ''}`}
              name="body"
              placeholder="What's on your mind?"
              value={values.body}
              onChange={handleChange}
              onBlur={handleBlur}
              rows={4}
              maxLength={2000}
            />
            {touched.body && errors.body && (
              <span className={styles.errorMsg}>{errors.body}</span>
            )}
          </div>

          <div className={styles.actions}>
            <button type="button" className={styles.iconBtn} title="Emoji"><Smile size={22} /></button>
            <button type="button" className={styles.iconBtn} title="Photo"><Image size={22} /></button>
            <button type="button" className={styles.iconBtn} title="Video"><Video size={22} /></button>
            <button type="button" className={styles.iconBtn} title="Tag people"><UserPlus size={22} /></button>
          </div>

          <div className={styles.footer}>
            <button
              type="submit"
              className={styles.postBtn}
              disabled={!(isValid && dirty) || submitting}
            >
              {submitting ? <span className={styles.btnSpinner} /> : 'POST'}
            </button>
            <button type="button" className={styles.calendarBtn} title="Schedule">
              <CalendarDays size={20} />
            </button>
          </div>

        </form>
      </div>
    </div>,
    document.body
  );
}


