export default function Step3Experience({ handleChange, errors, fields }) {
    const {
        company,
        position,
        workPeriod,
        responsibility
    } = fields


    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
                <input 
                    className="w-full border-b p-2 outline-none"
                    placeholder="Компания"
                    value={company}
                    onChange={(e) => handleChange('company', e.target.value)}
                />
                {errors.company && (
                    <p className="text-red-500 text-sm">{errors.company}</p>
                )}
            </div>
            <div className="md:col-span-2">
                <input 
                    className="w-full border-b p-2 outline-none"
                    placeholder="Должность"
                    value={position}
                    onChange={(e) => handleChange('position', e.target.value)}
                />
                {errors.position && (
                    <p className="text-red-500 text-sm">{errors.position}</p>
                )}
            </div>
            <div className="md:col-span-2">
                <input 
                    className="w-full border-b p-2 outline-none"
                    placeholder="Период работы"
                    value={workPeriod}
                    onChange={(e) => handleChange('workPeriod', e.target.value)}
                />
                {errors.workPeriod && (
                    <p className="text-red-500 text-sm">{errors.workPeriod}</p>
                )}
            </div>
            <div className="md:col-span-2">
                <textarea 
                    className="w-full border-b p-2 outline-none"
                    placeholder="Обязанности"
                    rows="3"
                    value={responsibility}
                    onChange={(e) => handleChange('responsibility', e.target.value)}
                />
            </div>
        </div>
    )
}