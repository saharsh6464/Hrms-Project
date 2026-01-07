
export default function PersonalInfoForm({ Data, SetData, onNext }) {
  return (
    <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Changed placeholder to "Full Name" to match the state key 'name' */}
      <input
        className="input" // Assuming 'input' is a custom class you have defined
        placeholder="Full Name"
        value={Data.name}
        onChange={(e) => SetData({ ...Data, name: e.target.value })}
      />
      <input
        className="input"
        placeholder="Email"
        type="email"
        value={Data.email}
        onChange={(e) => SetData({ ...Data, email: e.target.value })}
      />
      <input
        className="input"
        placeholder="Phone"
        type="tel"
        value={Data.phone}
        onChange={(e) => SetData({ ...Data, phone: e.target.value })}
      />
      <input
        className="input"
        placeholder="RFID Tag ID"
        value={Data.rfidTagId}
        onChange={(e) => SetData({ ...Data, rfidTagId: e.target.value })}
      />
      <select
        className="input"
        value={Data.gender}
        onChange={(e) => SetData({ ...Data, gender: e.target.value })}
      >
        <option value="">Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
        <option value="Other">Other</option>
      </select>
      
      {/* This empty div helps to align the button to the right in a 2-column grid */}
      <div></div>

      <div className="col-span-1 md:col-span-2 text-right mt-4">
        <button onClick={onNext} type="button" className="btn">
          Next
        </button>
      </div>
    </form>
  );
}