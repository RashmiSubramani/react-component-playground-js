export default function Profile({ data, setData, errors }) {
  const { name, age, email } = data;

  function handleDataChange(e, item) {
    setData((prev) => {
      return { ...prev, [item]: e.target.value };
    });
  }
  return (
    <div className="tf-profile">
      <label>Name :</label>
      <input
        type="text"
        value={name}
        onChange={(e) => handleDataChange(e, "name")}
      />
      {errors.name && <span className="tf-error">{errors.name}</span>}
      <label>Age :</label>
      <input
        type="number"
        value={age}
        onChange={(e) => handleDataChange(e, "age")}
      />
      {errors.age && <span className="tf-error">{errors.age}</span>}
      <label>Email :</label>
      <input
        type="email"
        value={email}
        onChange={(e) => handleDataChange(e, "email")}
      />
      {errors.email && <span className="tf-error">{errors.email}</span>}
    </div>
  );
}
