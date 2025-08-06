
export default function Step4Skills({ handleChange, errors, fields }) {
    const { skills } = fields


    return (
        <div className="grid grid-cols-1 gap-6">
            <div className="md:col-span-2">
                <input 
                    className="w-full border-b p-2 outline-none"
                    placeholder="Навыки (например, React, Node.js)"
                    value={skills}
                    onChange={(e) => handleChange('skills', e.target.value)}
                />
                {errors.skills && (
                    <p className="text-red-500 text-sm">{errors.skills}</p>
                )}
            </div>
        </div>
    )
}