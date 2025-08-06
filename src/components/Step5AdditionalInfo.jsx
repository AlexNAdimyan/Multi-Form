export default function Step5AdditionalInfo({ handleChange, fields }) {
    const {
        languages,
        relocationReady,
        comment,
    } = fields
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input 
                className="border-b p-2 outline-none md:col-span-2"
                placeholder="Языки"
                value={languages}
                onChange={(e) => handleChange('languages', e.target.value)}
            />
            <label className="flex items-center gap-2 col-span-2">
                <input 
                    type="checkbox"
                    checked={relocationReady}
                    onChange={(e) => handleChange('relocationReady', e.target.checked)}
                />
                <span>Готов к переезду</span>
            </label>
            <textarea
                className="border-b p-2 outline-none md:col-span-2"
                placeholder="Комментарий"
                rows="3"
                value={comment}
                onChange={(e) => handleChange('comment', e.target.value)}
            />
        </div>
    )
}