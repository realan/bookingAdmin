import { useState } from 'react';
import authImage from '../doc/img/authImg.png';
import logo from '../doc/img/logo.png';

const emptyValues = { email: '', password: '', confirmPassword: '' };

export default function App() {
  const [mode, setMode] = useState('login');
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const isRegistration = mode === 'register';

  function changeMode(nextMode) {
    setMode(nextMode);
    setValues(emptyValues);
    setErrors({});
    setNotice('');
  }

  function updateField(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
    setNotice('');
  }

  function submit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) {
      nextErrors.email = 'Введите корректный email';
    }
    if (values.password.length < 8) {
      nextErrors.password = 'Пароль должен содержать не менее 8 символов';
    }
    if (isRegistration && values.password !== values.confirmPassword) {
      nextErrors.confirmPassword = 'Пароли не совпадают';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setNotice(isRegistration
        ? 'Данные готовы к отправке. Подключите API регистрации, чтобы создать аккаунт.'
        : 'Данные заполнены. Подключите API авторизации, чтобы войти в аккаунт.');
    }
  }

  function forgotPassword() {
    if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) {
      setErrors({ email: 'Сначала введите корректный email' });
      return;
    }
    setNotice('Ссылка для восстановления будет отправлена после подключения API.');
  }

  return (
    <main className="auth-page">
      <a className="brand" href="#" aria-label="GlobalStay — главная" onClick={(event) => event.preventDefault()}>
        <img src={logo} alt="GlobalStay" />
      </a>

      <section className="auth-panel" aria-label={isRegistration ? 'Регистрация' : 'Авторизация'}>
        <form className="auth-form" onSubmit={submit} noValidate>
          <h1>{isRegistration ? 'Регистрация' : 'Войти'}</h1>
          <div className="fields">
            <label className="field" htmlFor="email">
              <span>Email</span>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Введите email"
                value={values.email}
                onChange={updateField}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
              />
              {errors.email && <small className="field-error" id="email-error">{errors.email}</small>}
            </label>

            <label className="field" htmlFor="password">
              <span>Пароль</span>
              <span className="password-input">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={isRegistration ? 'new-password' : 'current-password'}
                  placeholder="Введите пароль"
                  value={values.password}
                  onChange={updateField}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? 'password-error' : undefined}
                />
                <button
                  className="password-toggle"
                  type="button"
                  aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
                  onClick={() => setShowPassword((visible) => !visible)}
                >
                  {showPassword ? 'Скрыть' : 'Показать'}
                </button>
              </span>
              {errors.password && <small className="field-error" id="password-error">{errors.password}</small>}
              {!isRegistration && <button className="text-link forgot-link" type="button" onClick={forgotPassword}>Забыли пароль?</button>}
            </label>

            {isRegistration && (
              <label className="field" htmlFor="confirmPassword">
                <span>Повторите пароль</span>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="Повторите пароль"
                  value={values.confirmPassword}
                  onChange={updateField}
                  aria-invalid={Boolean(errors.confirmPassword)}
                  aria-describedby={errors.confirmPassword ? 'confirm-password-error' : undefined}
                />
                {errors.confirmPassword && <small className="field-error" id="confirm-password-error">{errors.confirmPassword}</small>}
              </label>
            )}
          </div>

          <div className="form-actions">
            <button className="primary-button" type="submit">
              {isRegistration ? 'Зарегистрироваться' : 'Начать работу'}
            </button>
            <p className="switch-prompt">
              {isRegistration ? 'Есть аккаунт?' : 'Нет аккаунта?'}{' '}
              <button className="text-link" type="button" onClick={() => changeMode(isRegistration ? 'login' : 'register')}>
                {isRegistration ? 'Войти' : 'Создать аккаунт'}
              </button>
            </p>
            {notice && <p className="form-notice" role="status">{notice}</p>}
          </div>
        </form>

        <p className="legal-copy">
          Продолжая, Вы соглашаетесь с <a href="#terms" onClick={(event) => event.preventDefault()}>Условиями использования</a> и{' '}
          <a href="#privacy" onClick={(event) => event.preventDefault()}>Политикой конфиденциальности</a>
        </p>
      </section>

      <img className="auth-visual" src={authImage} alt="Тропический пляж с бирюзовой водой" />
    </main>
  );
}
