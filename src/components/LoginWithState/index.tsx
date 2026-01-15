import { useState } from "react";
type InputValuesType = string | number | string[];
const LoginWithState = () => {
  const [name, setName] = useState<InputValuesType>();
  const [email, setEmail] = useState<InputValuesType>();
  const [password, setPassword] = useState<InputValuesType>();

  const handleChangeName = (e:React.ChangeEvent<HTMLInputElement>) => setName(e.target.value);
  const handleChangeEmail = (e:React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value);
  const handleChangePassword = (e:React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value);
  const handleSubmit = (e:React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("login with state", { name, email, password });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>This is login with state</h2>
      <input type="text" value={name} onChange={handleChangeName} />
      <input type="email" value={email} onChange={handleChangeEmail} />
      <input type="password" value={password} onChange={handleChangePassword} />
      <button type="submit">Submit</button>
    </form>
  );
};

export default LoginWithState;
