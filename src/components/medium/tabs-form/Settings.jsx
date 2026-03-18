export default function Settings({ data, setData }) {
  const { theme } = data;

  function handleDataChange(e) {
    setData((prev) => {
      return { ...prev, theme: e.target.value };
    });
  }

  return (
    <div>
      <label>
        <input
          type="radio"
          name="dark"
          checked={theme === "dark"}
          value="dark"
          onChange={handleDataChange}
        />
        Dark
      </label>
      <label>
        <input
          type="radio"
          name="light"
          checked={theme === "light"}
          value="light"
          onChange={handleDataChange}
        />
        Light
      </label>
    </div>
  );
}
