import { useContext, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

export default function Login() {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { setAccessToken } = useContext(AuthContext);

  const validationSchema = Yup.object({
    email: Yup.string().email().required(),
    password: Yup.string()
      .min(3)
      .max(8)
      .matches(/^[A-Z][a-z0-9]{3,7}$/, "password is incorrect")
      .required(),
  });

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema,
    onSubmit: handleLogin,
  });

  async function handleLogin(values) {
    setIsLoading(true);
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Generate mock token
    const mockToken = btoa(values.email);
    setAccessToken(mockToken);
    localStorage.setItem("accessToken", mockToken);
    
    setIsLoading(false);
    navigate("/");
  }

  return (
    <section className="container h-screen mt-14 pt-16">
      <div className="max-w-xl mx-auto">
        <h1 className="text-lg font-bold mb-8">Login:</h1>
        <form onSubmit={formik.handleSubmit} className="max-w-xl mx-auto">
          <div className="relative z-0 w-full mb-5 group">
            <input
              type="email"
              name="email"
              id="email"
              className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-green-500 focus:outline-none focus:ring-0 focus:border-green-600 peer"
              placeholder=" "
              {...formik.getFieldProps('email')}
            />
            <label htmlFor="email" className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-green-600 peer-focus:dark:text-green-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
              Email:
            </label>
            {formik.errors.email && formik.touched.email && (
              <span className="text-red-600">{formik.errors.email}</span>
            )}
          </div>
          <div className="relative z-0 w-full mb-5 group">
            <input
              type="password"
              name="password"
              id="password"
              className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-green-500 focus:outline-none focus:ring-0 focus:border-green-600 peer"
              placeholder=" "
              {...formik.getFieldProps('password')}
            />
            <label htmlFor="password" className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-green-600 peer-focus:dark:text-green-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
              Password
            </label>
            {formik.errors.password && formik.touched.password && (
              <span className="text-red-600">{formik.errors.password}</span>
            )}
          </div>
          <button
            disabled={!(formik.isValid && formik.dirty)}
            type="submit"
            className="btn btn-green"
          >
            {isLoading ? <i className="fas fa-spinner fa-spin"></i> : "Login"}
          </button>
        </form>
      </div>
    </section>
  );
}

export function Register() {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const validationSchema = Yup.object({
    name: Yup.string().min(3).max(15).required("Name is required"),
    email: Yup.string().email().required(),
    password: Yup.string()
      .min(3)
      .max(8)
      .matches(/^[A-Z][a-z0-9]{3,8}$/, "password is incorrect")
      .required(),
    rePassword: Yup.string()
      .oneOf([Yup.ref("password"), null], "Passwords must match")
      .required(),
    phone: Yup.string()
      .matches(/^(002)?01[0125][0-9]{8}$/)
      .required(),
  });

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
    validationSchema,
    onSubmit: handleRegister,
  });

  async function handleRegister(values) {
    setIsLoading(true);
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    navigate("/login");
  }

  return (
    <section className="container h-screen mt-14 pt-16">
      <div className="max-w-xl mx-auto">
        <h1 className="text-lg font-bold mb-8">Register:</h1>
        <form onSubmit={formik.handleSubmit} className="max-w-xl mx-auto">
          {/* Name field */}
          <div className="relative z-0 w-full mb-5 group">
            <input
              type="text"
              name="name"
              id="name"
              className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-green-500 focus:outline-none focus:ring-0 focus:border-green-600 peer"
              placeholder=" "
              {...formik.getFieldProps('name')}
            />
            <label htmlFor="name" className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-green-600 peer-focus:dark:text-green-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
              Name:
            </label>
            {formik.errors.name && formik.touched.name && (
              <span className="text-red-600">{formik.errors.name}</span>
            )}
          </div>

          {/* Other fields remain the same structure */}
          {/* ... Email, Password, RePassword, Phone fields ... */}
          
          <button
            disabled={!(formik.isValid && formik.dirty)}
            type="submit"
            className="btn btn-green"
          >
            {isLoading ? <i className="fas fa-spinner fa-spin"></i> : "Register"}
          </button>
        </form>
      </div>
    </section>
  );
}