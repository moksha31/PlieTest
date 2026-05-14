import { useState } from 'react';
import { useSignIn as useAuthSignIn } from '@src/hooks/api/useSignIn';
import { signInStyles } from './SignIn.styles';
import AppStrings from '@src/utils/Strings';
import { flashMessage, PALETTE } from '@src/utils';

const useSignInVM = () => {
  const color = PALETTE.light;
  const { mutate: login, isPending, error } = useAuthSignIn();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const validate = () => {
    let valid = true;
    if (!email.trim()) {
      setEmailError(AppStrings.emptyEmail);
      flashMessage({ message: AppStrings.emptyEmail, type: 'danger' });
      valid = false;
    }
    else if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError(AppStrings.invalidEmail);
      flashMessage({ message: AppStrings.invalidEmail, type: 'danger' });
      valid = false;
    }
    else setEmailError('');

    if (valid) {
      if (!password.trim()) {
        setPasswordError(AppStrings.emptyPassword);
        flashMessage({ message: AppStrings.emptyPassword, type: 'danger' });
        valid = false;
      }
      else if (password.length < 6) {
        setPasswordError(AppStrings.invalidPassword);
        flashMessage({ message: AppStrings.wrongCredentials, type: 'danger' });
        valid = false;
      }
      else setPasswordError('');
    }

    return valid;
  };

  const clickOnShowHidePassword = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = () => {
    if (!validate()) return;
    login({ email, password });
  };

  return {
    email, setEmail, password, setPassword,
    emailError, passwordError,
    isLoading: isPending, error,
    handleSubmit,
    showPassword, clickOnShowHidePassword,
    styles: signInStyles(color), color,
  };
};

export default useSignInVM;
