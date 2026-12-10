import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useFormStore } from '../store/formStore';

const FORM_URL = 'https://formcarry.com/s/fzf0vXdf4fK';
const ANIMATION_DURATION = 260;

function validate(data) {
  if (!data.consent) return 'Необходимо согласиться на обработку персональных данных.';
  if (!/^[А-Яа-яЁёA-Za-z]+ [А-Яа-яЁёA-Za-z]+ [А-Яа-яЁёA-Za-z]+$/.test(data.fullname.trim())) {
    return 'Введите ФИО полностью: фамилию, имя и отчество.';
  }
  if (!/^7\d{10}$/.test(data.phone.trim())) {
    return 'Телефон должен содержать ровно 11 цифр и начинаться с 7.';
  }
  if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(ru|com|mail)$/i.test(data.email.trim())) {
    return 'Email должен заканчиваться на .ru, .com или .mail.';
  }
  if (!/[А-Яа-яЁёA-Za-z]/.test(data.organization)) return 'Название организации должно содержать хотя бы одну букву.';
  if (!data.message.trim()) return 'Напиши сообщение.';
  return '';
}

export default function ContactModal() {
  const location = useLocation();
  const navigate = useNavigate();
  const [visible, setVisible] = useState(location.pathname === '/contact');
  const panelRef = useRef(null);
  const backdropRef = useRef(null);
  const frameRef = useRef(null);
  const previousFocusRef = useRef(null);

  const formData = useFormStore((state) => state.formData);
  const isLoading = useFormStore((state) => state.isLoading);
  const status = useFormStore((state) => state.status);
  const statusType = useFormStore((state) => state.statusType);
  const updateField = useFormStore((state) => state.updateField);
  const setLoading = useFormStore((state) => state.setLoading);
  const setStatus = useFormStore((state) => state.setStatus);
  const resetForm = useFormStore((state) => state.resetForm);
  const isOpen = location.pathname === '/contact';

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement;
      setVisible(true);
      document.body.style.overflow = 'hidden';
      const focusTimer = window.setTimeout(() => {
        panelRef.current?.querySelector('input[name="fullname"]')?.focus();
      }, 280);
      return () => window.clearTimeout(focusTimer);
    }

    document.body.style.overflow = '';
    if (visible) {
      const closeTimer = window.setTimeout(() => {
        setVisible(false);
        previousFocusRef.current?.focus?.();
      }, ANIMATION_DURATION);
      return () => window.clearTimeout(closeTimer);
    }
    return undefined;
  }, [isOpen]);

  useEffect(() => {
    if (!visible) return undefined;
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    const panel = panelRef.current;
    const backdrop = backdropRef.current;
    if (!panel || !backdrop) return undefined;

    const startTime = performance.now();
    const startOpacity = isOpen ? 0 : 1;
    const endOpacity = isOpen ? 1 : 0;

    const animate = (now) => {
      const progress = Math.min((now - startTime) / ANIMATION_DURATION, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = startOpacity + (endOpacity - startOpacity) * eased;
      panel.style.opacity = String(value);
      panel.style.transform = `scale(${0.88 + 0.12 * value})`;
      backdrop.style.opacity = String(value);
      if (progress < 1) frameRef.current = requestAnimationFrame(animate);
      else frameRef.current = null;
    };

    frameRef.current = requestAnimationFrame(animate);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [isOpen, visible]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && isOpen) navigate('/', { replace: true });
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, navigate]);

  useEffect(() => {
    const openButtons = document.querySelectorAll('[data-open-form]');
    const open = () => navigate('/contact');
    openButtons.forEach((button) => button.addEventListener('click', open));
    return () => openButtons.forEach((button) => button.removeEventListener('click', open));
  }, [navigate]);

  function handleChange(event) {
    const { name, value, checked, type } = event.target;
    updateField(name, type === 'checkbox' ? checked : value);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (isLoading) return;

    const validationError = validate(formData);
    if (validationError) {
      setStatus(validationError, 'error');
      return;
    }

    setLoading(true);
    setStatus('Отправляем сообщение...', 'loading');
    try {
      const response = await fetch(FORM_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(formData)
      });
      const result = await response.json();
      if (!response.ok || result.code !== 200) throw new Error('Form service error');
      setStatus('Сообщение успешно отправлено!', 'success');
      resetForm();
      useFormStore.persist?.clearStorage();
    } catch (error) {
      console.error('Ошибка отправки формы:', error);
      setStatus('Ошибка отправки. Попробуйте ещё раз.', 'error');
    } finally {
      setLoading(false);
    }
  }

  if (!visible) return null;

  return (
    <div className="modal is-open" aria-hidden={!isOpen}>
      <div className="modal-backdrop" ref={backdropRef} onClick={() => navigate('/', { replace: true })} />
      <section
        className="modal-panel"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modalTitle"
      >
        <button className="modal-close" type="button" aria-label="Закрыть окно" onClick={() => navigate('/', { replace: true })}>×</button>
        <span className="section-kicker">TRAVELWAY SUPPORT</span>
        <h2 id="modalTitle">Давай обсудим<br /><em>твоё путешествие.</em></h2>
        <p className="modal-intro">Оставь контакты и сообщение — мы свяжемся с тобой.</p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <label>ФИО
              <input name="fullname" type="text" placeholder="Иванов Иван Иванович" value={formData.fullname} onChange={handleChange} required />
            </label>
            <label>Email
              <input name="email" type="email" placeholder="name@example.com" value={formData.email} onChange={handleChange} required />
            </label>
            <label>Телефон
              <input name="phone" type="tel" placeholder="79991234567" value={formData.phone} onChange={handleChange} required />
            </label>
            <label>Организация
              <input name="organization" type="text" placeholder="Название организации" value={formData.organization} onChange={handleChange} />
            </label>
          </div>
          <label className="message-label">Сообщение
            <textarea name="message" rows="3" placeholder="Расскажи, чем мы можем помочь..." value={formData.message} onChange={handleChange} required />
          </label>
          <label className="consent-label">
            <input name="consent" type="checkbox" checked={formData.consent} onChange={handleChange} required />
            <span>Согласен на обработку персональных данных</span>
          </label>
          <p className={`form-status ${statusType}`} role="status" aria-live="polite">{status}</p>
          <button className="primary-button submit-button" type="submit" disabled={isLoading}>
            {isLoading ? <>Отправка... <span className="loading-dot">●</span></> : <>Отправить сообщение <span>↗</span></>}
          </button>
        </form>
      </section>
    </div>
  );
}
