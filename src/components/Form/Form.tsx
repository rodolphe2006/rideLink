const cities = ["Kampala", "Nairobi", "Kigali", "Goma", "Accra", "Bukavu"];

function Form() {
  return (
    <form action="">
      <select name="departure city" id="">
        <option value="">Departure city</option>
        {cities.map((c) => (
          <option value="" key={c}>
            {c}
          </option>
        ))}
      </select>
      <select name="" id="">
        <option value="">Your destination</option>
        {cities.map((c) => (
          <option value="" key={c}>
            {c}
          </option>
        ))}
      </select>
      <input type="date" />

      <button>search trip</button>
    </form>
  );
}

export default Form;
