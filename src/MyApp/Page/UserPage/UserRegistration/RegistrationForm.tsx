import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import userState from "../../../../zustand/userState";
import { registerSchema, type RegisterData } from "../../../Zod/registerSchema";
const RegistrationForm = () => {
  const { setUser } = userState();
  const navigate = useNavigate()
  const [formData, setFormData] = useState<RegisterData>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
  const parsed = registerSchema.safeParse(formData);
  if (!parsed.success) {
    const formErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      formErrors[issue.path[0] as string] = issue.message;
    }
    setErrors(formErrors);
    return;
  }
    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", formData);
      console.log(res.data);
      setUser(res.data.user, res.data.token);
      navigate("/")
      alert("რეგისტრაცია წარმატებით დასრულდა!");
    } catch (err: any) {
      console.error(err);
      alert(err.response?.data?.message || "დაფიქსირდა შეცდომა");
    }
  };
  return (
    <form
      onSubmit={onSubmit}
      className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-md space-y-4"
    >
      <h2 className="text-2xl font-semibold text-center text-gray-800">Register</h2>
      <div>
        <input
          name="firstName"
          placeholder="სახელი"
          value={formData.firstName}
          onChange={onChange}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
            errors.firstName ? "border-red-500 focus:ring-red-400" : "focus:ring-blue-500"
          }`}
        />
        {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
      </div>
      <div>
        <input
          name="lastName"
          placeholder="გვარი"
          value={formData.lastName}
          onChange={onChange}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
            errors.lastName ? "border-red-500 focus:ring-red-400" : "focus:ring-blue-500"
          }`}
        />
        {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
      </div>
      <div>
        <input
          name="email"
          placeholder="ელ.ფოსტა"
          type="email"
          value={formData.email}
          onChange={onChange}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
            errors.email ? "border-red-500 focus:ring-red-400" : "focus:ring-blue-500"
          }`}
        />
        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
      </div>
      <div className="relative">
        <input
          name="password"
          type={showPassword ? "text" : "password"}
          placeholder="პაროლი"
          value={formData.password}
          onChange={onChange}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
            errors.password ? "border-red-500 focus:ring-red-400" : "focus:ring-blue-500"
          }`}
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-blue-600 hover:underline"
        >
          {showPassword ? "Hide" : "Show"}
        </button>
        {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
      </div>
      <div className="relative">
        <input
          name="confirmPassword"
          type={showConfirm ? "text" : "password"}
          placeholder="გაიმეორე პაროლი"
          value={formData.confirmPassword}
          onChange={onChange}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
            errors.confirmPassword ? "border-red-500 focus:ring-red-400" : "focus:ring-blue-500"
          }`}
        />
        <button
          type="button"
          onClick={() => setShowConfirm(!showConfirm)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-blue-600 hover:underline"
        >
          {showConfirm ? "Hide" : "Show"}
        </button>
        {errors.confirmPassword && (
          <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>
        )}
      </div>
      <button
        type="submit"
        className="w-full py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition"
      >
        Register
      </button>
    </form>
  );
};
export default RegistrationForm;