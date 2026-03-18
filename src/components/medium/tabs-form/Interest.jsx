export default function Interest({ data, setData, errors }) {
  const { interests } = data;

  function handleDataChange(e) {
    setData((prev) => {
      return {
        ...prev,
        interests: e.target.checked
          ? [...prev.interests, e.target.name]
          : prev.interests.filter((i) => i !== e.target.name),
      };
    });
  }

  console.log(interests);

  return (
    <div className="tf-profile">
      <label>Interest :</label>
      <label>
        <input
          type="checkbox"
          name="coding"
          checked={interests.includes("coding")}
          onChange={handleDataChange}
        />
        Coding
      </label>
      <label>
        <input
          type="checkbox"
          name="dance"
          checked={interests.includes("dance")}
          onChange={handleDataChange}
        />
        Dance
      </label>
      <label>
        <input
          type="checkbox"
          name="music"
          checked={interests.includes("music")}
          onChange={handleDataChange}
        />
        Music
      </label>

      {errors.interests && <span className="tf-error">{errors.interests}</span>}
    </div>
  );
}
