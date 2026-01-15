import { useForm } from "react-hook-form";
const LoginWithReactHook = () => {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => console.log("data with hook", data);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>This is login with hook</h2>
      <input type="text" placeholder="name" {...register("name")} />
      <input type="text" placeholder="surname" {...register("surname")} />
      <input type="email" placeholder="email" {...register("email")} />
      <input type="password" placeholder="password" {...register("password")} />
      <input
        type="password"
        placeholder="confirm-password"
        {...register("onfirm-password")}
      />
      <button type="submit">Submit</button>
    </form>
  );
};

export default LoginWithReactHook;
