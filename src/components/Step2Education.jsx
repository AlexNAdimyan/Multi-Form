
export default function Step2Education({ handleChange, errors, fields }) {
  const {
    educationLevel,
    university,
    faculty,
    educationPeriod,
  } = fields

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl mx-auto">
      <div className="md:col-span-2">
            <select
                className="border-b p-2 outline-none w-full bg-white"
                value={educationLevel}
                onChange={(e) => handleChange('educationLevel', e.target.value)}
                >
                <option value="" disabled>Уровень образования</option>
                <option>Нет образования</option>
                <option>Среднее</option>
                <option>Среднее профессиональное</option>
                <option>Незаконченное среднее</option>
                <option>Среднее специальное</option>
                <option>Высшее</option>
                <option>Незаконченное высшее</option>
                <option>Бакалавр</option>
                <option>Магистр</option>
                <option>Аспирантура</option>
            </select>
            {errors.educationLevel && (
                <p className="text-red-500 text-sm">{errors.educationLevel}</p>
            )}
        </div>
        <div className="md:col-span-2">
            <input
                className="border-b p-2 outline-none w-full"
                placeholder="Учебное заведение"
                value={university}
                onChange={(e) => handleChange('university', e.target.value)}
            />
            {errors.university && (
                <p className="text-red-500 text-sm">{errors.university}</p>
            )}
        </div>
        <div className="md:col-span-2">
            <input
                className="border-b p-2 outline-none w-full"
                placeholder="Факультет"
                value={faculty}
                onChange={(e) => handleChange('faculty', e.target.value)}
            />
            {errors.faculty && (
                <p className="text-red-500 text-sm">{errors.faculty}</p>
            )}
        </div>
        <div className="md:col-span-2">
            <input
                className="border-b p-2 outline-none md:col-span-2 w-full"
                placeholder="Период обучения"
                value={educationPeriod}
                onChange={(e) => handleChange('educationPeriod', e.target.value)}
            />
            {errors.educationPeriod && (
                <p className="text-red-500 text-sm">{errors.educationPeriod}</p>
            )}
        </div>
    </div>
  )
}
