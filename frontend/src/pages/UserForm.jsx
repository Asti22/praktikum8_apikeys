import { useState } from "react";
import { createUserWithApiKey } from "../api/user";

export default function UserForm() {
  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
  });

  const [generatedKey, setGeneratedKey] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const res = await createUserWithApiKey(form);
    setGeneratedKey(res.data.apiKey);
  };

  return (
    <div>
      <h1>User Create API Key</h1>

      <input name="firstname" placeholder="First Name" onChange={handleChange} />
      <input name="lastname" placeholder="Last Name" onChange={handleChange} />
      <input name="email" placeholder="Email" onChange={handleChange} />

      <button onClick={handleSubmit}>Save</button>

      {generatedKey && (
        <div>
          <h3>Your API Key:</h3>
          <p>{generatedKey}</p>
        </div>
      )}
    </div>
  );
}
