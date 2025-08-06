
export default function Step1PersonalInfo({ handleChange, errors, fields }) {
  const {
    lastName,
    firstName,
    middleName,
    email,
    phone,
    birthDate,
    city,
  } = fields

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="md:col-span-1">
        <input
          className="border-b p-2 w-full outline-none"
          placeholder="Фамилия"
          value={lastName}
          onChange={(e) => handleChange("lastName", e.target.value)}
        />
        {errors.lastName && (
          <p className="text-red-500 text-sm">{errors.lastName}</p>
        )}
      </div>

      <div className="md:col-span-1">
        <input
          className="border-b p-2 w-full outline-none"
          placeholder="Имя"
          value={firstName}
          onChange={(e) => handleChange("firstName", e.target.value)}
        />
        {errors.firstName && (
          <p className="text-red-500 text-sm">{errors.firstName}</p>
        )}
      </div>

      <div className="md:col-span-2">
        <input
          className="border-b p-2 w-full outline-none"
          placeholder="Отчество"
          value={middleName}
          onChange={(e) => handleChange("middleName", e.target.value)}
        />
      </div>

      <div className="md:col-span-1">
        <input
          className="border-b p-2 w-full outline-none"
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => handleChange("email", e.target.value)}
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email}</p>
        )}
      </div>

      <div className="md:col-span-1">
        <input
          className="border-b p-2 w-full outline-none"
          placeholder="Телефон"
          type="tel"
          value={phone}
          onChange={(e) => handleChange("phone", e.target.value)}
        />
        {errors.phone && (
          <p className="text-red-500 text-sm">{errors.phone}</p>
        )}
      </div>

      <div className="md:col-span-1">
        <input
          className="border-b p-2 w-full outline-none"
          type="date"
          min="1980-01-01"
          max="2015-12-31"
          value={birthDate}
          onChange={(e) => handleChange("birthDate", e.target.value)}
        />
        {errors.birthDate && (
          <p className="text-red-500 text-sm">{errors.birthDate}</p>
        )}
      </div>

      <div className="md:col-span-1">
        <input
          className="border-b p-2 w-full outline-none"
          placeholder="Город"
          value={city}
          onChange={(e) => handleChange("city", e.target.value)}
        />
        {errors.city && <p className="text-red-500 text-sm">{errors.city}</p>}
      </div>
    </div>
  )
}
